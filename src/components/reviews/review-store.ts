import "server-only";

import { createHash, createHmac, randomBytes } from "node:crypto";
import { unstable_cache } from "next/cache";
import { Client, type QueryResultRow } from "pg";
import { describeError } from "@/components/contact/contact-mail";
import type { Review, ReviewRating, ReviewSubject } from "@/content/reviews";
import type { CheckedReview } from "./review-rules";

/**
 * Les avis, gardés dans la base PostgreSQL du site (DATABASE_URL, voir .env.example).
 * - Un avis arrive « en attente » : il ne paraît qu'une fois accepté, depuis le lien privé reçu par e-mail.
 * - De ce lien, la base ne garde que l'empreinte : la lire ne permet pas de publier un avis.
 * - La table est créée toute seule à la première utilisation, dans son propre schéma : l'administration
 *   (Payload) aura le sien dans la même base, sans que l'un touche à l'autre.
 * Sans DATABASE_URL, rien n'est gardé : le site n'affiche aucun avis, et ceux qu'on laisse partent par e-mail.
 */

/** Étiquette du cache : publier ou retirer un avis met à jour toutes les pages qui en montrent. */
export const REVIEWS_TAG = "avis";

/** Au-delà, un robot insiste : les suivants sont refusés, pour ne pas remplir la boîte de réception. */
const MAX_WAITING_PER_HOUR = 20;

/** La part d'une même connexion dans ce total : un seul visiteur ne peut pas fermer la porte aux autres. */
const MAX_WAITING_PER_SENDER = 10;

/** Le verrou qui fait passer un par un les envois d'avis, et la création de la table. */
const LOCK = 20261224;

const TIMEOUT_MS = 10_000;

// « rollback » d'abord : la demande qui n'a pas trouvé la table a pu laisser une transaction ouverte.
// La lecture du catalogue, juste après le verrou, compte aussi : une connexion déjà utilisée se souvient que le schéma
// manquait. Sans elle, elle voudrait créer ce qu'une autre demande vient de créer, et échouerait.
const SETUP = `
rollback;
begin;
select pg_advisory_xact_lock(${LOCK});
select 1 from pg_catalog.pg_namespace where false;
create schema if not exists vitrine;
create table if not exists vitrine.avis (
  id uuid primary key default gen_random_uuid(),
  sujet text not null,
  note smallint not null check (note between 1 and 5),
  commentaire text not null,
  nom text not null,
  profession text not null,
  cle text not null unique,
  expediteur text,
  recu_le timestamptz not null default now(),
  publie_le timestamptz
);
comment on column vitrine.avis.cle is 'Empreinte SHA-256 du lien privé qui permet de publier cet avis';
comment on column vitrine.avis.expediteur is 'Empreinte de l''adresse IP, contre les envois en rafale. Effacée dès la relecture';
comment on column vitrine.avis.publie_le is 'Vide tant que l''avis attend une relecture';
commit;`;

function databaseUrl(): string {
  // Les hébergeurs donnent « sslmode=require ». pg vérifie déjà le certificat avec ce mode, mais prévient que cela
  // changera : on demande donc la vérification complète en toutes lettres.
  return (process.env.DATABASE_URL?.trim() ?? "").replace(/([?&]sslmode=)(?:prefer|require|verify-ca)(?=&|$)/, "$1verify-full");
}

const fingerprint = (value: string) => createHash("sha256").update(value).digest("hex");

/** Celle d'une adresse IP, mêlée au secret de la base : sans lui, on la retrouverait en essayant toutes les adresses. */
const senderPrint = (address: string) => createHmac("sha256", databaseUrl()).update(address).digest("hex");

/** Vrai quand la base est reliée : les avis sont gardés, relus, puis publiés. */
export function keepsReviews(): boolean {
  return databaseUrl() !== "";
}

/** Le schéma ou la table n'existe pas encore. */
const isMissing = (error: unknown) => ["42P01", "3F000"].includes((error as { code?: string } | null)?.code ?? "");

/**
 * Une connexion courte par opération : le site en fait très peu, et l'hébergeur de la base les regroupe.
 * La table manque la toute première fois : on la crée, puis on recommence.
 */
async function connected<T>(work: (client: Client) => Promise<T>): Promise<T> {
  const client = new Client({
    connectionString: databaseUrl(),
    connectionTimeoutMillis: TIMEOUT_MS,
    query_timeout: TIMEOUT_MS,
  });
  // Une coupure entre deux requêtes : la suivante échouera d'elle-même. Sans écouteur, Node arrêterait le site.
  client.on("error", () => {});
  await client.connect();
  try {
    return await work(client);
  } catch (error) {
    if (!isMissing(error)) throw error;
    await client.query(SETUP);
    return await work(client);
  } finally {
    // Fermer la connexion annule aussi une transaction restée en chemin.
    await client.end().catch(() => {});
  }
}

