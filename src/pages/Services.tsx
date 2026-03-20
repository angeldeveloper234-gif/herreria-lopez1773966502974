import { motion } from "framer-motion";
import { config } from "@/config";
import { Products, Roadmap, CTA } from "@/components/sections";
import { SEO } from "@/components/ui/SEO";

export function Services() {
    const { services, branding, dynamicContent } = config;

    return (
        <main className="pt-24 min-h-screen bg-[#0F1115]">
            <SEO 
                title="Servicios y Especialidades" 
                description={`Explora nuestros servicios de ${branding.trade} en ${dynamicContent.city}. Calidad artesanal garantizada.`}
                keywords={`${branding.name}, servicios, herrería, carpintería, arreglos`}
            />

            {/* Services Header */}
            <section className="py-20 px-6">
                <div className="container mx-auto">
                    <div className="text-center max-w-4xl mx-auto">
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-primary text-xs tracking-[0.3em] uppercase block mb-6 font-display"
                        >
                            Lo que hacemos por tí
                        </motion.span>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-5xl md:text-8xl font-display font-medium text-white mb-8 tracking-tighter"
                        >
                            SERVICIOS CON <span className="text-primary italic underline-offset-8 decoration-primary/30">MAESTRÍA</span>
                        </motion.h1>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-24">
                        {services.map((service, idx) => (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group p-8 rounded-2xl border border-white/5 bg-zinc-900/50 hover:bg-zinc-900 transition-all duration-500 hover:border-primary/20"
                            >
                                <div className="text-4xl mb-6 grayscale group-hover:grayscale-0 transition-all">
                                    {service.icon}
                                </div>
                                <h3 className="text-2xl font-display text-white mb-4 group-hover:text-primary transition-colors uppercase">
                                    {service.title}
                                </h3>
                                <p className="text-zinc-400 font-sans leading-relaxed mb-6">
                                    {service.problem} <br />
                                    <span className="text-zinc-500 italic mt-2 block opacity-0 group-hover:opacity-100 transition-opacity">
                                        {service.solve}
                                    </span>
                                </p>
                                <div className="pt-6 border-t border-white/5 flex justify-between items-center group-hover:border-primary/10">
                                    <span className="text-xs uppercase tracking-widest text-zinc-600 font-sans">Precio estimado</span>
                                    <span className="text-primary font-display">Ver Precio</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Products />
            <Roadmap />
            <CTA />
        </main>
    );
}
