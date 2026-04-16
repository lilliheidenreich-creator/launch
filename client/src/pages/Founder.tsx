import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Founder() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-black font-sans selection:bg-black selection:text-[#FAF9F6] lowercase overflow-x-hidden">
      <Navbar />
      
      <section className="section-padding pt-60 bg-white">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-40 items-start">
            <div className="relative order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2.5 }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=95&w=1800" 
                  alt="Lilian Heidenreich" 
                  className="w-full aspect-[4/5] object-cover grayscale brightness-90 contrast-110"
                />
                <div className="absolute -bottom-24 -right-24 w-3/4 hidden xl:block border-[50px] border-[#FAF9F6]">
                  <img 
                    src="/assets/heart_logo.jpg" 
                    alt="Legacy Mark" 
                    className="w-full grayscale saturate-0 contrast-125"
                  />
                </div>
              </motion.div>
            </div>
            
            <div className="order-1 lg:order-2 space-y-20">
              <span className="text-[10px] font-bold tracking-[0.8em] text-[#8E8E8E] mb-8 block uppercase">the architect</span>
              <h2 className="text-editorial-md leading-[0.85]">
                lilian <br />
                <span className="italic">heidenreich.</span>
              </h2>
              
              <div className="space-y-12 text-2xl text-[#8E8E8E] leading-relaxed font-medium font-display">
                <p>
                  i am lilian heidenreich. i am 26 years old, and not your basic b. is my singular vision. i am currently navigating the accelerated master&apos;s track in marketing at ebs universität, graduating in just a few months.
                </p>
                <p>
                  i am doing this all by myself. every design, every decision, and every movement is my own. i have no help from anyone else. this is a project born from my own dedication and my own heart.
                </p>
                <p className="text-black italic">
                  it is not just about clothing. it is about creating something that carries meaning.
                </p>
                <p>
                  after finishing my bachelor&apos;s with excellence, i fell in love with marketing. i saw how it could be used to create something bold and meaningful. i decided to turn my academic discipline into a raw, emotional tribute.
                </p>
                <p>
                  everything i do is for my mother, britta. she passed away suddenly due to cancer, and i want to make her proud, wherever she is now. i am building this legacy with a passion and dedication that is only possible when you run by heart.
                </p>
                <div className="pt-16">
                  <span className="font-display italic text-black text-7xl opacity-100">— lilian.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
