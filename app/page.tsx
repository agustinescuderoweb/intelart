
import Header from "../app/components/Header/Header";
import Hero from "../app/components/Hero/Hero";
import Capabilities from "../app/components/Capabilities/Capabilities";
import Products from "../app/components/Products/Products";
import Solutions from "../app/components/Solutions/Solutions";
import About from "../app/components/About/About";
import Contact from "../app/components/Contact/Contact";
import Footer from "../app/components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Capabilities />
        <Products />
        <Solutions />
        <About />
        <Contact />
      </main>
       <Footer />
    </>
  );
}
