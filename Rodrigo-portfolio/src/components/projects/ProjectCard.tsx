import type { Project } from "@/types/project";
import ProjectTags from "./ProjectTags";
import ProjectLinks from "./ProjectLinks";

interface ProjectCardProps {
    project: Project;
}

export default function ProjectCard({
    project,
}: ProjectCardProps) {
    return (
        <article
            className="
                flex
                h-full
                flex-col
                overflow-hidden
                rounded-xl
                border
                bg-white
                shadow-sm
            "
        >
            {project.image && (
                <figure className="aspect-video overflow-hidden">
                    <img
                        src={project.image}
                        alt={project.alt ?? ""}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top"
                    />
                </figure>
            )}

            <div
                className="
                    flex
                    flex-1
                    flex-col
                    gap-6
                    p-6
                "
            >
                <header>
                    {project.context && (
                        <p className="mb-2 text-sm font-medium text-gray-600">
                            {project.context}
                        </p>
                    )}
                    <h3 className="mb-2 text-xl font-semibold">
                        {project.title}
                    </h3>

                    {project.status && (
                        <p className="mb-2 text-sm text-gray-600">{project.status}</p>
                    )}

                    <p>
                        {project.description}
                    </p>
                </header>

                {project.technologies && (
                    <ProjectTags technologies={project.technologies} />
                )}

                <ProjectLinks
                    title={project.title}
                    repositoryUrl={project.repositoryUrl}
                    liveUrl={project.liveUrl}
                />
            </div>
        </article>
    );
}
