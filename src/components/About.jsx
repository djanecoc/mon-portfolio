import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { ArrowUpRight, Download } from "lucide-react";

export default function About() {
    const { t } = useLanguage();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
        }
    };

    const skillColors = {
        "HTML & CSS": "text-orange-600",
        "JavaScript": "text-yellow-500",
        "React & Vue": "text-cyan-500",
        "Node.js": "text-green-600",
        "Tailwind CSS": "text-sky-500",
        "Figma": "text-purple-500"
    };

    const getSkillColor = (skill) => skillColors[skill] || "text-accent";

    return (
        <section id="about" className="section-padding bg-surface relative overflow-hidden pt-32 md:pt-48 pb-32">

            {/* Ambient Background Colors */}
            <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

            <motion.div
                className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
            >

                {/* Left: Image / Visual - Editorial Style */}
                <motion.div variants={itemVariants} className="w-full md:w-1/2 relative">
                    <div className="relative z-10 aspect-[3/4] md:aspect-[4/5] rounded-tl-[100px] rounded-br-[100px] rounded-tr-3xl rounded-bl-3xl overflow-hidden shadow-2xl shadow-ink/10 border border-ink/10">
                        <img
                            src="/profile.jpg"
                            alt="Kacou Victoire"
                            width="600"
                            height="800"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                        />

                        {/* Overlay gradient for depth */}
                        <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent opacity-60"></div>
                    </div>

                    {/* Decorative abstract shape behind */}
                    <div className="absolute -top-6 -left-6 w-full h-full border-[1.5px] border-accent/30 rounded-tl-[100px] rounded-br-[100px] rounded-tr-3xl rounded-bl-3xl -z-10 translate-x-2 translate-y-2"></div>


                </motion.div>

                {/* Right: Content */}
                <div className="w-full md:w-1/2">
                    <motion.div variants={itemVariants} className="mb-8">
                        <span className="eyebrow inline-block mb-4 text-accent font-bold tracking-widest border-b border-accent/20 pb-1">{t.about.eyebrow}</span>
                        <h2 className="text-[2.5rem] md:text-[3.5rem] font-serif font-bold leading-tight text-ink mb-6">
                            {t.about.title}
                        </h2>
                        <p className="text-xl text-ink/70 font-light leading-relaxed mb-8">
                            {t.about.description}
                        </p>

                        <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-ink font-bold border-b border-ink/20 pb-1 hover:border-accent hover:text-accent transition-all group">
                            <Download size={18} className="group-hover:translate-y-0.5 transition-transform" />
                            {t.about.download_cv}
                        </a>


                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h3 className="text-sm font-bold uppercase tracking-widest text-ink/40 mb-6 font-sans">
                            {t.about.skills_title}
                        </h3>

                        <div className="grid grid-cols-2 gap-4">
                            {t.about.skills.map((skill, index) => (
                                <div key={index} className="flex items-center gap-3 group border-b border-line/50 pb-3 hover:border-accent/30 transition-colors">
                                    <span className={`opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ${getSkillColor(skill)}`}>
                                        <ArrowUpRight size={20} strokeWidth={2.5} />
                                    </span>
                                    <span className="text-lg text-ink font-medium group-hover:translate-x-1 transition-transform duration-300 -ml-6 group-hover:ml-0">
                                        {skill}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <div className="flex justify-end mt-12 w-full">
                        <img
                            src="/signature.jpeg"
                            alt="Signature"
                            width="200"
                            height="100"
                            className="h-24 w-auto object-contain rotate-[-5deg] mix-blend-multiply grayscale contrast-[1.5] brightness-[1.1]"
                        />
                    </div>
                </div>

            </motion.div>
        </section>
    );
}
