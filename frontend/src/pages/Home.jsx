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
      <Hero />
      <Statistics />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Modules />
      <AIChatPreview />
    </Layout>
  );
}

export default Home;