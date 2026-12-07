import Link from "next/link";
import type { Project } from "@/content/projects";

const ATTR: Record<Project["attribution"], string> = {
  "built-in-house": "Built in-house",
  "client-work": "Client work",
  "co-authored": "Co-authored",
};

const STATUS: Record<Project["status"], string> = {
  live: "live",
  "in-progress": "in progress",
  archived: "archived",
};

export function SpecSheet({
  project,
  showName = true,
}: {
  project: Project;
  showName?: boolean;
}) {
  const rows: Array<[string, string]> = [
    ["Surface", project.surfaces.join(" · ")],
    ["Stack", project.stack.slice(0, 5).join(" · ")],
    ["Scale", project.scale],
  ];

  if (project.gates) {
    rows.push(["Gates", project.gates.join(" · ")]);
  }

  rows.push(["Lead", project.lead]);

  /* On a case study page the sheet is already here — link out to the repo
     instead of to itself. */
  const viewHref = project.caseStudy && showName ? `/work/${project.slug}` : null;
  const external = project.links[0];

  return (
    <article className="spec">
      <div className="spec-head">
        {showName ? (
          <h3 className="spec-name">{project.name}</h3>
        ) : (
          <span className="spec-name">Specification</span>
        )}
        <span className="spec-attr">{ATTR[project.attribution]}</span>
      </div>

      <dl>
        {rows.map(([key, value]) => (
          <div className="spec-row" key={key}>
            <dt>{key}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div className="spec-foot">
        <span className="dot" data-status={project.status}>
          {STATUS[project.status]}
        </span>
        {viewHref ? (
          <Link
            className="link mono"
            href={viewHref}
            aria-label={`Read the ${project.name} case study`}
          >
            View →
          </Link>
        ) : external ? (
          <a
            className="link mono"
            href={external.href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`${project.name} on GitHub`}
          >
            Repo ↗
          </a>
        ) : null}
      </div>
    </article>
  );
}
