/* Formulaires : validation accessible et envoi.
 * Envoi : vers site.formEndpoint s'il est renseigné (JSON), sinon via la messagerie du visiteur (mailto). */
import { site } from '../config/site';

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const MESSAGES = {
  required: 'Ce champ est obligatoire.',
  email: 'Saisissez une adresse e-mail valide, par exemple nom@entreprise.com.',
  consent: 'Cochez cette case pour que nous puissions vous répondre.',
  group: 'Choisissez au moins une option.',
};

function errorEl(form: HTMLFormElement, name: string) {
  return form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
}

function setError(form: HTMLFormElement, field: Field | null, name: string, message: string) {
  const el = errorEl(form, name);
  if (el) {
    el.textContent = message;
    el.hidden = !message;
  }
  if (field) {
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }
}

/** Valide les champs d'un conteneur (formulaire entier ou étape). Renvoie le premier champ en erreur. */
export function validate(form: HTMLFormElement, scope: ParentNode = form): HTMLElement | null {
  let first: HTMLElement | null = null;

  // Groupes de cases « au moins une » (le conteneur lui-même peut être un groupe)
  const groups = [...scope.querySelectorAll<HTMLElement>('[data-required-group]')];
  if (scope instanceof HTMLElement && scope.matches('[data-required-group]')) groups.unshift(scope);
  for (const group of groups) {
    const name = group.dataset.requiredGroup!;
    const boxes = [...group.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`)];
    const ok = boxes.some((b) => b.checked);
    setError(form, null, name, ok ? '' : group.dataset.message || MESSAGES.group);
    group.toggleAttribute('data-invalid', !ok);
    if (!ok && !first) first = boxes[0] ?? group;
  }

  for (const field of scope.querySelectorAll<Field>('input[required], select[required], textarea[required]')) {
    let message = '';
    if (field instanceof HTMLInputElement && field.type === 'checkbox') {
      if (!field.checked) message = MESSAGES.consent;
    } else if (!field.value.trim()) {
      message = MESSAGES.required;
    } else if (field instanceof HTMLInputElement && field.type === 'email' && !field.checkValidity()) {
      message = MESSAGES.email;
    }
    setError(form, field, field.name, message);
    if (message && !first) first = field;
  }
  return first;
}

/** Retire l'erreur d'un champ dès qu'il est corrigé. */
function liveClear(form: HTMLFormElement) {
  form.addEventListener('input', (e) => {
    const t = e.target as Field;
    if (!t.name) return;
    if (t.getAttribute('aria-invalid') === 'true' || errorEl(form, t.name)?.textContent) {
      const scope = t.closest('[data-required-group]') ?? t.parentElement ?? form;
      validate(form, scope as ParentNode);
    }
  });
}

/** Construit un texte lisible « Libellé : valeur » à partir des champs nommés. */
function summarize(form: HTMLFormElement): { lines: string[]; data: Record<string, string> } {
  const fd = new FormData(form);
  const data: Record<string, string> = {};
  for (const key of new Set(fd.keys())) {
    if (key === 'website') continue;
    const values = fd.getAll(key).map(String).filter(Boolean);
    if (values.length) data[key] = values.join(', ');
  }
  const lines: string[] = [];
  for (const [key, value] of Object.entries(data)) {
    if (key === 'consent') continue;
    const label =
      form.querySelector<HTMLElement>(`[data-label-for="${key}"]`)?.dataset.labelText ||
      form.querySelector(`label[for="${form.querySelector(`[name="${key}"]`)?.id}"]`)?.textContent?.replace('*', '').trim() ||
      key;
    lines.push(`${label} : ${value}`);
  }
  return { lines, data };
}

export function setupForm(form: HTMLFormElement, options: { subject: () => string; onSuccess?: (mode: 'sent' | 'mail') => void }) {
  form.noValidate = true;
  liveClear(form);
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const submit = form.querySelector<HTMLButtonElement>('[type="submit"]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const invalid = validate(form);
    if (invalid) {
      invalid.focus();
      if (status) status.textContent = 'Certains champs sont à compléter. Ils sont signalés en rouge.';
      return;
    }
    // Champ piège rempli : un robot. On simule un succès sans rien envoyer.
    if ((form.querySelector<HTMLInputElement>('[name="website"]')?.value ?? '') !== '') {
      options.onSuccess?.('sent');
      return;
    }

    const subject = options.subject();
    const { lines, data } = summarize(form);

    if (site.formEndpoint) {
      submit?.setAttribute('disabled', '');
      if (status) status.textContent = 'Envoi en cours…';
      try {
        const res = await fetch(site.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ subject, ...data, summary: lines.join('\n') }),
        });
        if (!res.ok) throw new Error(String(res.status));
        options.onSuccess?.('sent');
      } catch {
        if (status)
          status.innerHTML = `L’envoi n’a pas abouti. Réessayez dans un instant, ou écrivez-nous directement à <a href="mailto:${site.email}">${site.email}</a>.`;
      } finally {
        submit?.removeAttribute('disabled');
      }
      return;
    }

    const body = `${lines.join('\n')}\n\n— Envoyé depuis le site ${site.name}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    options.onSuccess?.('mail');
  });
}
