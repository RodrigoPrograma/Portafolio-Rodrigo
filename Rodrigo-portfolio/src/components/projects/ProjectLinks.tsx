interface ProjectLinksProps {
    title: string;
    repositoryUrl?: string;
    liveUrl?: string;
}

export default function ProjectLinks({
    title,
    repositoryUrl,
    liveUrl,
}: ProjectLinksProps) {
    const links = [
        { url: repositoryUrl, label: "GitHub" },
        { url: liveUrl, label: "Ver demo" },
    ].filter(({ url }) => url);

    if (links.length === 0) return null;

    return (
        <footer className="mt-auto flex flex-wrap gap-3 border-t pt-4">
            {links.map(({ url, label }) => (
                <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} de ${title}`}
                    className="rounded-md border px-3 py-2 text-sm font-medium transition-colors hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                    {label}
                </a>
            ))}
        </footer>
    );
}
