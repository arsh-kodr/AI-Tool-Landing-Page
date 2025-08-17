
import SectionDivider from "./components/SectionDivider";
import Features from "./sections/Features";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";
import Pricing from "./sections/Pricing";
import Testimonials from "./sections/Testimonials";
import Navbar from "./components/Navbar"

function App() {
  return (
    <div className=" bg-[#0a0a0f] text-white font-sans overflow-x-hidden">
      <Navbar />
      <Hero />
      <SectionDivider />
      <Features />
      <SectionDivider />
      <Pricing />
      <Testimonials/>
      <SectionDivider/>
      <Footer />
    </div>
  );
}

export default App;
