"use client";

import { motion } from "framer-motion";
import {
    Database,
    Layout,
    Settings,
    Server,
    Globe,
    Users,
    LineChart,
    Code
} from "lucide-react";

// --- Icons Components ---

const ReactIcon = ({ className }: { className?: string }) => (
    <svg viewBox="-10.5 -9.45 21 18.9" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="0" cy="0" r="2" fill="currentColor"></circle>
        <g stroke="currentColor" strokeWidth="1" fill="none">
            <ellipse rx="10" ry="4.5"></ellipse>
            <ellipse rx="10" ry="4.5" transform="rotate(60)"></ellipse>
            <ellipse rx="10" ry="4.5" transform="rotate(120)"></ellipse>
        </g>
    </svg>
);

const NextJsIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
        <path d="M15.5 15.66L9 7.25V16h1.5V9.45l6.5 8.41V8h-1.5z" />
    </svg>
);

const JsIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M0 0h24v24H0V0z" fill="none" />
        <path d="M3 3h18v18H3V3zm2.54 17h2.61V8.65H5.54V20zm9.33-9.5c.87.5 1.45 1.15 1.45 2.15 0 1.29-.68 1.95-2.06 1.95-.91 0-1.51-.38-2.02-.79l-.86 1.58c.79.62 1.8 1.05 3.01 1.05 2.5 0 4.1-1.35 4.1-3.66 0-2.3-1.68-3.08-3.52-3.83-1.12-.46-1.52-.77-1.52-1.4 0-.58.55-1.04 1.42-1.04.83 0 1.5.31 1.98.69l.9-1.55c-.75-.62-1.74-.98-2.92-.98-2.15 0-3.66 1.25-3.66 3.32 0 1.95 1.53 2.76 3.68 3.51z" />
    </svg>
);

const TailwindIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" />
    </svg>
);

const HtmlIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.146.023L18.307 3.91H4.25l.696 8.176h9.041l-.434 4.536-4.102 1.133-3.962-1.118-.236-2.65H2.339l.523 5.42 8.705 2.45 8.732-2.466 1.15-11.966H8.531z" />
    </svg>
);

const CssIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-9.75l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.183-2.11H3.075l.431 4.88 5.666 1.558 5.59-1.54.915-10.222H5.976l.241 2.645h8.56l.24-2.645H19.5z" />
    </svg>
);

const NodeIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M1.536125 10.966l-.001125 4.312c-.00125.753.40775 1.458 1.06675 1.821l3.59375 1.933c.6775.364 1.488375.364 2.164625 0l3.0515-1.579c.6775-.35.97875-1.129.980125-1.884l.001625-1.291.002-1.782c.00125-.753-.306625-1.529-.98275-1.892l-3.328-1.791c-.6775-.364-1.488375-.364-2.1645.001l-1.890625 1.018-1.597 1.056c-.660875.437-.938875 1.258-.896375 2.079zM12.980375 7.172l3.242125-1.678c.6775-.35 1.488375-.35 2.1645.001l3.328 1.791c.676125.362.983875 1.139.98275 1.892l-.002125 1.782-.001125 1.291c-.00125.755-.303125 1.534-.980125 1.884l-3.0515 1.579c-.67625.364-1.48725.364-2.164625 0l-3.59375-1.933c-.659-.364-1.068-1.068-1.06675-1.821l.001125-4.312c.0425-.822.3205-1.643.981375-2.081l1.595875-1.056 1.890625-1.018zM12.016375.002c-.6775-.364-1.488375-.364-2.1645 0L5.328125 2.339l-.022625.011c.791625.064 1.547125.434 2.109625 1.008l3.197375 3.268 3.167875-3.238c.571125-.584 1.34025-.958 2.144875-1.018l-.022625-.011L12.016375.002zM10.875 19.389l-3.876125 1.996c-.677625.35-1.4885.35-2.164625 0l-.36775-.19c1.94725-.239 3.659875-1.42 4.498875-3.023l1.834125 1.056c.02625.015.051125.031.0755.047v.114zM24 13.911l-.367625.19c-.67625.35-1.48725.35-2.164625 0l-3.876125-1.996.074875-.114c.024375-.016.04925-.032.0755-.047l1.834125-1.056c.839 1.603 2.551625 2.784 4.498875 3.023z" />
    </svg>
);

const ExpressIcon = ({ className }: { className?: string }) => (
    <span className={`font-mono font-bold tracking-tighter ${className}`} style={{ fontSize: '0.8em', lineHeight: '1em' }}>EX</span>
);

const DbIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M12 2C6.48 2 2 4.02 2 6.5C2 8.98 6.48 11 12 11C17.52 11 22 8.98 22 6.5C22 4.02 17.52 2 12 2ZM12 13.5C6.48 13.5 2 11.48 2 9V11.5C2 13.98 6.48 16 12 16C17.52 16 22 13.98 22 11.5V9C22 11.48 17.52 13.5 12 13.5ZM12 18.5C6.48 18.5 2 16.48 2 14V16.5C2 18.98 6.48 21 12 21C17.52 21 22 18.98 22 16.5V14C22 16.48 17.52 18.5 12 18.5Z" />
    </svg>
);

const PrismaIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M4.24835 15.696L11.7583 23.9478L22.6186 1.48529L19.9845 0.584717L12.33 16.8906L8.85044 1.48529L4.24835 15.696ZM2.63935 22.0125L0.267822 23.3323L7.36399 2.06287L2.63935 22.0125Z" />
    </svg>
);


