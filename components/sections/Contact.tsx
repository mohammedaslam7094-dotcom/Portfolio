"use client";

import { motion } from "framer-motion";

export default function Contact() {
    return (
        <section id="contact" className="py-24 md:py-32 bg-background relative border-t border-white/5">
            <div className="container mx-auto px-4 max-w-2xl text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold mb-6"
                >
                    Let&#39;s work together.
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-muted-foreground mb-12 text-lg"
                >
                    Have a project in mind? Let’s build something impactful together.
                    <br />
                    <span className="text-primary block mt-4">your-email@example.com</span>
                </motion.p>

                <form className="space-y-6 text-left" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="relative group">
                            <input
                                type="text"
                                id="name"
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-4 focus:outline-none focus:border-primary focus:bg-white/10 transition-all peer placeholder:text-transparent"
                                placeholder="Name"
                            />
                            <label
                                htmlFor="name"
                                className="absolute left-4 top-4 text-muted-foreground text-sm transition-all 
                peer-focus:-top-2.5 peer-focus:left-2 peer-focus:bg-background peer-focus:px-2 peer-focus:text-primary 
                peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-2 peer-[:not(:placeholder-shown)]:bg-background peer-[:not(:placeholder-shown)]:px-2 pointer-events-none"
                            >
                                Name
                            </label>
                        </div>

                        <div className="relative group">
                            <input
                                type="email"
                                id="email"
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-4 focus:outline-none focus:border-primary focus:bg-white/10 transition-all peer placeholder:text-transparent"
                                placeholder="Email"
                            />
                            <label
                                htmlFor="email"
                                className="absolute left-4 top-4 text-muted-foreground text-sm transition-all 
                peer-focus:-top-2.5 peer-focus:left-2 peer-focus:bg-background peer-focus:px-2 peer-focus:text-primary 
                peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-2 peer-[:not(:placeholder-shown)]:bg-background peer-[:not(:placeholder-shown)]:px-2 pointer-events-none"
                            >
                                Email
                            </label>
                        </div>
                    </div>

                    <div className="relative group">
                        <textarea
                            id="message"
                            rows={5}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-4 focus:outline-none focus:border-primary focus:bg-white/10 transition-all peer placeholder:text-transparent"
                            placeholder="Message"
                        />
                        <label
                            htmlFor="message"
                            className="absolute left-4 top-4 text-muted-foreground text-sm transition-all 
                peer-focus:-top-2.5 peer-focus:left-2 peer-focus:bg-background peer-focus:px-2 peer-focus:text-primary 
                peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-2 peer-[:not(:placeholder-shown)]:bg-background peer-[:not(:placeholder-shown)]:px-2 pointer-events-none"
                        >
                            Message
                        </label>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full bg-primary text-white font-bold py-4 rounded-lg shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-shadow"
                    >
                        Send Message
                    </motion.button>
                </form>
            </div>
        </section>
    );
}
