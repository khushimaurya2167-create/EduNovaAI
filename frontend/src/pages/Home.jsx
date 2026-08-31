import Layout from "../components/Layout/Layout";
import Hero from "../components/Hero/Hero";
import Statistics from "../components/Statistics/Statistics";
import Features from "../components/Features/Features";
import Modules from "../components/Modules/Modules";
import HowItWorks from "../components/HowItWorks/HowItWorks";
import AIChatPreview from "../components/AIChatPreview/AIChatPreview";

import Testimonials from "../components/Testimonials/Testimonials";

function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <Hero />

      {/* Platform Statistics */}
      <Statistics />

      {/* Main EduNova AI Features */}
      <Features />

      {/* AI Learning Modules */}
      <Modules />

      {/* How EduNova AI Works */}
      <HowItWorks />

      {/* AI Assistant Preview */}
      <AIChatPreview />

      

      {/* Student Reviews */}
      <Testimonials />
    
    </Layout>
  );
}

export default Home;