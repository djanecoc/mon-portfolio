import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Github, Clock, Lock } from 'lucide-react';
import { useLanguage } from "../context/LanguageContext";
import { Link, useNavigate } from "react-router-dom";

export default function AllProjects() {
    const { t } = useLanguage();
    const navigate = useNavigate();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: "easeOut" }
        }
    };

    // Use projects from context
    const allProjects = t.projects.items;

    return (
        <section className="bg-base min-h-screen pt-32 pb-20 px-6">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
                    <div>
                        <Link to="/" className="inline-flex items-center gap-2 text-ink/60 hover:text-accent mb-6 transition-colors group">
                            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                            <span className="font-medium">{t.nav?.home || "Back to Home"}</span>
                        </Link>
                        <h1 className="text-4xl md:text-6xl font-serif font-bold text-ink">
                            {t.projects.view_case === "Voir tous les projets" ? "Tous les Projets" : "All Projects"}
                        </h1>
                        <p className="text-xl text-ink/80 mt-4 max-w-2xl">
                            {t.projects.view_case === "Voir tous les projets"
                                ? "Une archive complète de mes travaux, expérimentations et collaborations."
                                : "A complete archive of my works, experiments, and collaborations."}
                        </p>
                    </div>
                </div>

                {/* Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {allProjects.map((project, index) => (
                        <motion.div
                            key={`${project.id}-${index}`}
                            variants={cardVariants}
                            onClick={() => !project.isComingSoon && navigate(`/projects/${project.id}`)}
                            className={`group bg-surface rounded-[2rem] overflow-hidden border border-line transition-all duration-500 flex flex-col ${project.isComingSoon ? 'opacity-80' : 'hover:border-accent/30 hover:shadow-xl cursor-pointer'}`}
                        >
                            {/* Image Container */}
                            <div className="aspect-[4/3] relative overflow-hidden bg-gray-100">
                                <div
                                    className={`absolute inset-0 transition-transform duration-700 ease-out ${project.isComingSoon ? 'grayscale-[0.8] opacity-60' : 'group-hover:scale-105'}`}
                                    style={{ background: project.image }}
                                />
                                <div className="absolute inset-0 bg-ink/10 group-hover:bg-transparent transition-colors duration-500" />

                                {!project.isComingSoon && (
                                    <div className="absolute top-4 right-4">
                                        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-white/90 text-ink backdrop-blur-md shadow-sm">
                                            {project.year}
                                        </span>
                                    </div>
                                )}

                                {project.isComingSoon && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white shadow-xl">
                                            <Lock size={14} className="text-white" />
                                            <span className="text-xs font-bold uppercase tracking-widest">{t.projects.view_case === "Voir tous les projets" ? "Bientôt" : "Coming Soon"}</span>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Content - Only for active projects */}
                            {!project.isComingSoon && (
                                <div className="p-8 flex flex-col flex-grow">
                                    <div className="mb-6">
                                        <p className="text-sm font-bold text-accent uppercase tracking-wider mb-2">{project.category}</p>
                                        <h3 className="text-2xl font-serif font-bold text-ink mb-3 group-hover:text-accent transition-colors">
                                            {project.title}
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {project.tags.map((tag, i) => (
                                                <span key={i} className="text-xs font-medium border border-ink/10 px-2 py-1 rounded text-ink/80">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="mt-auto flex items-center gap-4 pt-6 border-t border-line/50" onClick={(e) => e.stopPropagation()}>
                                        {project.demo_link && (
                                            <a
                                                href={project.demo_link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-ink font-bold hover:text-accent transition-colors"
                                            >
                                                Demo <ArrowUpRight size={16} />
                                            </a>
                                        )}
                                        {project.repo_link && (
                                            <a
                                                href={project.repo_link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-ink/80 hover:text-ink transition-colors ml-auto"
                                            >
                                                <Github size={18} /> Code
                                            </a>
                                        )}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
