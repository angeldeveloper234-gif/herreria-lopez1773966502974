export interface GalleryItem {
    title: string;
    category: string;
    image: string;
}

export interface ProductItem {
    id: string;
    name: string;
    price: string;
    desc: string;
    image: string;
}

export interface ServiceItem {
    id: string;
    icon: string;
    title: string;
    problem: string;
    agitation: string;
    solve: string;
    price: string;
}

export interface TestimonialItem {
    name: string;
    role: string;
    text: string;
    tags: string[];
}

export interface Config {
    branding: {
        name: string;
        slogan: string;
        logo: string;
        trade: string;
    };
    supabase: {
        url: string;
        anonKey: string;
    };
    analytics: {
        webhookUrl: string;
    };
    bookingUrl: string;
    paymentLink: string;
    googleMapsReviewUrl: string;
    dynamicContent: {
        city: string;
        localAnchor: string;
        heroImage: string;
        stats: {
            projectsDone: number;
            experienceYears: number;
            happyClients: number;
        };
        specialization: {
            title: string;
            pain: string;
            ego: string;
            hook: string;
        };
        roadmap: Array<{
            step: string;
            title: string;
            desc: string;
        }>;
        pricing: {
            basic: string;
            comprehensive: string;
            retainer: string;
        };
    };
    services: ServiceItem[];
    testimonials: TestimonialItem[];
    demoUser: {
        name: string;
        email: string;
        whatsapp: string;
    };
    features: {
        showGallery: boolean;
        showProducts: boolean;
        showTestimonials: boolean;
        showFAQ: boolean;
        showStats: boolean;
    };
    gallery: GalleryItem[];
    products: ProductItem[];
}

export const config: Config = {
    branding: {
        name: "Herrería López",
        slogan: "Seguridad y Estilo para tu Hogar",
        logo: "HL",
        trade: "Herrería y Metalúrgica Artesanal",
    },

    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL || "",
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || "",
    },
    analytics: {
        webhookUrl: import.meta.env.VITE_SPEED_WEBHOOK || "",
    },

    bookingUrl: "#contact",
    paymentLink: "https://buy.stripe.com/",
    googleMapsReviewUrl: "https://www.google.com/maps",

    dynamicContent: {
        city: "Ensenada",
        localAnchor: "Jose Maria Morelos y Pavon",
        heroImage: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2000&auto=format&fit=crop",
        stats: {
            projectsDone: 150,
            experienceYears: 10,
            happyClients: 120
        },
        specialization: {
            title: "PARA TU HOGAR",
            pain: "Inseguridad y Desgaste",
            ego: "Maestros del Metal",
            hook: "SEGURIDAD Y ESTILO"
        },
        roadmap: [
            {
                step: "01",
                title: "Diagnóstico",
                desc: "Visitamos tu domicilio en Ensenada para evaluar medidas y necesidades de seguridad."
            },
            {
                step: "02",
                title: "Estrategia",
                desc: "Diseñamos tu reja o protección con materiales de alta resistencia y estética moderna."
            },
            {
                step: "03",
                title: "Resolución",
                desc: "Instalación limpia y rápida en menos de una semana. Garantía por escrito."
            }
        ],
        pricing: {
            basic: "Desde $1,500 MXN",
            comprehensive: "Cotización Personalizada",
            retainer: "Mantenimiento Anual"
        }
    },

    services: [
        {
            id: "01",
            icon: "🚪",
            title: "Puertas de Reja",
            problem: "¿Te sientes inseguro en tu propia casa?",
            agitation: "Las puertas estándar no detienen a nadie. Necesitas una barrera física real que además permita ventilación.",
            solve: "Puertas de reja con mosquitero integrado. Seguridad sin perder frescura.",
            price: "pricing.basic"
        },
        {
            id: "02",
            icon: "🪟",
            title: "Protecciones Ventanas",
            problem: "¿Ventanas expuestas a la calle?",
            agitation: "Son el punto más débil de tu fachada. Un cristal se rompe en segundos.",
            solve: "Diseños robustos y estéticos que protegen sin convertir tu casa en una cárcel.",
            price: "pricing.comprehensive"
        },
        {
            id: "03",
            icon: "🏗️",
            title: "Estructuras y Soldadura",
            problem: "¿Estructuras oxidadas o rotas?",
            agitation: "El óxido avanza rápido en la costa de Ensenada. Una estructura débil es un peligro latente.",
            solve: "Reparaciones y fabricaciones a medida con soldadura de precisión y pintura anticorrosiva.",
            price: "pricing.comprehensive"
        }
    ],

    testimonials: [
        {
            name: "Susan Magaña",
            role: "Cliente Residencial",
            text: "Mande a hacer una puerta de reja con mosquitero... en menos de una semana la tuvieron lista e instalada. David siempre fue muy amable y paciente.",
            tags: ["Rapidez", "Amabilidad"]
        },
        {
            name: "Angelica Maria Gonzales",
            role: "Cliente Local",
            text: "Excelente trabajo y listo a tiempo, muy detallado. Me gustó mucho el acabado de la pintura.",
            tags: ["Calidad", "Puntualidad"]
        }
    ],

    demoUser: {
        name: "David López",
        email: "contacto@herrerialopez.com",
        whatsapp: "+526461029083"
    },

    features: {
        showGallery: true,
        showProducts: false,
        showTestimonials: true,
        showFAQ: true,
        showStats: true
    },

    gallery: [
        {
            title: "Reja Moderna",
            category: "Seguridad",
            image: "https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?q=80&w=800&auto=format&fit=crop"
        },
        {
            title: "Portón Automático",
            category: "Acceso",
            image: "https://images.unsplash.com/photo-1590060242203-ac98305c4224?q=80&w=800&auto=format&fit=crop"
        },
        {
            title: "Protección Ventana",
            category: "Herrería",
            image: "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?q=80&w=800&auto=format&fit=crop"
        },
        {
            title: "Estructura Techo",
            category: "Industrial",
            image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=800&auto=format&fit=crop"
        }
    ],

    products: []
};