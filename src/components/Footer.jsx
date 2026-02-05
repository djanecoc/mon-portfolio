import { useLanguage } from "../context/LanguageContext";
import { ArrowUpRight, Github, Linkedin, Instagram, Facebook, MessageCircle, Video, Clock, MapPin } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();
    const { t } = useLanguage();

    return (
        <footer className="bg-ink text-white py-20 px-6 rounded-t-[3rem] mt-[-2rem] relative z-20 overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col justify-between min-h-[400px]">

                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-16 border-b border-white/10 pb-12">
                    {/* Brand / Role / Catchphrase */}
                    <div className="md:col-span-5 flex flex-col justify-between">
                        <div>
                            <h2 className="font-serif text-5xl md:text-7xl font-bold leading-none mb-6 tracking-tight">
                                Kacou<span className="text-accent">.</span>
                            </h2>
                            <p className="text-white/80 text-lg md:text-xl max-w-sm font-light mb-8">
                                {t.footer.role}
                            </p>
                        </div>

                        <p className="text-2xl md:text-3xl font-serif font-bold text-white/90 leading-tight max-w-sm mt-8 md:mt-0">
                            "{t.footer.catchphrase}"
                        </p>
                    </div>

                    {/* Links Grid */}
                    <div className="md:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
                        {/* Socials - Compact 2 Columns */}
                        <div className="flex flex-col gap-6 md:col-span-2">
                            <span className="text-accent/80 uppercase tracking-widest text-xs font-bold">Socials</span>
                            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                                <a href="https://wa.me/2250565255227" target="_blank" aria-label="WhatsApp" className="text-white/70 hover:text-white flex items-center gap-2 group transition-colors">
                                    <MessageCircle size={18} className="group-hover:text-accent transition-colors" /> WhatsApp
                                </a>
                                <a href="#" aria-label="LinkedIn" className="text-white/70 hover:text-white flex items-center gap-2 group transition-colors">
                                    <Linkedin size={18} className="group-hover:text-accent transition-colors" /> LinkedIn
                                </a>
                                <a href="https://github.com/djanecoc" target="_blank" aria-label="GitHub" className="text-white/70 hover:text-white flex items-center gap-2 group transition-colors">
                                    <Github size={18} className="group-hover:text-accent transition-colors" /> GitHub
                                </a>
                                <a href="#" aria-label="Instagram" className="text-white/70 hover:text-white flex items-center gap-2 group transition-colors">
                                    <Instagram size={18} className="group-hover:text-accent transition-colors" /> Instagram
                                </a>
                                <a href="#" aria-label="Facebook" className="text-white/70 hover:text-white flex items-center gap-2 group transition-colors">
                                    <Facebook size={18} className="group-hover:text-accent transition-colors" /> Facebook
                                </a>
                                <a href="#" aria-label="TikTok" className="text-white/70 hover:text-white flex items-center gap-2 group transition-colors">
                                    <Video size={18} className="group-hover:text-accent transition-colors" /> TikTok
                                </a>
                            </div>
                        </div>

                        {/* Sitemap & Status Column */}
                        <div className="flex flex-col gap-8">
                            {/* Sitemap */}
                            <div className="flex flex-col gap-6">
                                <span className="text-accent/80 uppercase tracking-widest text-xs font-bold">Menu</span>
                                <div className="flex flex-col gap-3">
                                    <a href="#hero" className="text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300">{t.nav.home}</a>
                                    <a href="#about" className="text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300">{t.nav.about}</a>
                                    <a href="#projects" className="text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300">{t.nav.projects}</a>
                                    <a href="#contact" className="text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300">{t.nav.contact}</a>
                                </div>
                            </div>

                            {/* Status */}
                            <div className="flex flex-col gap-4">
                                <span className="text-accent/80 uppercase tracking-widest text-xs font-bold">Status</span>
                                <div className="flex items-center gap-2 text-white/90 bg-white/5 rounded-full px-3 py-1.5 w-fit border border-white/10">
                                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                    <span className="text-xs font-medium">Available</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar: Copyright + Location + Big Text */}
                <div className="flex flex-col md:flex-row justify-between items-end pt-8">
                    <div className="flex flex-col gap-4">
                        {/* Moved Location/Time Here for Cleanliness */}
                        <div className="flex flex-wrap items-center gap-6 text-white/70 text-sm">
                            <div className="flex items-center gap-2">
                                <MapPin size={14} className="text-accent" />
                                <span>{t.footer.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock size={14} className="text-accent" />
                                <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-1">
                            <p className="text-white/60 text-sm">© {currentYear} Kacou Victoire. {t.footer.copyright}</p>
                            <p className="text-white/40 text-xs">{t.footer.designed}</p>
                        </div>
                    </div>

                    <h3 className="font-serif text-[12vw] md:text-[8vw] leading-[0.8] font-bold text-white/10 select-none pointer-events-none mt-8 md:mt-0">
                        PORTFOLIO
                    </h3>
                </div>

            </div>

            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] pointer-events-none -z-10 opacity-30" />
        </footer>
    );
}
