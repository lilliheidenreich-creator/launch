import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-black font-sans selection:bg-black selection:text-[#FAF9F6] lowercase overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[100svh] w-full flex flex-col justify-center overflow-hidden bg-black">
        {/* Cinematic Background Video */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover grayscale contrast-[1.25] brightness-75 scale-105 pointer-events-none"
          >
            <source src="/assets/logo_typing.mp4" type="video/mp4" />
          </video>
          {/* Enhanced Gradient Overlay for Text Legibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 opacity-90" />
        </div>
        
        {/* Hero Content Area */}
        <div className="container-wide relative z-10 text-white pt-48 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-7xl"
          >
            <h1 className="text-editorial-xl mb-12 leading-[0.75] tracking-tighter">
              not for everyone. <br />
              <span className="italic font-normal">never was.</span>
            </h1>
            
            <p className="text-2xl md:text-4xl font-display mb-16 opacity-70 tracking-tighter leading-tight max-w-4xl">
              built with intention. worn with certainty.
            </p>
            
            <div className="flex flex-col md:flex-row gap-16 items-start md:items-center">
              <Link href="/collection">
                <button className="button-editorial bg-white text-black border-white hover:bg-transparent hover:text-white px-20 py-8 text-xs">
                  enter the b. club
                </button>
              </Link>
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-bold tracking-[0.8em] uppercase opacity-40">strategic artifacts</span>
                <span className="text-[11px] font-bold tracking-[0.8em] uppercase opacity-40">intentional design</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brand Manifesto Section */}
      <section className="section-padding bg-white relative">
        <div className="container-wide">
          <div className="grid md:grid-cols-12 gap-24 items-center">
            <div className="md:col-span-10 md:col-start-2 lg:col-span-8 lg:col-start-3 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.5 }}
                className="space-y-16"
              >
                <span className="text-[10px] font-bold tracking-[1em] text-[#8E8E8E] mb-12 block uppercase">the mission</span>
                <h2 className="text-editorial-md mb-24 leading-[0.85]">
                  identity is not <br />
                  <span className="italic font-normal">inherited.</span>
                </h2>
                <div className="space-y-12 text-3xl md:text-5xl font-display leading-[1.1] tracking-tighter">
                  <div className="mb-16 flex justify-center">
                    <img src="/assets/text_logo.png" className="h-32 w-auto grayscale contrast-150 brightness-0" alt="not your basic b." />
                  </div>
                  <p className="max-w-4xl mx-auto italic">not your basic b. is not here to fit in. it is built to stand on its own.</p>
                  <p className="text-[#8E8E8E] text-2xl md:text-3xl max-w-3xl mx-auto">no noise. no trends. no compromise. just clarity and intention.</p>
                  <div className="pt-20">
                    <Link href="/behind-the-b" className="link-editorial">the evolution of the b.</Link>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Heart Logo: Feature Minimal Section */}
      <section className="py-72 bg-[#FAF9F6] border-y border-black/5 overflow-hidden">
        <div className="container-wide flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl w-full"
          >
            <img 
              src="/assets/heart_logo.jpg" 
              alt="not your basic b. heart signature" 
              className="w-full h-auto grayscale saturate-0 contrast-125 opacity-100 mix-blend-multiply"
            />
          </motion.div>
          <div className="mt-40 text-center opacity-20">
            <p className="text-[11px] font-bold tracking-[1.5em] uppercase">singular trademark 001</p>
          </div>
        </div>
      </section>

      {/* Selective Access Entry */}
      <section className="section-padding bg-black text-white relative overflow-hidden">
        <div className="container-wide relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="space-y-16"
            >
              <span className="text-[10px] font-bold tracking-[1em] text-[#8E8E8E] mb-20 block uppercase">the club</span>
              <h2 className="text-editorial-md mb-16 leading-none italic">not open to everyone.</h2>
              <p className="text-3xl md:text-5xl text-[#8E8E8E] mb-32 font-display leading-tight max-w-4xl mx-auto">
                access is not a right. it is a selection. join the movement for unannounced edits.
              </p>
              <Link href="/contact">
                <button className="button-editorial bg-white text-black border-white hover:bg-transparent hover:text-white px-24 py-8">
                  claim your access
                </button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
