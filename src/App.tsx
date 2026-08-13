import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./components/common/header";
import Footer from "./components/common/Footer";
import Hero from "./components/home/Hero";
import Projects from "./components/features/Projects";
import CTA from "./components/features/CTA";
import Skills from "./components/features/Skills";
import About from "./components/about/About";
 import Contact from "./components/contact/Contact";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#fffdfb] text-[#000000] font-sans">
        <Header />

        <Routes>
           <Route
            path="/"
            element={
              <>
                <Hero />
                <CTA />
              </>
            }
          />

          
          <Route path="/about" element={<About />} /> 
          <Route path="/projects" element={<Projects />} /> 
          <Route path="/skills" element={<Skills />} />
          <Route path="/contact" element={<Contact />} />
        
   
         
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}