import { getProjectCategories, projectsIntro } from "@/lib/projects";

export const metadata = {
  title: "Projects",
  description:
    "A collection of personal products, open-source developer tools, professional engineering work, and ongoing explorations.",
};

export default function Projects() {
  const projectCategories = getProjectCategories();

  return (
    <article className="post">
      <header className="post-header">
        <h1 className="post-title">Projects</h1>
      </header>

      <div className="post-content">
        {projectsIntro.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}

        <nav className="project-toc" aria-label="Project categories">
          {projectCategories.map((category, index) => (
            <span key={category.id}>
              {index > 0 && <span className="project-toc-sep"> · </span>}
              <a href={`#${category.id}`}>{category.title}</a>
            </span>
          ))}
        </nav>

        {projectCategories.map((category) => (
          <section
            key={category.id}
            id={category.id}
            className="project-section"
          >
            <h2>{category.title}</h2>
            {category.intro && (
              <p className="project-section-intro">{category.intro}</p>
            )}

            {category.items.map((project) => (
              <div key={project.slug} id={project.slug} className="project-item">
                <h3>{project.name}</h3>
                {project.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
                {(project.areas || project.status) && (
                  <div className="project-meta">
                    {project.areas && (
                      <p>
                        <strong>Areas:</strong> {project.areas}
                      </p>
                    )}
                    {project.status && (
                      <p>
                        <strong>Status:</strong> {project.status.label}
                        {project.status.href && project.status.linkText && (
                          <>
                            {" — "}
                            <a
                              href={project.status.href}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {project.status.linkText}
                            </a>
                          </>
                        )}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </section>
        ))}

        <p className="project-closing">
          <em>This page evolves as I build and explore new things.</em>
        </p>
      </div>
    </article>
  );
}
