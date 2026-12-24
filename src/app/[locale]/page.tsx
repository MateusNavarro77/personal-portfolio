import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import OpenSource from "@/components/OpenSource";
import Projects from "@/components/Projects";
import AboutMe from "@/components/AboutMe";
import Contact from "@/components/Contact";

export default function Home() {
    return (
        <main className="relative w-full overflow-x-clip bg-[var(--md-sys-color-background)] text-[var(--md-sys-color-on-background)]">
            <Hero />
            <Skills />
            <Experience />
            <OpenSource />
            <Projects />
            <AboutMe />
            <Contact />
        </main>
    );
}
