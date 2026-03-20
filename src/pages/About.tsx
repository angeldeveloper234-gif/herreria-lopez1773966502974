import { motion } from "framer-motion";
import { config } from "@/config";
import { Stats, Testimonials, CTA } from "@/components/sections";
import { SEO } from "@/components/ui/SEO";

export function About() {
    const { branding, dynamicContent } = config;

    return (
        <main className="pt-24 min-h-screen bg-[#0f172a]">
            <SEO 
                title="Sobre Nosotros" 
                description={`Conoce la trayectoria de ${branding.name}, expertos en ${branding.trade} en ${dynamicContent.city}.`}
                keywords={`${branding.name}, artesanos, oficio, ${branding.trade}`}
            />

            <section className="py-20 px-6 overflow-hidden">
                <div className="container mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="text-[#FF7F50] text-xs tracking-[0.3em] uppercase block mb-6 font-display">
                                Nuestra Historia
                            </span>
                            <h1 className="text-5xl md:text-7xl font-display font-medium text-white mb-8 tracking-tighter leading-none">
                                MAESTROS DEL METAL <br /><span className="text-[#FF7F50] italic">EN ENSENADA</span>
                            </h1>
                            <p className="text-xl text-zinc-400 font-sans leading-relaxed mb-8">
                                Bajo el liderazgo de David López, hemos consolidado 10 años de experiencia transformando el acero en seguridad para las familias de Ensenada. 
                                Nos distingue nuestra garantía de instalación en 7 días y una puntualidad inquebrantable.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="aspect-square rounded-2xl overflow-hidden border border-white/5 grayscale hover:grayscale-0 transition-all duration-700">
                                <img 
                                    src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1200&auto=format&fit=crop" 
                                    alt="Taller Herrería López"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Stats />
            <Testimonials />
            <CTA />
        </main>
    );
}