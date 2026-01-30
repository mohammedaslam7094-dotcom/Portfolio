"use client";

import { motion } from "framer-motion";

const projects = [
    {
        title: "Order Management System",
        category: "Business Application",
        description: "Built a management system for catering services and wholesale businesses. Features include order tracking, CRUD operations, admin dashboard, and responsive UI.",
        tech: ["Next.js", "Express.js", "PostgreSQL", "Prisma", "Tailwind"]
    },
    {
        title: "Travels Management System",
        category: "Booking Platform",
        description: "Developed a system to manage tours, bookings, and customers. Handles package management, booking records, and dynamic data rendering with a clean admin interface.",
        tech: ["Next.js", "Express.js", "PostgreSQL", "Prisma", "Tailwind"]
    },
    {
        title: "Company & Business Websites",
        category: "Web Development",
        description: "Guided interns in building and structuring business websites including Jaz Infotech, KR Power Supports Pvt Ltd, and RSK Catering. Focused on UI structure and clean architecture.",
        tech: ["React", "HTML/CSS", "UI Architecture", "Responsive Design"]
    }
];

export default function Projects() {
    return (
        <section id="projects" className="py-24 md:py-32 bg-background relative z-10">
            <div className="container mx-auto px-4 mb-20">
                <motion.h2
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold text-center"
                >
                    Selected Projects
                </motion.h2>
            </div>

            <div className="container mx-auto px-4 grid gap-20 md:gap-32">
                {projects.map((project, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className={`group grid md:grid-cols-2 gap-8 md:gap-16 items-center ${i % 2 === 1 ? "md:grid-flow-dense" : ""}`}
                    >
                        {/* Image Column */}
                        <div className={`${i % 2 === 1 ? "md:col-start-2" : ""}`}>
                            <div className="aspect-[4/3] bg-neutral-900 rounded-2xl overflow-hidden border border-white/5 relative cursor-pointer group-hover:shadow-2xl group-hover:shadow-primary/10 transition-shadow duration-500">

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex items-center justify-center backdrop-blur-sm">
                                    <span className="px-6 py-3 bg-white/10 border border-white/20 text-white rounded-full font-medium tracking-wide transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 backdrop-blur-md">
                                        View Details
                                    </span>
                                </div>

                                {/* Generative Visual Placeholder */}
                                <div className="w-full h-full bg-gradient-to-br from-neutral-800 to-black p-8 md:p-12 relative overflow-hidden">
                                    <div className={`absolute -top-20 -right-20 w-96 h-96 bg-${i === 0 ? 'purple' : i === 1 ? 'blue' : 'emerald'}-500/20 rounded-full blur-[80px] group-hover:scale-110 transition-transform duration-1000`} />
                                    <div className={`absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t from-black to-transparent z-0`} />

                                    {/* Mockup UI */}
                                    <div className="w-full h-full border border-white/10 bg-white/5 rounded-t-lg relative z-1 p-4 shadow-xl translate-y-8 group-hover:translate-y-6 transition-transform duration-700 ease-out">
                                        <div className="flex gap-2 mb-4">
                                            <div className="w-3 h-3 rounded-full bg-red-500/50" />
                                            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                                            <div className="w-3 h-3 rounded-full bg-green-500/50" />
                                        </div>
                                        <div className="space-y-3">
                                            <div className="h-4 bg-white/10 rounded w-1/3 mb-4" />
                                            <div className="h-20 bg-white/5 rounded w-full" />
                                            <div className="h-20 bg-white/5 rounded w-full" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Text Column */}
                        <div className={`${i % 2 === 1 ? "md:col-start-1" : ""}`}>
                            <div className="flex items-center gap-4 mb-4">
                                <span className="h-[1px] w-12 bg-primary/50" />
                                <span className="text-primary font-mono text-sm tracking-wider uppercase">{project.category}</span>
                            </div>

                            <h3 className="text-3xl md:text-5xl font-bold mb-6 text-foreground leading-tight group-hover:text-white/90 transition-colors">
                                {project.title}
                            </h3>

                            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-3">
                                {project.tech.map((t, ii) => (
                                    <span key={ii} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-white/70 hover:bg-white/10 hover:border-primary/50 transition-all cursor-default">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
