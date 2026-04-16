import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Collection() {
  const artifacts = [
    { 
      id: "01", 
      name: "the core hoodie", 
      price: "185", 
      desc: "nothing extra. nothing missing. oversized in the right places.", 
      img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=95&w=1600",
      cta: "claim yours"
    },
    { 
      id: "02", 
      name: "the structured hoodie", 
      price: "195", 
      desc: "480gsm heavyweight architecture. designed to be noticed without trying.", 
      img: "/assets/heart_1.png",
      cta: "claim yours"
    },
    { 
      id: "03", 
      name: "the off-duty hoodie", 
      price: "175", 
      desc: "signature heart artifact. effortless but never accidental.", 
      img: "/assets/heart_3.png",
      cta: "claim yours"
    },
    { 
      id: "04", 
      name: "the core sweatpant", 
      price: "165", 
      desc: "comfort, redefined. clean lines. controlled fit.", 
      img: "/assets/heart_7.png",
      cta: "step into it"
    },
    { 
      id: "05", 
      name: "the relaxed sweatpant", 
      price: "165", 
      desc: "made to move with you without losing form. built for everyday.", 
      img: "/assets/heart_6.png",
      cta: "step into it"
    },
    { 
      id: "06", 
      name: "the monolith artifact", 
      price: "185", 
      desc: "premium weight. clean structure. no compromise.", 
      img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=95&w=1600",
      cta: "claim yours"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-black font-sans selection:bg-black selection:text-[#FAF9F6] lowercase overflow-x-hidden">
      <Navbar />
      
      <section className="section-padding pt-60">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row justify-between items-end mb-40 border-b border-black/10 pb-16">
            <h2 className="text-editorial-md leading-none italic">featured collection.</h2>
            <p className="text-[11px] font-bold tracking-[0.6em] text-[#8E8E8E] uppercase">not your basic pieces.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-20 gap-y-48">
            {artifacts.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 1, 
                  delay: (index % 3) * 0.1, 
                  ease: [0.16, 1, 0.3, 1] 
                }}
                className="group"
              >
                <div className="aspect-[3/4] overflow-hidden mb-12 bg-black/5 relative">
                  <img 
                    src={item.img} 
                    alt={item.name}
                    className={`img-editorial h-full w-full ${item.img.startsWith('/assets') ? 'grayscale-0' : 'grayscale'}`}
                  />
                </div>
                <div className="space-y-6">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-xl font-bold tracking-tighter">{item.name}</h3>
                    <span className="text-lg font-bold">{item.price}</span>
                  </div>
                  <p className="text-[11px] font-bold tracking-[0.3em] text-[#8E8E8E] uppercase leading-relaxed max-w-sm">
                    {item.desc}
                  </p>
                  <button className="link-editorial text-black font-bold uppercase tracking-[0.4em] pt-4">
                    {item.cta}
                  </button>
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
