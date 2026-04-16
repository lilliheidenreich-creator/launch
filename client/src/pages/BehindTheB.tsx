import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PlayCircle } from "lucide-react";

export default function BehindTheB() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-black font-sans selection:bg-black selection:text-[#FAF9F6] lowercase overflow-x-hidden">
      <Navbar />
      
      <section className="section-padding pt-60 bg-white">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-40 items-start mb-60">
            <div className="space-y-24">
              <span className="text-[10px] font-bold tracking-[0.8em] text-[#8E8E8E] mb-12 block uppercase">the evolution</span>
              <h2 className="text-editorial-md leading-tight">
                behind <br />
                <span className="italic">the b.</span>
              </h2>
              <div className="space-y-16 text-3xl text-[#8E8E8E] leading-tight font-display italic">
                <div className="space-y-8">
                  <p>it started with nothing. no roadmap. no guarantees.</p>
                  <p className="text-black not-italic font-bold tracking-tighter">just an idea that refused to stay small.</p>
                </div>
                
                <div className="space-y-8 border-t border-black/5 pt-12">
                  <p>behind the b. is not a story. it is a process.</p>
                  <p className="text-2xl leading-relaxed text-black not-italic font-medium">
                    from concept to creation. from loss to purpose. from vision to reality.
                  </p>
                  <p className="text-2xl leading-relaxed">
                    quietly building something that lasts.
                  </p>
                </div>

                <div className="space-y-8 border-t border-black/5 pt-12">
                  <p className="text-2xl leading-relaxed">
                    the letter <span className="text-black font-bold">b</span> stands for <span className="text-black font-bold">britta</span>. my mother. she was strong, bold, and unique. her legacy is woven into every artifact.
                  </p>
                  <p className="text-2xl leading-relaxed">
                    her diagnosis came without warning. within six weeks, she passed away. this brand is my response. a way to honor her through intention.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="aspect-[3/4] bg-black/5 overflow-hidden"
              >
                <img src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800" className="img-editorial h-full w-full grayscale" alt="Process 01" />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="aspect-[3/4] bg-black/5 overflow-hidden mt-20"
              >
                <img src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800" className="img-editorial h-full w-full grayscale" alt="Process 02" />
              </motion.div>
            </div>
          </div>

          <div className="flex justify-between items-end mb-32">
            <h2 className="text-editorial-md leading-none italic">campaigns.</h2>
            <p className="text-[11px] font-bold tracking-[0.6em] text-[#8E8E8E] uppercase">the movement</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "soft launch", video: "/assets/soft_launch.mp4" },
              { title: "statement 0412", video: "/assets/0412.mp4" },
              { title: "manifesto 9.04", video: "/assets/9.04.mp4" }
            ].map((camp, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="group relative aspect-[9/16] overflow-hidden bg-black"
              >
                <video autoPlay muted loop playsInline className="w-full h-full object-cover grayscale brightness-75 group-hover:scale-110 transition-all duration-1000">
                  <source src={camp.video} type="video/mp4" />
                </video>
                <div className="absolute inset-x-8 bottom-8 flex justify-between items-end text-white">
                  <h3 className="text-xl font-bold tracking-tighter">{camp.title}</h3>
                  <PlayCircle size={32} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
