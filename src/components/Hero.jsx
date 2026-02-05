import { motion } from "framer-motion";
import { ArrowDownRight, ArrowDown, Code2, Terminal, Database, Palette, Coffee, Atom, Figma, Wind, FileCode, Hash } from 'lucide-react';
import { useLanguage } from "../context/LanguageContext";

export default function Hero() {
    const { t } = useLanguage();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.8, ease: "easeOut" }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, scale: 0.9, rotate: -2 },
        visible: {
            opacity: 1,
            scale: 1,
            rotate: 0,
            transition: { duration: 0.8, ease: "backOut" }
        }
    };

    return (
        <section id="hero" className="min-h-screen flex items-center justify-center bg-base relative overflow-hidden pt-28 pb-12 px-6">

            {/* Background Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">

                {/* LEFT CONTENT */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col items-center text-center lg:items-start lg:text-left"
                >
                    {/* Status Badge */}
                    <motion.div variants={itemVariants} className="mb-6 inline-flex items-center gap-2 bg-white/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-ink/5 shadow-sm">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-widest text-ink/60">{t.hero.available}</span>
                    </motion.div>

                    <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-ink leading-[1.1] mb-6 tracking-tight">
                        {t.hero.title_parts.map((part, index) => (
                            <span key={index} className={part.highlight ? "text-accent" : "text-ink"}>
                                {part.text}
                            </span>
                        ))}
                    </motion.h1>

                    <motion.p variants={itemVariants} className="text-lg md:text-xl text-ink/80 leading-relaxed max-w-lg mb-10 font-sans mx-auto lg:mx-0">
                        {t.hero.description_parts.map((part, index) => (
                            <span key={index} className={part.highlight ? "text-ink font-medium" : ""}>
                                {part.text}
                            </span>
                        ))}
                    </motion.p>

                    <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center lg:justify-start">
                        <a href="#projects" className="bg-accent text-white px-8 py-4 rounded-xl font-bold border border-accent hover:bg-ink hover:border-ink hover:text-white transition-all duration-300 shadow-lg shadow-accent/20 flex items-center gap-2 group">
                            {t.hero.cta_projects}
                            <ArrowDownRight size={20} className="group-hover:rotate-[-45deg] transition-transform duration-300" />
                        </a>
                        <a href="/cv.pdf" target="_blank" className="px-8 py-4 rounded-xl font-bold border border-ink/10 hover:border-accent hover:text-accent transition-all duration-300 flex items-center gap-2 group bg-white/50">
                            {t.hero.cta_cv}
                            <ArrowDown size={20} className="group-hover:translate-y-0.5 transition-transform" />
                        </a>
                    </motion.div>
                </motion.div>

                {/* RIGHT VISUAL - TECH CARD */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={cardVariants}
                    className="relative hidden lg:block"
                >
                    {/* Decorative Blobs behind card */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-accent/20 blur-[80px] rounded-full pointer-events-none -z-10"></div>

                    {/* The Code Card */}
                    <div className="bg-[#1e1e1e] rounded-2xl shadow-2xl border border-white/10 overflow-hidden transform rotate-2 hover:rotate-1 transition-transform duration-500 w-full max-w-lg mx-auto">
                        {/* Fake Browser Top Bar */}
                        <div className="bg-[#2d2d2d] px-4 py-3 flex items-center gap-2 border-b border-white/5">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                                <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                            </div>
                            <div className="ml-4 text-[10px] sm:text-xs text-white/40 font-mono">Developer.jsx</div>
                        </div>

                        {/* Code Content - Typewriter Animation */}
                        <motion.div
                            className="p-6 font-mono text-sm sm:text-base leading-7 text-gray-300"
                            initial="hidden"
                            animate="visible"
                            variants={{
                                visible: { transition: { staggerChildren: 0.1, delayChildren: 0.5 } }
                            }}
                        >
                            <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }} className="text-gray-500 mb-2">{t.hero.code_comment}</motion.div>
                            <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
                                <span className="text-[#c678dd]">const</span> <span className="text-[#e5c07b]">Developer</span> <span className="text-[#56b6c2]">=</span> <span className="text-[#ffd700]">{'{'}</span>
                            </motion.div>
                            <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }} className="pl-6">
                                <span className="text-[#e06c75]">firstName</span>: <span className="text-[#98c379]">'Kacou'</span>,
                            </motion.div>
                            <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }} className="pl-6">
                                <span className="text-[#e06c75]">lastName</span>: <span className="text-[#98c379]">'Victoire'</span>,
                            </motion.div>
                            <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }} className="pl-6">
                                <span className="text-[#e06c75]">role</span>: <span className="text-[#98c379]">{t.hero.code_role}</span>,
                            </motion.div>
                            <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }} className="pl-6">
                                <span className="text-[#e06c75]">skills</span>: [<span className="text-[#98c379]">'React'</span>, <span className="text-[#98c379]">'Node'</span>, <span className="text-[#98c379]">'Design'</span>],
                            </motion.div>
                            <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }} className="pl-6">
                                <span className="text-[#61afef]">code</span>: <span className="text-[#c678dd]">async</span> () <span className="text-[#c678dd]">=&gt;</span> <span className="text-[#ffd700]">{'{'}</span>
                            </motion.div>
                            <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }} className="pl-12">
                                <span className="text-[#c678dd]">return</span> <span className="text-[#98c379]">{t.hero.code_return}</span>;
                            </motion.div>
                            <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }} className="pl-6">
                                <span className="text-[#ffd700]">{'}'}</span>
                            </motion.div>
                            <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
                                <span className="text-[#ffd700]">{'}'}</span>;
                                <motion.span
                                    animate={{ opacity: [0, 1, 0] }}
                                    transition={{ repeat: Infinity, duration: 0.8 }}
                                    className="inline-block w-2.5 h-5 bg-accent ml-1 align-middle"
                                />
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* Floating Tech Icons */}
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl z-20"
                    >
                        <Code2 className="text-accent" size={32} />
                    </motion.div>
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                        className="absolute -bottom-8 -left-8 bg-black text-white p-4 rounded-2xl shadow-xl z-20"
                    >
                        <Terminal size={28} />
                    </motion.div>
                    <motion.div
                        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 0.5 }}
                        className="absolute top-1/2 -right-12 bg-white p-3 rounded-xl shadow-xl z-10 hidden sm:block border border-gray-100"
                    >
                        <Database className="text-blue-500" size={24} />
                    </motion.div>
                    <motion.div
                        animate={{ y: [0, 12, 0], rotate: [0, -5, 0] }}
                        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 2 }}
                        className="absolute -top-4 left-12 bg-ink text-white p-3 rounded-xl shadow-xl z-10 hidden sm:block"
                    >
                        <Palette className="text-pink-400" size={24} />
                    </motion.div>
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1.5 }}
                        className="absolute -bottom-4 right-12 bg-white p-2.5 rounded-full shadow-xl z-20 border border-gray-100"
                    >
                        <Coffee className="text-orange-600" size={20} />
                    </motion.div>
                    <motion.div
                        animate={{ y: [0, 10, 0], rotate: 360 }}
                        transition={{
                            y: { repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 },
                            rotate: { repeat: Infinity, duration: 20, ease: "linear" }
                        }}
                        className="absolute top-[60%] -left-10 bg-[#20232a] p-3 rounded-full shadow-xl z-20 hidden sm:block border border-white/10"
                    >
                        <Atom className="text-[#61dafb]" size={30} />
                    </motion.div>

                    {/* New Tech Stack Icons */}
                    <motion.div
                        animate={{ y: [0, -12, 0], rotate: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 0.8 }}
                        className="absolute top-1/4 -left-16 bg-[#f7df1e] p-3 rounded-xl shadow-xl z-10 hidden sm:block"
                    >
                        <div className="font-bold text-black text-xs font-mono">JS</div>
                    </motion.div>
                    <motion.div
                        animate={{ y: [0, 15, 0], rotate: [0, 5, 0] }}
                        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1.2 }}
                        className="absolute top-3/4 -right-8 bg-[#e34f26] p-2.5 rounded-xl shadow-xl z-10 hidden sm:block"
                    >
                        <FileCode className="text-white" size={20} />
                    </motion.div>
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut", delay: 2.5 }}
                        className="absolute -bottom-12 left-1/2 bg-[#1572b6] p-2.5 rounded-xl shadow-xl z-10 hidden sm:block"
                    >
                        <Hash className="text-white" size={20} />
                    </motion.div>
                    <motion.div
                        animate={{ y: [0, 8, 0], rotate: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 6.5, ease: "easeInOut", delay: 3 }}
                        className="absolute top-0 left-1/2 bg-[#38bdf8] p-2.5 rounded-xl shadow-xl z-10 hidden sm:block"
                    >
                        <Wind className="text-white" size={20} />
                    </motion.div>
                    <motion.div
                        animate={{ y: [0, -14, 0] }}
                        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut", delay: 0.2 }}
                        className="absolute top-20 -right-4 bg-black p-2.5 rounded-xl shadow-xl z-10 hidden sm:block border border-white/20"
                    >
                        <Figma className="text-[#A259FF]" size={20} />
                    </motion.div>

                </motion.div>

            </div>
        </section>
    );
}
