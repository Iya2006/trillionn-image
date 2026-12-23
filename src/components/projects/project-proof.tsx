import type { Project } from "@/content/projects";

/** Où le logiciel sert déjà : son adresse publique, ou le client qui l'utilise (cité avec son accord). */
export function ProjectProof({ project }: { project: Project }) {
  if (project.url) {
    const host = new URL(project.url).host;
    return (
      <p className="rl-proof">
        En ligne&#8239;:{" "}
        <a href={project.url} target="_blank" rel="noopener">
          {host}
          <span className="sr-only"> (nouvel onglet)</span>
        </a>
      </p>
    );
  }
  if (!project.client) return null;
  return <p className="rl-proof">Utilisé par {project.client}</p>;
}
