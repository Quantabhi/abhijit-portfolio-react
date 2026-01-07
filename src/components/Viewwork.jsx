import React from "react";

const projects = [
    {
        title: "E-Commerce\nPlatform",
        category: "WEB APPLICATION",
        description:
            "Modern shopping experience with real-time inventory and personalized recommendations.",
        link: "https://google.com",
    },
    {
        title: "Design\nSystem",
        category: "UI LIBRARY",
        description:
            "Comprehensive component library with accessibility-first approach.",
        link: "https://google.com",
    },
    {
        title: "Design\nSystem",
        category: "UI LIBRARY",
        description:
            "Comprehensive component library with accessibility-first approach.",
        link: "https://google.com",
    },
    {
        title: "Design\nSystem",
        category: "UI LIBRARY",
        description:
            "Comprehensive component library with accessibility-first approach.",
        link: "https://google.com",
    },
];

export default function ViewWork() {
    return (
        <section
            id="Viewwork"
            className="min-h-screen bg-white px-8 md:px-16 py-24"
        >
            <div className="max-w-5xl mx-auto">

                {projects.map((project, index) => (
                    <div key={index}>
                        {/* Divider */}
                        <div className="border-t border-gray-200" />

                        <div className="grid grid-cols-12 gap-6 py-20 items-start">

                            {/* LEFT */}
                            <div className="col-span-2 text-gray-400 text-sm tracking-widest">
                                <p>{project.id}</p>
                                <p className="mt-6">{project.year}</p>
                            </div>

                            {/* CENTER */}
                            <div className="col-span-7">
                                <h2 className="text-[clamp(3rem,8vw,4rem)] leading-[0.95] font-medium tracking-tight whitespace-pre-line">
                                    {project.title}
                                </h2>
                            </div>

                            {/* RIGHT */}
                            <div id="test1" className="col-span-3 text-gray-500 ">
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    id="project-link"
                                    className="text-xs no-underline text-black"
                                >
                                    {project.category}
                                </a>
                                <p className="text-base leading-relaxed">
                                    {project.description}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Bottom divider */}
                <div className="border-t border-gray-200" />
            </div>
        </section>
    );
}
