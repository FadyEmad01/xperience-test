import DemoLayout from "@/components/DemoLayout";
import AboutUs from "@/components/landing/About-us";
import CTA from "@/components/landing/CTA";
import Cta2 from "@/components/landing/CTA/index2";
import Cta3 from "@/components/landing/CTA/index3";
import FAQs from "@/components/landing/FAQ";
import HeroSection from "@/components/landing/Hero.tsx";
import Partners from "@/components/landing/Partners";
import TestimonialsSection from "@/components/landing/Testimonials";

export default function Home() {
    return <>
        {/* <DemoLayout /> */}
        <HeroSection />
        <Partners />
        <AboutUs />
        <TestimonialsSection />
        {/* <CTA/> */}
        {/* <Cta2/> */}
        <Cta3 />
        <FAQs />
    </>;
}