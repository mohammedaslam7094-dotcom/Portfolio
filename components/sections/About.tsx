"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function About() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

    return (
        <section id="about" className="py-24 md:py-32 bg-background relative overflow-hidden" ref={containerRef}>
            <div className="container mx-auto px-4 relative z-10">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="relative flex justify-center items-center">
                        {/* Abstract Visual - Balanced Size */}
                        <motion.div
                            style={{ y }}
                            className="relative z-10 w-full max-w-[450px] aspect-square bg-neutral-900/50 rounded-2xl overflow-hidden border border-white/5 p-2 flex flex-col items-center justify-center group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <img
                                src="/about-visual.png"
                                alt="Coding Workspace"
                                className="w-full h-full object-cover rounded-xl opacity-90 group-hover:scale-105 transition-transform duration-700"
                            />
                        </motion.div>

                        {/* Glows */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-primary/20 blur-[100px] -z-10 rounded-full" />
                    </div>

                    <div>
                        <motion.h2
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="text-sm font-medium text-primary uppercase tracking-widest mb-4"
                        >
                            About Me
                        </motion.h2>

                        <motion.h3
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-3xl md:text-5xl font-bold mb-6 leading-tight"
                        >
                            Building <span className="text-white">Real Business Applications</span> in Startup Environments.
                        </motion.h3>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-lg text-muted-foreground leading-relaxed mb-8"
                        >
                            I’m a Junior Software Developer with experience in building real business applications. My journey started with SEO and WordPress development, and I gradually transitioned into frontend development using React and Next.js.
                            <br /><br />
                            I enjoy building structured admin dashboards, management systems, and business websites. I primarily focus on frontend development, API integration, and UI architecture. I have worked in AI-assisted backend environments and understand request–response flow, database connections, and system integration.
                            <br /><br />
                            <span className="text-primary font-medium">I believe in:</span> Learning while building, Shipping real products, and Improving fundamentals continuously.
                        </motion.p>

                        <div className="grid grid-cols-3 gap-8 py-8 border-t border-white/10">
                            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} viewport={{ once: true }}>
                                <h4 className="text-4xl font-bold text-foreground">12+</h4>
                                <p className="text-sm text-muted-foreground mt-1">Interns Guided</p>
                            </motion.div>
                            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} viewport={{ once: true }}>
                                <h4 className="text-4xl font-bold text-foreground">3+</h4>
                                <p className="text-sm text-muted-foreground mt-1">Major Systems</p>
                            </motion.div>
                            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} viewport={{ once: true }}>
                                <h4 className="text-4xl font-bold text-foreground">100%</h4>
                                <p className="text-sm text-muted-foreground mt-1">Dedication</p>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
