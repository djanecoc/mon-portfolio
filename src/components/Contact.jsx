import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Phone } from 'lucide-react';
import { useLanguage } from "../context/LanguageContext";

export default function Contact() {
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.id]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Construct mailto link
        const subject = `Message de ${formData.name} - Portfolio`;
        const body = `Nom: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;

        window.location.href = `mailto:promessekacou733@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;

        // Optional: Reset form or show feedback
        // setFormData({ name: "", email: "", message: "" });
    };

    return (
        <section id="contact" className="section-padding bg-base pb-32">
            <div className="max-w-4xl mx-auto">

                {/* Header: Centered & Balanced */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="eyebrow text-accent font-bold tracking-widest mb-4 inline-block">
                        {t.contact.eyebrow}
                    </span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-ink mb-6">
                        {t.contact.title}
                    </h2>
                    <p className="text-lg md:text-xl text-ink/80 font-light max-w-2xl mx-auto leading-relaxed">
                        {t.contact.desc}
                    </p>
                </motion.div>

                {/* Form: Centered Container */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="bg-white p-8 md:p-12 rounded-[2rem] shadow-[0_0_50px_-10px_rgba(228,87,46,0.3)] border-2 border-accent relative"
                >
                    {/* Color Glow behind card */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-accent/5 blur-3xl -z-10 rounded-full opacity-60 pointer-events-none" />

                    <form className="space-y-8" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-bold uppercase tracking-widest text-accent/80 ml-1">
                                    {t.contact.form.name}
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full bg-base/50 rounded-xl border border-accent/10 px-6 py-4 text-ink outline-none focus:border-accent focus:bg-white transition-all ring-4 ring-transparent focus:ring-accent/5"
                                    placeholder="Votre nom"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-bold uppercase tracking-widest text-accent/80 ml-1">
                                    {t.contact.form.email}
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-base/50 rounded-xl border border-accent/10 px-6 py-4 text-ink outline-none focus:border-accent focus:bg-white transition-all ring-4 ring-transparent focus:ring-accent/5"
                                    placeholder="votre@email.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="message" className="text-sm font-bold uppercase tracking-widest text-accent/80 ml-1">
                                {t.contact.form.message}
                            </label>
                            <textarea
                                id="message"
                                rows={5}
                                value={formData.message}
                                onChange={handleChange}
                                className="w-full bg-base/50 rounded-xl border border-accent/10 px-6 py-4 text-ink outline-none focus:border-accent focus:bg-white transition-all resize-none ring-4 ring-transparent focus:ring-accent/5"
                                placeholder="Dites-moi tout sur votre projet..."
                                required
                            ></textarea>
                        </div>

                        {/* Button First - Full Width */}
                        <div className="pt-4">
                            <button
                                type="submit"
                                className="w-full bg-accent text-white px-10 py-5 rounded-xl font-bold hover:bg-ink transition-all duration-300 shadow-lg hover:shadow-xl shadow-accent/20 flex items-center justify-center gap-3 group text-lg"
                            >
                                <span>{t.contact.form.submit}</span>
                                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </div>

                        {/* Direct Contact Links - Centered Row Below */}
                        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 pt-8 border-t border-ink/5 mt-8">
                            <a href="mailto:promessekacou733@gmail.com" className="flex items-center gap-3 hover:text-accent transition-colors group whitespace-nowrap">
                                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                                    <Mail size={18} />
                                </div>
                                <span className="font-bold text-ink/80 group-hover:text-accent transition-colors">promessekacou733@gmail.com</span>
                            </a>

                            <span className="hidden md:inline w-1.5 h-1.5 rounded-full bg-ink/10"></span>

                            <a href="tel:+2250565255227" className="flex items-center gap-3 hover:text-accent transition-colors group whitespace-nowrap">
                                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                                    <Phone size={18} />
                                </div>
                                <span className="font-bold text-ink/80 group-hover:text-accent transition-colors my-phone-number">+225 05 65 25 52 27</span>
                            </a>
                        </div>

                    </form>
                </motion.div>

            </div>
        </section>
    );
}
