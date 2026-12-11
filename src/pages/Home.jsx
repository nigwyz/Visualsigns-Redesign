import Hero from "../components/sections/Hero.jsx";
import Courses from "../components/sections/Courses.jsx";
import FAQ from "../components/sections/FAQ.jsx";
import Blog from "../components/sections/Blog.jsx";
import CTA from "../components/sections/CTA.jsx";
import RegisterInterest from "../components/sections/RegisterInterest.jsx";

export default function Home() {
  return (
    <main>
      <section id="home">
        {" "}
        <Hero />{" "}
      </section>
      <section id="courses">
        {" "}
        <Courses />{" "}
      </section>
      <section id="register">
        {" "}
        <RegisterInterest />{" "}
      </section>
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
