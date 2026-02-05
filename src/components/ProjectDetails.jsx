import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Github, Calendar, Tag } from 'lucide-react';
import { useLanguage } from "../context/LanguageContext";

export default function ProjectDetails() {
    const { id } = useParams();
    const { t } = useLanguage();

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Find the project (simple equality check, might need string/number conversion)
    const project = t.projects.items.find(p => p.id.toString() === id);

    if (!project) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-base text-ink">
                <h2 className="text-4xl font-serif font-bold mb-4">Projet introuvable</h2>
                <Link to="/projects" className="text-accent hover:underline flex items-center gap-2">
                    <ArrowLeft size={20} /> Retour aux projets
                </Link>
            </div>
        );
    }

    return (
        <section className="bg-base min-h-screen pb-20">
            {/* Header Image / Hero for Project */}
            <div className="relative h-[50vh] md:h-[60vh] w-full overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ background: project.image }}
                ></div>
                <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-base to-transparent"></div> {/* Fade to base color */}

                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="max-w-4xl mx-auto px-6 text-center text-white">
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-block py-1 px-3 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-xs font-bold uppercase tracking-widest mb-6"
                        >
                            {project.category}
                        </motion.span>
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-5xl md:text-7xl font-serif font-bold mb-6"
                        >
                            {project.title}
                        </motion.h1>
                    </div>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-6 -mt-20 relative z-10">
                {/* Back Button */}
                <Link to="/projects" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors glass-panel px-4 py-2 rounded-full bg-black/20 backdrop-blur-md">
                    <ArrowLeft size={18} />
                    <span className="font-medium text-sm">Retour aux projets</span>
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-surface rounded-[2rem] p-8 md:p-12 shadow-xl border border-line"
                >
                    {/* Meta Data */}
                    <div className="flex flex-wrap gap-6 md:gap-12 mb-12 border-b border-line pb-8">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                                <Calendar size={18} />
                            </div>
                            <div>
                                <p className="text-xs uppercase tracking-widest text-ink/50 font-bold">Année</p>
                                <p className="font-bold text-ink">{project.year}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                                <Tag size={18} />
                            </div>
                            <div>
                                <p className="text-xs uppercase tracking-widest text-ink/50 font-bold"> Technologies</p>
                                <div className="flex gap-2">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="text-sm font-medium text-ink/80">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="prose prose-lg max-w-none text-ink/80 mb-12">
                        <h3 className="text-2xl font-serif font-bold text-ink mb-6">À propos du projet</h3>
                        <p className="leading-relaxed">
                            {project.details || project.description || "Aucune description détaillée disponible pour ce projet."}
                        </p>
                    </div>

                    {/* Links */}
                    <div className="flex flex-wrap gap-4">
                        {project.demo_link && (
                            <a
                                href={project.demo_link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary flex items-center gap-2"
                            >
                                <span>Voir le site</span>
                                <ArrowUpRight size={18} />
                            </a>
                        )}
                        {project.repo_link && (
                            <a
                                href={project.repo_link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-secondary flex items-center gap-2"
                            >
                                <Github size={18} />
                                <span>Code source</span>
                            </a>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
