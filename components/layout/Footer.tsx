"use client";

import { ArrowUp, Github, Linkedin, Mail, Twitter } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const socialLinks = [
        { icon: <Github className="w-5 h-5" />, href: "https://github.com", label: "GitHub" },
        { icon: <Linkedin className="w-5 h-5" />, href: "https://linkedin.com", label: "LinkedIn" },
        { icon: <Twitter className="w-5 h-5" />, href: "https://twitter.com", label: "Twitter" },
        { icon: <Mail className="w-5 h-5" />, href: "mailto:your-email@example.com", label: "Email" },
    ];

    return (
        <footer className="py-12 border-t border-white/5 bg-background relative z-10">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
                    <div className="text-center md:text-left">
                        <Link href="/" className="relative group inline-block mb-4">
                            <div className="absolute inset-y-10 inset-x-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 opacity-20 group-hover:opacity-50 blur-lg rounded-full transition-opacity duration-500 animate-pulse"></div>
                            <img src="/Port-Logo-1.png" alt="Logo" className="relative h-32 w-auto object-contain z-10 drop-shadow-[0_0_10px_rgba(56,189,248,0.5)]" />
                        </Link>
                        <p className="text-muted-foreground text-sm max-w-sm">
                            Building digital experiences with a focus on motion, interaction, and performance.
                        </p>
                    </div>

                    <div className="flex gap-4">
                        {socialLinks.map((social, index) => (
                            <Link
                                key={index}
                                href={social.href}
                                aria-label={social.label}
                                className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/50 hover:text-primary transition-all duration-300"
                            >
                                {social.icon}
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-muted-foreground text-center md:text-left">
                        &copy; {new Date().getFullYear()} Mohammed Aslam. All rights reserved.
                    </p>

                    <div className="flex items-center gap-6">
                        <span className="text-xs text-muted-foreground/50">
                            Built with Next.js, React & Tailwind
                        </span>
                        <button
                            onClick={scrollToTop}
                            className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors group"
                        >
                            Back to Top
                            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
}
