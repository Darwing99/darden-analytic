import { globalStyles } from "../shared/styles";
import { componentStyles } from "../shared/componentStyles";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { Stats } from "./sections/Stats";
import { Services } from "./sections/Services";
import { Portfolio } from "./sections/Portfolio";
import { Testimonials } from "./sections/Testimonials";
import { About } from "./sections/About";
import { Blog } from "./sections/Blog";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";

export default function DardenAnalitycs() {
  const allStyles = globalStyles + componentStyles;

  return (
    <div className="da-root">
      <style>{allStyles}</style>
      <Header />
      <Hero />
      <Stats />
      <Services />
      <Portfolio />
      <Testimonials />
      <About />
      <Blog />
      <Contact />
      <Footer />
    </div>
  );
}