const query = <T extends QueryResultRow>(sql: string, values: unknown[] = []): Promise<T[]> =>
  connected(async (client) => (await client.query<T>(sql, values)).rows);

type StoredReview = {
  id: string;
  subject: ReviewSubject;
  rating: ReviewRating;
  comment: string;
  name: string;
  profession: string;
  received: Date;
  published: Date | null;
};

const COLUMNS =
  "id, sujet as subject, note as rating, commentaire as comment, nom as name, profession, recu_le as received, publie_le as published";

function toReview({ id, subject, rating, comment, name, profession, received }: StoredReview): Review {
  return { id, subject, rating, comment, name, profession, receivedAt: received.toISOString() };
}

const readPublished = unstable_cache(
  async (): Promise<Review[]> => {
    const rows = await query<StoredReview>(
      `select ${COLUMNS} from vitrine.avis where publie_le is not null order by recu_le desc limit 200`,
    );
    return rows.map(toReview);
  },
  // Avec l'empreinte de son adresse : une autre base ne montre jamais les avis de la précédente.
  ["avis-publies", fingerprint(databaseUrl())],
  // Une heure : si la base ne répondait pas, les pages se réparent seules sans attendre une nouvelle publication.
  { tags: [REVIEWS_TAG], revalidate: 3600 },
);

/** Les avis publiés, du plus récent au plus ancien. Une base muette n'empêche jamais une page de s'afficher. */
export async function publishedReviews(): Promise<Review[]> {
  if (!keepsReviews()) return [];
  try {
    return await readPublished();
  } catch (error) {
    console.error("[avis] La lecture des avis a échoué.", describeError(error));
    return [];
  }
}

const TOKEN = /^[\w-]{32}$/;

/**
 * Garde un avis en attente. Renvoie la clé de son lien privé, ou null quand trop d'avis attendent déjà,
 * en tout ou de la même connexion (« sender », l'adresse IP quand l'hébergeur la garantit).
 */
export async function saveReview(review: CheckedReview, receivedAt: Date, sender: string | null): Promise<string | null> {
  const token = randomBytes(24).toString("base64url");
  const saved = await connected(async (client) => {
    await client.query("begin");
    // Un envoi à la fois : sans ce verrou, plusieurs envois au même instant compteraient les mêmes avis et passeraient tous.
    await client.query(`select pg_advisory_xact_lock(${LOCK})`);
    await client.query(
      "update vitrine.avis set expediteur = null where expediteur is not null and recu_le < now() - interval '1 hour'",
    );
    const { rowCount } = await client.query(
      `insert into vitrine.avis (sujet, note, commentaire, nom, profession, cle, recu_le, expediteur)
       select $1, $2::smallint, $3, $4, $5, $6, $7::timestamptz, $8
       where (select count(*) from vitrine.avis where publie_le is null and recu_le > now() - interval '1 hour') < ${MAX_WAITING_PER_HOUR}
         and (select count(*) from vitrine.avis where expediteur = $8) < ${MAX_WAITING_PER_SENDER}`,
      [
        review.subject,
        review.rating,
        review.comment,
        review.name,
        review.profession,
        fingerprint(token),
        receivedAt.toISOString(),
        sender ? senderPrint(sender) : null,
      ],
    );
    await client.query("commit");
    return rowCount === 1;
  });
  return saved ? token : null;
}

/** L'avis d'un lien privé, publié ou non ; null si le lien est faux ou si l'avis a été effacé. */
export async function reviewByToken(token: string): Promise<{ review: Review; published: boolean } | null> {
  if (!keepsReviews() || !TOKEN.test(token)) return null;
  const [row] = await query<StoredReview>(`select ${COLUMNS} from vitrine.avis where cle = $1`, [fingerprint(token)]);
  return row ? { review: toReview(row), published: row.published !== null } : null;
}

/** Publie un avis ou le retire du site. Faux si le lien ne mène plus à aucun avis. */
export async function setReviewPublished(token: string, published: boolean): Promise<boolean> {
  if (!keepsReviews() || !TOKEN.test(token)) return false;
  const rows = await query(
    `update vitrine.avis set publie_le = case when $2::boolean then coalesce(publie_le, now()) end, expediteur = null
     where cle = $1 returning id`,
    [fingerprint(token), published],
  );
  return rows.length > 0;
}

/** Efface un avis pour de bon. */
export async function deleteReview(token: string): Promise<boolean> {
  if (!keepsReviews() || !TOKEN.test(token)) return false;
  const rows = await query("delete from vitrine.avis where cle = $1 returning id", [fingerprint(token)]);
  return rows.length > 0;
}
