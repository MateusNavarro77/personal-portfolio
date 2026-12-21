import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import OpenSource from "@/components/OpenSource";
import Projects from "@/components/Projects";
import AboutMe from "@/components/AboutMe";
import Contact from "@/components/Contact";
import ScrollSpine from "@/components/motion/ScrollSpine";

export default function Home() {
    return (
        <main className="relative w-full overflow-x-clip bg-[var(--bg)] text-[var(--ink)]">
            <ScrollSpine />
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
