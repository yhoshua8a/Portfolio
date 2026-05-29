// src/components/organisms/ProjectsSection/ProjectsSection.jsx
import React from "react";

export const ProjectsSection = () => {
  // Hardcoded project data using English for identifiers and content
  const projects = [
    {
      id: 3,
      title: "Autodesk Global Profile Service",
      description:
        "Frontend architecture serving millions of active users worldwide. Engineered decoupled components within a robust microfrontend architecture and UI performance at scale.",
      tags: ["React", "Javascript", "Microfrontends", "Webpack"],
      liveUrl: "https://profile.autodesk.com/personalinfo",
      githubUrl: "#",
    },
    {
      id: 1,
      title: "Open Source LitElement Video Component",
      description:
        "Authored and published an open-source, highly reusable custom video player component distributed via npm and webcomponents.org. Engineered using LitElement and native Web Components standards.",
      tags: ["LitElement", "Javascript", "Web Components", "HTML", "CSS"],
      liveUrl: "https://www.webcomponents.org/element/lit-video",
      githubUrl: "https://github.com/yhoshua8a/lit-video",
    },
    {
      id: 2,
      title: "BBVA Insurance Core Platform",
      description:
        "Led the front-end architecture and UI design system integration for BBVA’s greenfield life insurance platform from scratch to production. API integrations and bridging technical requirements.",
      tags: ["Javascript", "Sass", "Web components", "Polymer", "HTML"],
      liveUrl:
        "https://www.bbva.mx/personas/productos/seguros/vida/seguro-de-vida.html",
      githubUrl: "#",
    },
    {
      id: 1,
      title: "Courier API Hub",
      description:
        "A scalable serverless shipping guide system built with AWS Lambda, API Gateway, and DynamoDB. Features real-time discount calculation and secure S3 pre-signed URLs.",
      tags: [
        "Node.js",
        "AWS Lambda",
        "DynamoDB",
        "Serverless",
        "Cognito",
        "Next.js",
      ],
      liveUrl: "https://cotizador.enjoyenvios.mx/login",
      githubUrl: "#",
    },
    {
      id: 1,
      title: "Industrial Automation IDE Platform",
      description:
        "Engineered core frontend modules and data delivery layers for an enterprise desktop IDE utilized by automation engineers to program physical plant machinery and factory control loops.",
      tags: ["Angular", "GraphQL", "Kotlin", "Docker", "Electron"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      id: 1,
      title: "React Scaffolding Tool",
      description:
        "Designed and released an advanced project starter kit implementing decoupled UI/Logic patterns in React. Integrated Gulp task runners to automate boilerplate generation.",
      tags: ["React", "Javascript", "Gulp"],
      liveUrl: "#",
      githubUrl: "https://github.com/yhoshua8a/react-app-structure",
    },
    {
      id: 1,
      title: "Modular React & SMACSS Architecture",
      description:
        "Developed an architectural reference blueprint demonstrating clean separation using the Container/Presentational component pattern. Built a highly structured SCSS design system.",
      tags: ["React", "Javascript", "CSS", "SMACSS"],
      liveUrl: "#",
      githubUrl: "https://github.com/yhoshua8a/React-architecture-example",
    },
  ];

  return (
    <section
      id="projects"
      className="w-full py-24 bg-[#0d1117] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* SECTION HEADER */}
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-content-primary font-sans">
            Featured Projects
          </h2>
          <div className="w-16 h-0.5 bg-brand mt-4 mx-auto md:mx-0"></div>
    <p className="text-content-secondary text-base md:text-lg leading-relaxed font-sans">
    A curated selection of <span className="bg-linear-to-r from-[#3b82f6] to-[#22d3ee] bg-clip-text text-transparent font-semibold">scalable frontend/backend ecosystems</span>, enterprise design systems and advanced architectural blueprints.
  </p>
        </div>

        {/* PROJECTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              /* CORRECCIÓN: Sombra explícita usando el azul #3b82f6 con opacidad en hexadecimal o rgba nativo */
              className="flex flex-col justify-between p-6 bg-linear-to-b from-surface/40 to-surface/10 border border-brand-muted/10 rounded-2xl backdrop-blur-xs relative overflow-hidden transition-all duration-300 ease-out hover:border-[#3b82f6]/50 hover:shadow-[0_0_35px_10px_rgba(59,130,246,0.2)] hover:-translate-y-2 group cursor-pointer"
            >
              {/* CORRECCIÓN: Destello usando el azul explícito */}
              <div className="absolute inset-0 bg-linear-to-tr from-transparent via-[#3b82f6]/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none"></div>

              <div>
                {/* PROJECT TITLE */}
                <h3 className="text-xl font-bold text-content-primary font-sans group-hover:text-[#3b82f6] transition-colors duration-300">
                  {project.title}
                </h3>

                {/* PROJECT DESCRIPTION */}
                <p className="text-content-secondary text-sm leading-relaxed mt-3 line-clamp-4">
                  {project.description}
                </p>

                {/* TECH TAGS */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      /* CORRECCIÓN: Colores e iluminación de los chips usando el azul explícito de forma segura */
                      className="px-2.5 py-1 text-xs font-medium font-mono text-[#3b82f6] bg-[#3b82f6]/10 rounded-md border border-[#3b82f6]/20 transition-all duration-300 group-hover:bg-[#3b82f6]/20 group-hover:border-[#3b82f6]/50 group-hover:shadow-[0_0_10px_rgba(59,130,246,0.3)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* ACTION LINKS */}
              <div className="flex items-center gap-6 mt-8 pt-4 border-t border-brand-muted/5">
                {/* CORRECCIÓN: Subrayado animado usando el color explícito */}

                {project.githubUrl !== "#" && (
                  <a
                    target="_blank"
                    href={project.githubUrl}
                    className="text-xs font-mono font-bold uppercase tracking-wider text-content-primary hover:text-[#22d3ee] transition-colors duration-200 relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#22d3ee] after:transition-all after:duration-300 hover:after:w-full"
                  >
                    Code &rarr;
                  </a>
                )}

                {project.liveUrl !== "#" && (
                  <a
                    target="_blank"
                    href={project.liveUrl}
                    className="text-xs font-mono font-bold uppercase tracking-wider text-content-primary hover:text-[#22d3ee] transition-colors duration-200 relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#22d3ee] after:transition-all after:duration-300 hover:after:w-full"
                  >
                    Live Demo &rarr;
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
