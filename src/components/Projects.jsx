import { motion } from "framer-motion";
import { ArrowUpRight, Github, Lock, Clock } from 'lucide-react';
import { useLanguage } from "../context/LanguageContext";
import { Link, useNavigate } from "react-router-dom";

export default function Projects() {
    const { t } = useLanguage();
    const navigate = useNavigate();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <section id="projects" className="section-padding bg-base">
            <div className="max-w-7xl mx-auto">

                {/* Centered Header Layout */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mb-16 text-center max-w-3xl mx-auto"
                >
                    <span className="eyebrow mb-4 inline-block text-accent font-bold tracking-widest">{t.projects.eyebrow}</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight text-ink mb-8">
                        {t.projects.description_parts.map((part, index) => (
                            <span key={index} className={part.highlight ? "text-accent" : ""}>
                                {part.text}
                            </span>
                        ))}
                    </h2>

                    <Link to="/projects" className="inline-flex items-center gap-2 group text-ink font-medium border-b border-ink/20 pb-1 hover:border-accent hover:text-accent transition-all duration-300">
                        {t.projects.view_case} <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
                    </Link>
                </motion.div>

                {/* Bento Grid layout */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                >
                    {t.projects.items.map((project, index) => (
                        <motion.div
                            key={project.id}
                            variants={cardVariants}
                            onClick={() => !project.isComingSoon && navigate(`/projects/${project.id}`)}
                            className={`group relative rounded-[2rem] overflow-hidden ${project.isComingSoon ? 'cursor-default' : 'cursor-pointer'} ${project.size === 'large' ? 'lg:col-span-4 aspect-[4/3] md:aspect-[16/9]' :
                                project.size === 'medium' ? 'lg:col-span-3 aspect-square md:aspect-[4/3]' :
                                    'lg:col-span-2 aspect-square'
                                }`}
                        >
                            {/* Background Image / Gradient */}
                            <div
                                className={`absolute inset-0 transition-transform duration-700 ease-out ${project.isComingSoon ? 'scale-100 grayscale-[0.8] opacity-50' : 'group-hover:scale-105'}`}
                                style={{ background: project.image }}
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-ink/10 group-hover:bg-ink/5 transition-colors duration-500" />

                            {/* Content Gradient Overlay - Always visible at bottom for text readability */}
                            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-90" />

                            {/* Top Gradient for header readability */}
                            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent opacity-80" />

                            {/* Main Content */}
                            <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-between text-white">
                                {project.isComingSoon ? (
                                    <div className="h-full w-full flex items-center justify-center">
                                        <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white shadow-2xl transform hover:scale-105 transition-transform duration-300">
                                            <div className="relative">
                                                <div className="absolute inset-0 bg-accent blur-sm opacity-50 rounded-full animate-pulse"></div>
                                                <div className="relative z-10 bg-accent rounded-full p-1">
                                                    <Lock size={14} className="text-white" />
                                                </div>
                                            </div>
                                            <span className="font-bold uppercase tracking-widest text-sm">{t.projects.view_case === "Voir tous les projets" ? "Bientôt" : "Coming Soon"}</span>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div className="flex justify-between items-start">
                                            <span className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-accent text-white border border-accent/20 shadow-sm">
                                                {project.year}
                                            </span>

                                            {/* Action Buttons */}
                                            <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                                                {project.repo_link && (
                                                    <a
                                                        href={project.repo_link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white text-white hover:text-ink backdrop-blur-md transition-all font-medium text-sm"
                                                    >
                                                        <Github size={16} />
                                                        <span>{t.projects.btn_code}</span>
                                                    </a>
                                                )}
                                                {project.demo_link && (
                                                    <a
                                                        href={project.demo_link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-white hover:bg-white hover:text-accent shadow-lg transition-all font-medium text-sm"
                                                    >
                                                        <span>{t.projects.btn_demo}</span>
                                                        <ArrowUpRight size={16} />
                                                    </a>
                                                )}
                                            </div>
                                        </div>

                                        <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                            <p className="text-sm font-medium mb-2 text-white/90 uppercase tracking-wider">{project.category}</p>
                                            <h3 className={`font-serif font-bold leading-none mb-4 ${project.size === 'small' ? 'text-2xl' : 'text-3xl md:text-5xl'
                                                }`}>
                                                {project.title}
                                            </h3>

                                            {/* Tech Stack Tags - Always Visible */}
                                            <div className="flex flex-wrap gap-2 mt-4">
                                                {project.tags.map((tag, i) => (
                                                    <span key={i} className="text-[10px] md:text-xs font-medium border border-white/20 px-2 py-1 rounded text-white bg-black/20 backdrop-blur-sm text-shadow-sm">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Mobile CTA (Hidden on desktop since we have it in header now) */}
                <div className="mt-12 md:hidden flex justify-center">
                    <a href="#contact" className="btn-secondary w-full text-center">
                        {t.projects.view_case}
                    </a>
                </div>

            </div>
        </section>
    );
}
