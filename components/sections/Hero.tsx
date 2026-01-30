"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ArrowRight, Mail, MousePointer2, Code2, Terminal, Layers } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, MouseEvent } from "react";

export default function Hero() {
    const [mounted, setMounted] = useState(false);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const background = useMotionTemplate`
        radial-gradient(
          650px circle at ${mouseX}px ${mouseY}px,
          rgba(139, 92, 246, 0.1),
          transparent 80%
        )
      `;

    useEffect(() => {
        setMounted(true);
    }, []);

    function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    if (!mounted) return null;

    return (
        <section
            className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-20 group"
            onMouseMove={handleMouseMove}
        >
            {/* Dynamic Background Spotlight */}
            <motion.div
                className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100 z-0"
                style={{ background }}
            />

            {/* Grid Pattern */}
            <div
                className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.04] z-0"
                style={{
                    backgroundImage: `
            linear-gradient(to right, #808080 1px, transparent 1px),
            linear-gradient(to bottom, #808080 1px, transparent 1px)
          `,
                    backgroundSize: '4rem 4rem',
                    maskImage: 'radial-gradient(ellipse 60% 50% at 50% 0%, #000 70%, transparent 100%)'
                }}
            />

            {/* Floating Elements (Decorative) */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                <div className="absolute top-1/4 left-10 md:left-20 animate-float-slow opacity-20">
                    <Code2 size={48} className="text-primary" />
                </div>
                <div className="absolute bottom-1/3 right-10 md:right-20 animate-float-reverse opacity-20">
                    <Layers size={48} className="text-purple-400" />
                </div>
                <div className="absolute top-1/3 right-1/4 animate-float opacity-10">
                    <Terminal size={32} className="text-white" />
                </div>
            </div>

            <div className="container px-4 mx-auto relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

                    {/* Left Side: Large Profile Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5, x: -50 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="relative flex justify-center lg:justify-end lg:pr-12 group/image"
                    >
                        <div className="relative w-60 h-80 md:w-72 md:h-96 lg:w-[400px] lg:h-[550px]">
                            {/* Abstract Gradient Blob Background */}
                            <div className="absolute -inset-4 bg-gradient-to-r from-primary/50 to-purple-600/50 rounded-[2.5rem] blur-3xl opacity-30 group-hover/image:opacity-60 transition-opacity duration-500 animate-pulse-glow" />

                            {/* Main Image Card */}
                            <div className="relative w-full h-full rounded-[2rem] overflow-hidden border border-white/10 bg-neutral-900/50 shadow-2xl z-10 group-hover/image:scale-[1.02] transition-transform duration-500">
                                {/* Glass Sheen */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-white/20 via-transparent to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-500 z-20 pointer-events-none" />

                                <Image
                                    src="/profile.png"
                                    alt="Profile"
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover/image:scale-110"
                                    priority
                                />
                            </div>

                            {/* Decorative Corner Elements */}
                            <div className="absolute -top-6 -right-6 w-12 h-12 bg-white/5 border border-white/10 rounded-full backdrop-blur-md flex items-center justify-center z-20 animate-float">
                                <Code2 size={20} className="text-primary" />
                            </div>
                            <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-white/5 border border-white/10 rounded-full backdrop-blur-md flex items-center justify-center z-20 animate-float-slow">
                                <Terminal size={20} className="text-purple-400" />
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Side: Content */}
                    <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                        {/* Animated Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="mb-6"
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-medium tracking-widest uppercase text-muted-foreground backdrop-blur-md hover:bg-white/10 transition-colors cursor-default">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                </span>
                                Available for new projects
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="max-w-2xl relative"
                        >
                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
                                <span className="text-foreground inline-block">Frontend Focused</span>
                                <br />
                                <span className="inline-block relative">
                                    <span className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-purple-600/30 blur-lg opacity-50" />
                                    <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-indigo-500 animate-shine bg-[length:200%_auto]">
                                        Software Engineer.
                                    </span>
                                </span>
                            </h1>

                            <p className="text-base md:text-lg text-muted-foreground/80 mb-8 leading-relaxed font-light">
                                I craft sleek, responsive, and performance-optimized web applications using
                                <span className="mx-1.5 px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white text-sm font-medium align-middle">React</span>
                                &
                                <span className="mx-1.5 px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white text-sm font-medium align-middle">Next.js</span>.
                                <br className="hidden lg:block" />
                                Merging technical expertise with design sensibility to build digital products that matter.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center lg:justify-start gap-4 w-full">
                                <Link
                                    href="#projects"
                                    className="relative group px-8 py-3.5 bg-primary overflow-hidden rounded-full font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:scale-105 active:scale-95 w-full sm:w-auto flex justify-center"
                                >
                                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                                    <div className="relative flex items-center gap-2">
                                        View My Work
                                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </Link>
                                <Link
                                    href="#contact"
                                    className="group px-8 py-3.5 bg-transparent border border-white/10 text-foreground rounded-full font-medium hover:bg-white/5 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 w-full sm:w-auto"
                                >
                                    <Mail size={18} />
                                    Contact Me
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Scroll indicator - Adjusted Position */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
            >
                <div className="w-[1px] h-12 sm:h-16 bg-gradient-to-b from-transparent via-primary/50 to-transparent" />
            </motion.div>
        </section>
    );
}
