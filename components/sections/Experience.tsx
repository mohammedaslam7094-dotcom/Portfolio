"use client";

import { motion } from "framer-motion";

const experiences = [
    {
        company: "Jaz Infotech",
        role: "Junior Software Developer",
        period: "Recent",
        description: "Focusing on building real business applications, structured admin dashboards, and management systems. Transitioned from SEO/WordPress to full-stack frontend development with React and Next.js."
    },
    {
        company: "Jaz Infotech",
        role: "Team Lead / Mentor",
        period: "Ongoing",
        description: "Guided 12+ interns in frontend development, helping them understand project structure, build responsive layouts, work with React components, and deploy production-ready sites."
    },
    {
        company: "Jaz Infotech",
        role: "SEO & WordPress Developer",
        period: "Past",
        description: "Started journey with SEO optimization and WordPress development before moving into custom application development."
    }
];

export default function Experience() {
    return (
        <section id="experience" className="py-24 md:py-32 bg-background relative z-10">
            <div className="container mx-auto px-4">
                <div className="mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-bold mb-4"
                    >
                        Experience & Mentorship
                    </motion.h2>
                    <div className="h-1 w-20 bg-primary rounded-full" />
                </div>

                <div className="max-w-4xl mx-auto">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: index * 0.1 }}
                            className="relative pl-8 md:pl-0 py-8 md:grid md:grid-cols-[1fr_2px_2fr] gap-8 group"
                        >
                            {/* Date (Left on Desktop) */}
                            <div className="md:text-right hidden md:block">
                                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{exp.company}</h3>
                                <span className="text-sm text-muted-foreground font-mono mt-1 block">{exp.period}</span>
                            </div>

                            {/* Timeline Line/Dot */}
                            <div className="hidden md:flex flex-col items-center relative">
                                <div className="w-[1px] h-full bg-border group-last:h-1/2 absolute top-0" />
                                <div className="w-3 h-3 rounded-full bg-background border-2 border-primary z-10 mt-2.5 group-hover:scale-125 transition-transform" />
                            </div>

                            {/* Content */}
                            <div className="relative border-l border-border pl-8 md:border-l-0 md:pl-0">
                                {/* Mobile Header */}
                                <div className="md:hidden mb-2">
                                    <h3 className="text-xl font-bold text-foreground">{exp.company}</h3>
                                    <span className="text-sm text-muted-foreground font-mono">{exp.period}</span>
                                </div>

                                <h4 className="text-lg font-medium text-foreground mb-3">{exp.role}</h4>
                                <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
