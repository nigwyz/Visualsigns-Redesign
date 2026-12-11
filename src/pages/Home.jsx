import JourneyHero from "../components/redesign/JourneyHero.jsx";
import MissionSection from "../components/redesign/MissionSection.jsx";
import AboutTeam from "../components/sections/AboutTeam.jsx";
import Courses from "../components/sections/Courses.jsx";
import FAQ from "../components/sections/FAQ.jsx";
import Blog from "../components/sections/Blog.jsx";
import CTA from "../components/sections/CTA.jsx";
import RegisterInterest from "../components/sections/RegisterInterest.jsx";

export default function Home() {
  return (
    <main>
      <JourneyHero />
      <MissionSection />
      <section id="courses">
        {" "}
        <Courses />{" "}
      </section>
      <section id="register">
        {" "}
        <RegisterInterest />{" "}
      </section>
      <AboutTeam />
      <section id="blog">
        {" "}
        <Blog />{" "}
      </section>
      <section id="faq">
        {" "}
        <FAQ />{" "}
      </section>
      <section id="cta">
        {" "}
        <CTA />{" "}
      </section>
    </main>
  );
}
