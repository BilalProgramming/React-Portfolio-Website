import React, { Suspense } from "react"

import Hero from "../Components/Hero"

const AboutSection = React.lazy(() => import("../Components/About"))
const SkillsSection = React.lazy(() => import("../Components/Skills"))
const ProjectsSection = React.lazy(() => import("../Components/Projects"))
const ServiceSection = React.lazy(() => import("../Components/Services"))
const ContactSection = React.lazy(() => import("../Components/Contact"))


const Home = () => {
    return (
        <div className="overflow-x-hidden transition-colors duration-1000">

            <Hero />
            <Suspense fallback={<div className="text-2xl font-bold p-4 m-4 text-center">Loading section...</div>}>
                <AboutSection />
                <SkillsSection />
                <ProjectsSection />
                <ServiceSection />
                <ContactSection />
            </Suspense>





        </div>
    )
}
export default Home