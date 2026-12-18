import Layout from "../components/Layout/Layout";
import Hero from "../components/Hero/Hero";
import Statistics from "../components/Statistics/Statistics";
import Features from "../components/Features/Features";
import HowItWorks from "../components/HowItWorks/HowItWorks";
import Testimonials from "../components/Testimonials/Testimonials";
import Modules from "../components/Modules/Modules";
import AIChatPreview from "../components/AIChatPreview/AIChatPreview";

function Home() {
  return (
    <Layout>
      {/* HOME / HERO */}
      <section id="home">
        <Hero />
      </section>

      {/* STATISTICS */}
      <Statistics />

      {/* FEATURES */}
      <section id="features">
        <Features />
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works">
        <HowItWorks />
      </section>

      {/* MODULES */}
      <section id="modules">
        <Modules />
      </section>

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* ABOUT / AI PREVIEW */}
      <section id="about">
        <AIChatPreview />
      </section>
    </Layout>
  );
}

export default Home;