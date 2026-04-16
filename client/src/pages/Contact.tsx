import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { toast } from "sonner";

export default function Contact() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const requestAccess = trpc.leads.requestAccess.useMutation({
    onSuccess: () => {
      setIsSuccess(true);
      setEmail("");
      toast.success("identity acknowledged.");
    },
    onError: () => {
      toast.error("interrupted.");
      setIsSubmitting(false);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    requestAccess.mutate({ email });
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-black font-sans selection:bg-black selection:text-[#FAF9F6] lowercase overflow-x-hidden">
      <Navbar />
      
      <section className="section-padding pt-60 min-h-[80vh] flex items-center">
        <div className="container-wide w-full">
          <div className="grid lg:grid-cols-2 gap-40 items-start">
            <div className="space-y-16">
              <span className="text-[10px] font-bold tracking-[0.8em] text-[#8E8E8E] mb-12 block uppercase">contact the b.</span>
              <h2 className="text-editorial-md leading-[0.85]">
                reach <br />
                <span className="italic">the circle.</span>
              </h2>
              <div className="space-y-12 text-2xl text-[#8E8E8E] leading-relaxed max-w-xl font-display">
                <p>
                  questions about the legacy, the artifacts, or the movement. we are here for the intentional.
                </p>
                <div className="space-y-4 text-black not-italic font-bold tracking-tighter text-3xl">
                  <a href="mailto:hello@notyourbasicb.info" className="hover:opacity-40 transition-opacity block">hello@notyourbasicb.info</a>
                </div>
              </div>
            </div>

            <div className="bg-white p-16 md:p-32 border border-black/5">
              <h3 className="text-3xl font-bold tracking-tighter mb-12">request entry.</h3>
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-12">
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold tracking-[0.4em] uppercase text-[#8E8E8E]">identity (email)</label>
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="identity@selection"
                      className="w-full bg-transparent border-b-2 border-black/10 py-6 focus:outline-none focus:border-black transition-all text-2xl tracking-tighter placeholder:text-black/5"
                      required
                    />
                  </div>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="button-editorial w-full"
                  >
                    {isSubmitting ? "verifying" : "request access"}
                  </button>
                </form>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-8 py-10 px-12 bg-black text-white"
                >
                  <div className="bg-white text-black p-2 rounded-full">
                    <Check size={24} />
                  </div>
                  <p className="text-sm font-bold tracking-[0.4em] uppercase">entry pending. await instructions.</p>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
