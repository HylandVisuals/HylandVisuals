// HylandVisuals - Single-file React website component
// ----------------------------------------------------
// How to use:
// 1) Paste this file into a React app (e.g., create-react-app, Vite) as `App.jsx`.
// 2) Tailwind CSS must be configured in the project. This component uses Tailwind utility classes.
// 3) Optional: shadcn/ui, lucide-react, and framer-motion can be used if you want enhanced components/animations.
// 4) Replace placeholder images (placeholder URLs) and text with your real assets and copy.

import React, {useState} from 'react';
import { motion } from 'framer-motion';
import { Mail, Instagram, Twitter, Facebook } from 'lucide-react';

export default function HylandVisualsSite(){
  const [page, setPage] = useState('home');

  const brand = {
    name: 'Hyland Visuals',
    tagline: 'Design that speaks. Visuals that convert.',
    colors: {
      black: 'bg-black text-white',
      navy: 'bg-[#071A3A]',
      yellow: 'text-[#FFD54A]'
    }
  }

  const portfolio = [
    {id:1, title:'Brand Identity — Elevate Co', type:'Branding', img:'https://via.placeholder.com/800x600?text=Brand+Identity+1'},
    {id:2, title:'Event Poster — Nightlight', type:'Poster', img:'https://via.placeholder.com/800x600?text=Poster+Design+2'},
    {id:3, title:'Social Campaign — Summer Drop', type:'Social', img:'https://via.placeholder.com/800x600?text=Social+Graphic+3'},
    {id:4, title:'Magazine Cover — Finest Hits', type:'Editorial', img:'https://via.placeholder.com/800x600?text=Editorial+4'}
  ];

  const services = [
    {title:'Branding & Identity', desc:'Logo design, full brand systems, visual guidelines.'},
    {title:'Social Media Design', desc:'High-converting social content — posts, stories, templates.'},
    {title:'Print & Editorial', desc:'Posters, magazine layouts, signage.'},
    {title:'UI/UX Visuals', desc:'Marketing screens, landing page mockups.'}
  ];

  function Nav(){
    return (
      <header className="w-full fixed top-0 left-0 z-30">
        <nav className={`backdrop-blur-md px-6 py-3 flex items-center justify-between border-b border-white/5`}>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#071A3A] to-black flex items-center justify-center font-bold text-lg">HV</div>
            <div>
              <div className="font-semibold">{brand.name}</div>
              <div className="text-xs opacity-70">{brand.tagline}</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <NavButton label="Home" active={page==='home'} onClick={()=>setPage('home')} />
            <NavButton label="Portfolio" active={page==='portfolio'} onClick={()=>setPage('portfolio')} />
            <NavButton label="About" active={page==='about'} onClick={()=>setPage('about')} />
            <NavButton label="Services" active={page==='services'} onClick={()=>setPage('services')} />
            <NavButton label="Contact" active={page==='contact'} onClick={()=>setPage('contact')} />
          </div>
        </nav>
      </header>
    )
  }

  function NavButton({label, onClick, active}){
    return (
      <button onClick={onClick} className={`text-sm px-3 py-2 rounded-md ${active? 'bg-white/10': 'hover:bg-white/5'}`}>
        {label}
      </button>
    )
  }

  function Home(){
    return (
      <main className="min-h-screen flex items-center justify-center pt-28 px-6">
        <section className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <motion.h1 initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{delay:0.1}} className="text-4xl md:text-6xl font-extrabold leading-tight">
              We craft bold visual identities
              <span className="block text-[#FFD54A]">that get noticed.</span>
            </motion.h1>
            <p className="mt-6 text-lg opacity-80">Hi — I’m <strong>Ashton Hyland</strong>. I create brand systems, social campaigns, and editorial designs that help small businesses and creators stand out online.</p>
            <div className="mt-8 flex gap-4">
              <button onClick={()=>setPage('portfolio')} className="px-6 py-3 rounded-md bg-[#FFD54A] text-black font-semibold">View Work</button>
              <button onClick={()=>setPage('contact')} className="px-6 py-3 rounded-md border border-white/10">Hire Me</button>
            </div>
            <div className="mt-10 flex gap-4 items-center">
              <a href="#" aria-label="Instagram" className="flex items-center gap-2 opacity-90 hover:opacity-100"><Instagram size={18}/> @HylandVisuals</a>
              <a href="#" aria-label="Twitter" className="flex items-center gap-2 opacity-90 hover:opacity-100"><Twitter size={18}/> @HylandVisuals</a>
            </div>
          </div>
          <div className="w-full">
            <div className="rounded-xl overflow-hidden shadow-2xl border border-white/5">
              <img src={portfolio[0].img} alt="Featured" className="w-full h-full object-cover"/>
            </div>
          </div>
        </section>
      </main>
    )
  }

  function Portfolio(){
    return (
      <section className="min-h-screen pt-28 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold">Selected Work</h2>
          <p className="mt-2 opacity-80">A selection of projects showcasing brand, editorial, and social design.</p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map(item=> (
              <article key={item.id} className="rounded-lg overflow-hidden bg-white/3 border border-white/5">
                <img src={item.img} alt={item.title} className="w-full h-48 object-cover"/>
                <div className="p-4">
                  <div className="font-semibold">{item.title}</div>
                  <div className="text-xs opacity-80 mt-1">{item.type}</div>
                  <div className="mt-3 flex gap-2">
                    <button className="text-sm px-3 py-2 bg-white/10 rounded">Case Study</button>
                    <button className="text-sm px-3 py-2 border rounded">Share</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    )
  }

  function About(){
    return (
      <section className="min-h-screen pt-28 px-6 flex items-center">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold">About Ashton</h2>
            <p className="mt-4 opacity-80">I’m a graphic designer focused on clear, strategic visual systems. I’ve worked across branding, editorial, and social — helping creators and small businesses find a voice through strong design and intentional typography.</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>• BFA — Visual Communication (example university)</li>
              <li>• 6+ years freelancing in branding & editorial</li>
              <li>• Photoshop, Illustrator, Figma, After Effects</li>
            </ul>
          </div>
          <div className="rounded-xl overflow-hidden">
            <img src="https://via.placeholder.com/600x600?text=Ashton+Hyland+Headshot" alt="Ashton Hyland" className="w-full h-full object-cover"/>
          </div>
        </div>
      </section>
    )
  }

  function Services(){
    return (
      <section className="min-h-screen pt-28 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold">Services</h2>
          <p className="mt-2 opacity-80">Tailored design packages for clarity, growth, and visual memorability.</p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {services.map((s, i)=> (
              <div key={i} className="p-6 rounded-lg border border-white/5 bg-white/3">
                <div className="font-semibold text-lg">{s.title}</div>
                <p className="mt-2 opacity-80 text-sm">{s.desc}</p>
                <div className="mt-4">Starting at <strong>$500</strong></div>
                <div className="mt-4">
                  <button onClick={()=>setPage('contact')} className="px-4 py-2 rounded bg-[#FFD54A]">Book a Consult</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  function Contact(){
    return (
      <section className="min-h-screen pt-28 px-6 flex items-center">
        <div className="max-w-3xl mx-auto w-full">
          <h2 className="text-3xl font-bold">Let's work together</h2>
          <p className="mt-2 opacity-80">Tell me about your project — or email me directly.</p>

          <form className="mt-6 grid grid-cols-1 gap-4" onSubmit={(e)=>{e.preventDefault(); window.location.href = 'mailto:ashton@hylandvisuals.com?subject=Work+Inquiry'}}>
            <input placeholder="Your name" className="p-3 rounded bg-white/5 border border-white/5" required />
            <input type="email" placeholder="Email" className="p-3 rounded bg-white/5 border border-white/5" required />
            <input placeholder="Project title" className="p-3 rounded bg-white/5 border border-white/5" />
            <textarea placeholder="Brief description" rows={5} className="p-3 rounded bg-white/5 border border-white/5" />
            <div className="flex gap-4">
              <button type="submit" className="px-6 py-3 rounded bg-[#FFD54A]">Send Message</button>
              <a href="mailto:ashton@hylandvisuals.com" className="px-6 py-3 rounded border">Email Directly</a>
            </div>
          </form>

          <div className="mt-8 border-t pt-6 flex items-center justify-between">
            <div className="text-sm opacity-80">Based in the U.S. • Remote work worldwide</div>
            <div className="flex gap-4 items-center">
              <a href="#" aria-label="Instagram"><Instagram size={18}/></a>
              <a href="#" aria-label="Twitter"><Twitter size={18}/></a>
              <a href="#" aria-label="Facebook"><Facebook size={18}/></a>
            </div>
          </div>
        </div>
      </section>
    )
  }

  function Footer(){
    return (
      <footer className="py-10 mt-12 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <div className="opacity-80">© {new Date().getFullYear()} Hyland Visuals — Ashton Hyland</div>
          <div className="flex gap-4 opacity-80">Privacy • Terms</div>
        </div>
      </footer>
    )
  }

  return (
    <div className={`min-h-screen text-white bg-gradient-to-b from-[#071A3A] to-black`}>
      <Nav />
      <div className="pt-24">
        {page==='home' && <Home />}
        {page==='portfolio' && <Portfolio />}
        {page==='about' && <About />}
        {page==='services' && <Services />}
        {page==='contact' && <Contact />}
      </div>
      <Footer />
    </div>
  )
}
