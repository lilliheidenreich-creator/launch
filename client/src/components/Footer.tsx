import { Link } from "wouter";
import { Instagram, Music2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-48 bg-white text-black lowercase">
      <div className="container-wide">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-40 mb-48">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="mb-16 block">
              <img src="/assets/text_logo.png" className="h-24 w-auto grayscale brightness-0 invert" alt="not your basic b." />
            </Link>
            <p className="text-2xl text-[#8E8E8E] max-w-md leading-relaxed mb-8">
              curated identity. premium artifacts. singular movement.
            </p>
            <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-[#8E8E8E] mb-20">
              founded by lilian heidenreich
            </p>
            <div className="flex gap-16">
              <a href="https://www.instagram.com/notyourbasicb.club/" target="_blank" rel="noopener noreferrer" className="hover:opacity-20 transition-opacity"><Instagram size={32} /></a>
              <a href="https://www.tiktok.com/@notyourbasicb.club/" target="_blank" rel="noopener noreferrer" className="hover:opacity-20 transition-opacity"><Music2 size={32} /></a>
            </div>
          </div>
          
          <div className="space-y-16">
            <h5 className="text-[11px] font-bold tracking-[0.6em] uppercase text-[#8E8E8E]">edit</h5>
            <ul className="space-y-10 text-[11px] font-bold tracking-[0.4em] uppercase">
              <li><Link href="/collection" className="hover:opacity-20 transition-opacity">collection</Link></li>
              <li><Link href="/founder" className="hover:opacity-20 transition-opacity">founder</Link></li>
              <li><Link href="/behind-the-b" className="hover:opacity-20 transition-opacity">behind the b.</Link></li>
            </ul>
          </div>

          <div className="space-y-16">
            <h5 className="text-[11px] font-bold tracking-[0.6em] uppercase text-[#8E8E8E]">legal</h5>
            <ul className="space-y-10 text-[11px] font-bold tracking-[0.4em] uppercase text-[#8E8E8E]">
              <li><Link href="/contact" className="hover:opacity-20 transition-opacity">contact</Link></li>
              <li><Link href="/terms" className="hover:opacity-20 transition-opacity">terms</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-24 border-t border-black/10 text-[10px] font-bold tracking-[0.6em] uppercase text-[#8E8E8E]">
          <div className="flex flex-col gap-2">
            <p>© 2026. artifacts of singular identity.</p>
            <p>Richard-Wagner Straße 26, 65193 Wiesbaden</p>
          </div>
          <p className="mt-12 md:mt-0 italic opacity-20 text-[10px]">selective by nature.</p>
        </div>
      </div>
    </footer>
  );
}
