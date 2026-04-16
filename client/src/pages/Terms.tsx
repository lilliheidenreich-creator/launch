import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Terms() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-black font-sans selection:bg-black selection:text-[#FAF9F6] lowercase overflow-x-hidden">
      <Navbar />
      
      <section className="section-padding pt-60">
        <div className="container-wide">
          <div className="max-w-4xl mx-auto space-y-32">
            <div>
              <span className="text-[10px] font-bold tracking-[0.8em] text-[#8E8E8E] mb-12 block uppercase">legal</span>
              <h2 className="text-editorial-md leading-none mb-20">terms.</h2>
              <div className="space-y-16 text-xl text-[#8E8E8E] leading-relaxed font-medium">
                <div className="space-y-6">
                  <h4 className="text-black font-bold tracking-tighter text-2xl">the agreement.</h4>
                  <p>by entering this space, you acknowledge the intentionality of our artifacts. all sales are final. we do not restock legacies.</p>
                </div>
                <div className="space-y-6">
                  <h4 className="text-black font-bold tracking-tighter text-2xl">the artifacts.</h4>
                  <p>every piece is a limited series. minor variations are the result of manual curation and the raw energy of production.</p>
                </div>
                <div className="space-y-6">
                  <h4 className="text-black font-bold tracking-tighter text-2xl">privacy.</h4>
                  <p>your identity is reserved for our inner circle. we do not broadcast or sell the names of our selection.</p>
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
