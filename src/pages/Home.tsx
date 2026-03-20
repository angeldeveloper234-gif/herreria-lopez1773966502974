import { Hero, Gallery, Products, Roadmap, Stats, Features, Testimonials, CTA, Contact, FAQ } from "@/components/sections";
import { CustomCursor } from "@/components/features/CustomCursor";
import { SEO } from "@/components/ui/SEO";
import { config } from "@/config";

export function Home() {
    const { branding, features } = config;

    return (
        <main className="relative selection:bg-[#E07B2A] selection:text-black">
            <SEO 
                description={`Líderes en ${branding.trade}. Trabajos garantizados de carpintería y herrería en ${config.dynamicContent.city}. ${branding.slogan}.`}
                keywords={`${branding.name}, herrería, carpintería, artesanos, oficios`}
            />
            <Hero />
            {features.showStats && <Stats />}
            <Features />
            {features.showGallery && <Gallery />}
            {features.showProducts && <Products />}
            <Roadmap />
            {features.showTestimonials && <Testimonials />}
            <CTA />
            <Contact />
            {features.showFAQ && <FAQ />}

            {/* Features */}
            <CustomCursor />
        </main>
    );
}
