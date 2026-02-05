import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const translations = {
    fr: {
        nav: {
            home: "Accueil",
            about: "À propos",
            projects: "Projets",
            contact: "Contact",
            cta: "Me contacter"
        },
        about: {
            eyebrow: "Qui suis-je ?",
            title: "Passionné par le design et le code.",
            description: "J'ai des bases solides en UI/UX sur Figma. Je conçois des interfaces numériques qui allient esthétique et fonctionnalité.",
            skills_title: "Mes compétences",
            skills: ["HTML & CSS", "JavaScript", "React.js", "Node.js", "Tailwind CSS", "Figma"],
            download_cv: "Télécharger mon CV"
        },
        hero: {
            eyebrow: "Développeur web, mobile & Designer",
            title_parts: [
                { text: "Kacou ", highlight: false },
                { text: "Victoire", highlight: true },
                { text: ".", highlight: true }
            ],
            description_parts: [
                { text: "Je conçois des ", highlight: false },
                { text: "expériences digitales ", highlight: true },
                { text: "élégantes, rapides et prêtes à convertir pour des marques ambitieuses.", highlight: false }
            ],
            cta_projects: "Voir les projets",
            cta_cv: "Télécharger CV",
            code_comment: "// Création d'excellence numérique",
            code_role: "'Développeur web, mobile & Designer'",
            code_return: "\"Impact Digital\"",
            cta_call: "Planifier un appel",
            available: "Disponible pour projets",
            approach_title: "Clarté, impact, performance.",
            approach_desc: "Une méthode simple : stratégie, design, développement. Le résultat : un site rapide, lisible, et prêt à vendre.",
            stats: {
                projects: "Projets livrés",
                clients: "Clients accompagnés",
                exp: "Années d'expérience",
                avail: "Disponibilité"
            }
        },
        projects: {
            eyebrow: "Projets récents",
            description_parts: [
                { text: "Une sélection de sites et d'interfaces où la ", highlight: false },
                { text: "performance technique", highlight: true },
                { text: " rencontre un ", highlight: false },
                { text: "design soigné", highlight: true },
                { text: ".", highlight: false }
            ],
            view_case: "Voir tous les projets",
            btn_code: "Code",
            btn_demo: "Demo",
            items: [
                {
                    id: 1,
                    title: "TFExpress",
                    category: "E-Commerce / Fullstack",
                    image: "url('/projects/tfexpress.png') center/cover no-repeat",
                    size: "large",
                    year: "2026",
                    tags: ["React.js", "Express", "Tailwind CSS", "Supabase"],
                    repo_link: "https://github.com/Njgctxf/tfexepress",
                    demo_link: "https://tfexpresss.com",
                    details: "Une plateforme e-commerce complète conçue pour la performance et la conversion. Intègre un panier dynamique, une gestion de produits en temps réel via Supabase, et une interface utilisateur fluide optimisée pour le mobile. L'architecture permet une montée en charge facile et une expérience utilisateur sans friction."
                },
                {
                    id: 2,
                    title: "Finance App Dashboard",
                    category: "UI Design / React",
                    image: "linear-gradient(135deg, #1f7a8c 0%, #111014 100%)",
                    size: "small",
                    year: "2023",
                    tags: ["React", "Recharts", "Tailwind"],
                    repo_link: "#",
                    demo_link: "#",
                    isComingSoon: true,
                    details: "Tableau de bord financier intuitif permettant aux utilisateurs de suivre leurs dépenses, investissements et épargne en un coup d'œil. Utilisation de graphiques interactifs avec Recharts et d'un design système cohérent pour une lisibilité maximale des données complexes."
                },
                {
                    id: 3,
                    title: "Portfolio Photographe",
                    category: "Development",
                    image: "linear-gradient(135deg, #f2c14e 0%, #e4572e 100%)",
                    size: "small",
                    year: "2024",
                    tags: ["Vue.js", "WebGL", "Strapi"],
                    repo_link: "#",
                    demo_link: "#",
                    isComingSoon: true,
                    details: "Site vitrine immersif pour un photographe professionnel, mettant l'accent sur la typographie et les grandes images. Utilisation de WebGL pour des transitions fluides et uniques entre les galeries, offrant une expérience de navigation d'art 'galerie' directement dans le navigateur."
                },
                {
                    id: 4,
                    title: "Corporate Identity",
                    category: "Branding",
                    image: "linear-gradient(135deg, #111014 0%, #5e5a54 100%)",
                    size: "medium",
                    year: "2023",
                    tags: ["Illustrator", "Figma", "Print"],
                    repo_link: "#",
                    demo_link: "#",
                    isComingSoon: true,
                    details: "Refonte complète de l'identité visuelle d'une start-up tech. Du logo aux supports marketing en passant par la charte graphique digitale. L'objectif était de créer une marque forte, moderne et mémorable qui se distingue dans un marché saturé."
                }
            ]
        },
        contact: {
            eyebrow: "Contact",
            title: "Travaillons ensemble",
            desc: "Vous avez un projet en tête ou besoin d'une direction artistique claire ? Parlons-en et construisons une marque remarquable.",
            direct_contact: "Contact direct",
            availability: "Disponibilité limitée, réponses sous 48h.",
            cta: "Démarrer",
            form: {
                name: "Nom",
                email: "Email",
                message: "Message",
                submit: "Envoyer le message"
            }
        },
        footer: {
            role: "Développeur & Créatif Digital",
            copyright: "Tous droits réservés.",
            location: "Abidjan, Côte d'Ivoire",
            catchphrase: "Créons l'exceptionnel ensemble.",
            designed: "Conçu & Codé avec passion."
        }
    },
    en: {
        nav: {
            home: "Home",
            about: "About",
            projects: "Projects",
            contact: "Contact",
            cta: "Let's Talk"
        },
        about: {
            eyebrow: "Who am I?",
            title: "Passionate about design and code.",
            description: "I have strong UI/UX basics in Figma. I craft digital interfaces that blend aesthetics and functionality.",
            skills_title: "My Skills",
            skills: ["HTML & CSS", "JavaScript", "React & Vue", "Node.js", "Tailwind CSS", "Figma"],
            stats: {
                title: "Experience",
                value: "3 Years"
            },
            download_cv: "Download CV"
        },
        hero: {
            eyebrow: "Fullstack Developer & Designer",
            title_parts: [
                { text: "Kacou ", highlight: false },
                { text: "Victoire", highlight: true },
                { text: ".", highlight: true }
            ],
            description_parts: [
                { text: "I craft ", highlight: false },
                { text: "digital experiences ", highlight: true },
                { text: "that are elegant, fast, and conversion-ready for ambitious brands.", highlight: false }
            ],
            cta_projects: "View Projects",
            cta_cv: "Download CV",
            code_comment: "// Creating digital excellence",
            code_role: "'Fullstack Developer'",
            code_return: "\"Digital Impact\"",
            cta_call: "Schedule a Call",
            available: "Available for projects",
            approach_title: "Clarity, impact, performance.",
            approach_desc: "A simple method: strategy, design, development. The result: a fast, readable, and sales-ready site.",
            stats: {
                projects: "Projects Delivered",
                clients: "Happy Clients",
                exp: "Years Experience",
                avail: "Availability"
            }
        },
        projects: {
            eyebrow: "Recent Projects",
            description_parts: [
                { text: "A selection of websites and interfaces where ", highlight: false },
                { text: "technical performance", highlight: true },
                { text: " meets ", highlight: false },
                { text: "polished design", highlight: true },
                { text: ".", highlight: false }
            ],
            view_case: "View all projects",
            btn_code: "Code",
            btn_demo: "Demo",
            items: [
                {
                    id: 1,
                    title: "TFExpress",
                    category: "E-Commerce / Fullstack",
                    image: "url('/projects/tfexpress.png') center/cover no-repeat",
                    size: "large",
                    year: "2024",
                    tags: ["React.js", "Express", "Supabase"],
                    repo_link: "https://github.com/username/tfexpress",
                    demo_link: "https://tfexpress.com",
                    details: "A complete e-commerce platform designed for performance and conversion. Features a dynamic cart, real-time product management via Supabase, and a fluid UI optimized for mobile. The architecture allows for easy scaling and a frictionless user experience."
                },
                {
                    id: 2,
                    title: "Finance App Dashboard",
                    category: "UI Design / React",
                    image: "linear-gradient(135deg, #1f7a8c 0%, #111014 100%)",
                    size: "small",
                    year: "2023",
                    tags: ["React", "Recharts", "Tailwind"],
                    repo_link: "#",
                    demo_link: "#",
                    isComingSoon: true,
                    details: "Intuitive financial dashboard allowing users to track their expenses, investments, and savings at a glance. Uses interactive charts with Recharts and a consistent design system for maximum readability of complex data."
                },
                {
                    id: 3,
                    title: "Photographer Portfolio",
                    category: "Development",
                    image: "linear-gradient(135deg, #f2c14e 0%, #e4572e 100%)",
                    size: "small",
                    year: "2024",
                    tags: ["Vue.js", "WebGL", "Strapi"],
                    repo_link: "#",
                    demo_link: "#",
                    isComingSoon: true,
                    details: "Immersive showcase website for a professional photographer, emphasizing typography and large images. Uses WebGL for fluid and unique transitions between galleries, offering an 'art gallery' browsing experience directly in the browser."
                },
                {
                    id: 4,
                    title: "Corporate Identity",
                    category: "Branding",
                    image: "linear-gradient(135deg, #111014 0%, #5e5a54 100%)",
                    size: "medium",
                    year: "2023",
                    tags: ["Illustrator", "Figma", "Print"],
                    repo_link: "#",
                    demo_link: "#",
                    isComingSoon: true,
                    details: "Complete visual identity redesign for a tech startup. From logo to marketing materials and digital guidelines. The goal was to create a strong, modern, and memorable brand that stands out in a saturated market."
                }
            ]
        },
        contact: {
            eyebrow: "Contact",
            title: "Let's Work Together",
            desc: "Have a project in mind or need clear art direction? Let's talk and build a remarkable brand.",
            direct_contact: "Direct Contact",
            availability: "Limited availability, replies within 48h.",
            cta: "Start Now",
            form: {
                name: "Name",
                email: "Email",
                message: "Message",
                submit: "Send Message"
            }
        },
        footer: {
            role: "Developer & Digital Creative",
            copyright: "All rights reserved.",
            location: "Abidjan, Ivory Coast",
            catchphrase: "Let's create the exceptional, together.",
            designed: "Designed & Coded with passion."
        }
    }
};

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState('fr');

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'fr' ? 'en' : 'fr');
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t: translations[language] }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    return useContext(LanguageContext);
}