// Tech Stack Data
const techStack = [
    {
        category: "Frontend Development",
        icon: <Layout className="w-6 h-6 text-blue-400" />,
        description: "Building responsive, pixel-perfect interfaces.",
        skills: [
            { name: "React", Icon: ReactIcon, color: "text-cyan-400", bg: "group-hover:bg-cyan-400/10", border: "group-hover:border-cyan-400/50" },
            { name: "Next.js", Icon: NextJsIcon, color: "text-white", bg: "group-hover:bg-white/10", border: "group-hover:border-white/50" },
            { name: "JavaScript", Icon: JsIcon, color: "text-yellow-400", bg: "group-hover:bg-yellow-400/10", border: "group-hover:border-yellow-400/50" },
            { name: "Tailwind CSS", Icon: TailwindIcon, color: "text-cyan-300", bg: "group-hover:bg-cyan-300/10", border: "group-hover:border-cyan-300/50" },
            { name: "HTML5", Icon: HtmlIcon, color: "text-orange-500", bg: "group-hover:bg-orange-500/10", border: "group-hover:border-orange-500/50" },
            { name: "CSS3", Icon: CssIcon, color: "text-blue-500", bg: "group-hover:bg-blue-500/10", border: "group-hover:border-blue-500/50" },
        ]
    },
    {
        category: "Backend & Databases",
        icon: <Server className="w-6 h-6 text-indigo-400" />,
        description: "Scalable architectures built with the full help of AI Agents.",
        skills: [
            { name: "Node.js", Icon: NodeIcon, color: "text-green-500", bg: "group-hover:bg-green-500/10", border: "group-hover:border-green-500/50" },
            { name: "Express.js", Icon: ExpressIcon, color: "text-gray-400", bg: "group-hover:bg-gray-400/10", border: "group-hover:border-gray-400/50" },
            { name: "PostgreSQL", Icon: DbIcon, color: "text-blue-300", bg: "group-hover:bg-blue-300/10", border: "group-hover:border-blue-300/50" },
            { name: "MySQL", Icon: DbIcon, color: "text-blue-400", bg: "group-hover:bg-blue-400/10", border: "group-hover:border-blue-400/50" },
            { name: "Prisma", Icon: PrismaIcon, color: "text-teal-400", bg: "group-hover:bg-teal-400/10", border: "group-hover:border-teal-400/50" },
        ]
    },
    {
        category: "Other Expertise",
        icon: <Settings className="w-6 h-6 text-purple-400" />,
        description: "Tools & methodologies for production success.",
        skills: [
            { name: "REST APIs", Icon: Globe, color: "text-green-400", bg: "group-hover:bg-green-400/10", border: "group-hover:border-green-400/50" },
            { name: "Dashboards", Icon: LineChart, color: "text-pink-400", bg: "group-hover:bg-pink-400/10", border: "group-hover:border-pink-400/50" },
            { name: "SEO", Icon: Globe, color: "text-yellow-200", bg: "group-hover:bg-yellow-200/10", border: "group-hover:border-yellow-200/50" },
            { name: "Mentoring", Icon: Users, color: "text-orange-300", bg: "group-hover:bg-orange-300/10", border: "group-hover:border-orange-300/50" },
        ]
    }
];

export default function Skills() {
    return (
        <section id="skills" className="py-24 bg-background relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                {/* Headers */}
                <div className="mb-16 text-center max-w-2xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60"
                    >
                        Tech Stack & Expertise
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-muted-foreground"
                    >
                        Tools and technologies I use to build scalable, production-ready applications.
                    </motion.p>
                </div>

                {/* Cards Grid */}
                <div className="grid md:grid-cols-3 gap-6">
                    {techStack.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 }}
                            whileHover={{ y: -5 }}
                            className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 hover:bg-white/[0.07] transition-all duration-300"
                        >
                            {/* Hover Gradient Border Logic */}
                            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none border border-primary/30" />

                            {/* Category Header */}
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-white/5 rounded-lg border border-white/10 group-hover:bg-primary/10 group-hover:border-primary/20 transition-colors duration-300">
                                    {category.icon}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-foreground">{category.category}</h3>
                                    <p className="text-xs text-muted-foreground mt-1">{category.description}</p>
                                </div>
                            </div>

                            {/* Tech Grid */}
                            <div className="grid grid-cols-2 gap-3">
                                {category.skills.map((skill, i) => (
                                    <div
                                        key={i}
                                        className={`group/skill relative flex items-center gap-3 p-3 rounded-lg bg-black/20 border border-white/5 hover:border-white/10 transition-all duration-300 overflow-hidden ${skill.bg} ${skill.border} hover:border-opacity-50`}
                                    >
                                        {/* Icon Placeholder (Circle/Icon) */}
                                        <div className={`w-8 h-8 rounded flex items-center justify-center bg-white/5 ${skill.color}`}>
                                            <skill.Icon className="w-5 h-5" />
                                        </div>

                                        <span className={`text-sm font-medium text-muted-foreground group-hover/skill:text-foreground transition-colors ${skill.color}`}>
                                            {skill.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Proof Line */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="mt-16 text-center"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-muted-foreground">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Applied across real-world SaaS dashboards, admin panels, and production projects.
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
