/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from 'motion/react';
import { 
  Volume2, 
  VolumeX, 
  ArrowRight, 
  Play, 
  Heart, 
  Shield, 
  Sparkles, 
  BookOpen, 
  ChevronDown,
  Quote
} from 'lucide-react';

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent">
    <div className="text-white font-serif text-xl tracking-widest uppercase">Parenting After Divorce</div>
    <button className="bg-white text-black px-6 py-2 rounded-full font-medium hover:bg-gray-200 transition-colors uppercase text-sm tracking-wider">
      Get The Guide
    </button>
  </nav>
);

const CinematicSection = ({ 
  children, 
  bgImage, 
  overlayColor = "bg-black/60",
  id 
}: { 
  children: React.ReactNode; 
  bgImage: string; 
  overlayColor?: string;
  id?: string;
}) => {
  return (
    <section id={id} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      <div className={`absolute inset-0 ${overlayColor}`} />
      <div className="relative z-10 w-full max-w-4xl px-6 py-20">
        {children}
      </div>
    </section>
  );
};

export default function App() {
  const [isAudioOn, setIsAudioOn] = useState(false);
  const [scrollValue, setScrollValue] = useState(0);
  const { scrollYProgress } = useScroll();

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollValue(latest);
  });
  
  // Parallax effects
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);

  return (
    <div className="bg-black text-white font-sans selection:bg-amber-500 selection:text-black">
      <Navbar />

      {/* Floating Audio Toggle */}
      <button 
        onClick={() => setIsAudioOn(!isAudioOn)}
        className="fixed bottom-8 right-8 z-50 bg-white/10 backdrop-blur-md p-4 rounded-full border border-white/20 hover:bg-white/20 transition-all group"
      >
        {isAudioOn ? <Volume2 className="w-6 h-6 text-white" /> : <VolumeX className="w-6 h-6 text-gray-400" />}
        <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-black/80 text-white px-3 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          {isAudioOn ? "Atmospheric sound on" : "Click for cinematic audio"}
        </span>
      </button>

      {/* --- ACT I: THE SILENCE --- */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <motion.div 
          className="absolute inset-0 z-0 scale-110"
          style={{ 
            backgroundImage: "url('input_file_2.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            y: y1
          }}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1.1 }}
          transition={{ duration: 10, ease: "linear" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/40 z-10" />
        
        <motion.div 
          className="relative z-20 space-y-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
        >
          <motion.p 
            className="text-amber-500 font-serif italic text-xl tracking-widest uppercase mb-4"
            initial={{ letterSpacing: "0.2em", opacity: 0 }}
            animate={{ letterSpacing: "0.5em", opacity: 1 }}
            transition={{ duration: 2 }}
          >
            A Steve Smart Campaign
          </motion.p>
          <h1 className="text-6xl md:text-8xl font-serif font-bold tracking-tighter leading-none max-w-4xl uppercase">
            Parenting <br/> <span className="text-gray-400">After Divorce</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
            "They didn't choose the divorce. They didn't sign the papers. But they're the ones living in the wreckage."
          </p>
          
          <div className="pt-10 flex flex-col items-center gap-4">
            <motion.div 
              className="flex items-center gap-2 text-sm text-gray-400"
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <span>Scroll to begin the journey</span>
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* --- SOUNDSCAPE HUD --- */}
      <AnimatePresence>
        {isAudioOn && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-10 left-10 z-20 flex flex-col gap-2"
          >
            <div className="text-[10px] font-mono text-amber-500/50 tracking-[0.3em] uppercase">Cinematic Audio Audio Active</div>
            <div className="bg-black/80 backdrop-blur-md border border-amber-500/20 px-4 py-2 rounded-full flex items-center gap-3">
              <div className="flex gap-1 items-center h-4">
                {[1, 2, 3].map(i => (
                  <motion.div 
                    key={i} 
                    className="w-1 bg-amber-500 rounded-full"
                    animate={{ height: ["4px", "12px", "4px"] }}
                    transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                  />
                ))}
              </div>
              <span className="text-[10px] font-mono text-amber-500 tracking-widest uppercase min-w-[200px]">
                [ <span>
                  {scrollValue < 0.2 ? "Melancholy Piano" : 
                   scrollValue < 0.4 ? "Distant Crying Ambience" :
                   scrollValue < 0.6 ? "Single Tense Heartbeat" :
                   scrollValue < 0.8 ? "Hopeful Strings Rising" : 
                   "Triumphant Orchestral Climax"}
                </span> ]
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- ACT II: THE STORM --- */}
      <CinematicSection bgImage="input_file_0.png" overlayColor="bg-black/80">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold">The Silent Victim.</h2>
            <div className="w-12 h-1 bg-amber-500" />
            <p className="text-xl text-gray-300 leading-relaxed">
              Every year, millions of children watch their families fall apart... silently begging their parents to stop fighting.
            </p>
            <p className="text-lg text-gray-400 italic">
              "We tell ourselves they are resilient. We tell ourselves they’ll adjust. But while we are busy dividing our lives... they are busy losing their foundation."
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="relative p-8 border border-white/10 bg-white/5 backdrop-blur-sm"
          >
            <Quote className="w-12 h-12 text-amber-500/30 absolute -top-6 -left-6" />
            <p className="text-2xl font-serif italic leading-relaxed text-center">
              "The hardest part of divorce isn't the separation. It's what happens to the children."
            </p>
          </motion.div>
        </div>
      </CinematicSection>

      {/* --- ACT III: THE MIRROR --- */}
      <CinematicSection bgImage="input_file_4.png" overlayColor="bg-black/90">
        <div className="text-center space-y-12 max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <span className="text-amber-500 font-mono tracking-[0.3em] uppercase text-sm">Realization</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold">A Turning Point.</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Confusion", icon: <Shield className="w-6 h-6" /> },
              { label: "Fear", icon: <Play className="w-6 h-6 rotate-90" /> },
              { label: "Anger", icon: <Sparkles className="w-6 h-6" /> },
              { label: "Healing", icon: <Heart className="w-6 h-6" /> }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                className="flex flex-col items-center gap-4"
              >
                <div className="w-16 h-16 flex items-center justify-center rounded-full border border-white/20 bg-white/5">
                  {item.icon}
                </div>
                <span className="text-xs uppercase tracking-widest text-gray-500">{item.label}</span>
              </motion.div>
            ))}
          </div>

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-xl text-gray-300 leading-relaxed font-light"
          >
            "Winning a divorce is the fastest way to lose your child. You have the power to change the narrative. To give them a story of resilience, not just loss."
          </motion.p>

          <div className="grid grid-cols-3 gap-4 pt-10">
            {[
              "https://images.unsplash.com/photo-1484665754804-74b091211472?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1543332164-6e82f3555182?q=80&w=2070&auto=format&fit=crop"
            ].map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + (i * 0.2) }}
                className="aspect-square rounded-lg overflow-hidden border border-white/10"
              >
                <img src={img} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" alt="Healing moment" />
              </motion.div>
            ))}
          </div>
        </div>
      </CinematicSection>

      {/* --- ACT IV: THE HEALING --- */}
      <CinematicSection bgImage="https://images.unsplash.com/photo-1544126592-807daf21565c?q=80&w=2070&auto=format&fit=crop" overlayColor="bg-amber-950/40 via-black/80 to-black">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ scale: 1.1, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="rounded-lg overflow-hidden h-[500px] shadow-2xl shadow-amber-500/10 border border-white/5"
          >
            <img 
              src="input_file_3.png" 
              className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700 hover:scale-105"
              alt="Hopeful Family"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="space-y-8"
          >
            <div className="space-y-2">
              <span className="text-amber-500 uppercase tracking-widest text-sm font-semibold">The Solution</span>
              <h2 className="text-5xl font-serif font-bold">Give Them Their Childhood Back.</h2>
            </div>
            <p className="text-xl text-gray-300 leading-relaxed font-light">
              Healthy co-parenting is not a competition. It’s a collaboration. Inside this guide, we don't talk about legalities. We talk about <span className="text-white font-medium italic">Emotional Custody.</span>
            </p>
            <ul className="space-y-4">
              {[
                "How to create a ceasefire",
                "Building a bridge over the ravine",
                "Communicating with empathy",
                "Setting your child at the center"
              ].map((item, i) => (
                <motion.li 
                  key={i}
                  className="flex items-center gap-3 text-gray-400"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + (i * 0.1) }}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </CinematicSection>

      {/* --- ACT IV.5: THE AUTHOR --- */}
      <section className="bg-zinc-950 py-24 px-6 border-y border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="w-full md:w-1/2 relative group"
          >
            <div className="absolute inset-0 bg-amber-500/10 blur-3xl rounded-full" />
            <img 
              src="input_file_6.png" 
              alt="Steve Smart"
              className="relative rounded-2xl w-full aspect-[4/5] object-cover filter brightness-90 contrast-110 shadow-2xl grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000"
            />
            <div className="absolute bottom-6 left-6 right-6 p-6 bg-black/60 backdrop-blur-md rounded-xl border border-white/10 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700">
              <p className="text-amber-500 font-mono tracking-widest text-xs uppercase mb-2">The Author</p>
              <h4 className="text-2xl font-serif font-bold">Steve Smart</h4>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="w-full md:w-1/2 space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-serif font-bold">The Man Behind the Mission.</h2>
              <div className="w-20 h-1 bg-amber-500" />
            </div>
            
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed font-light">
              <p>
                Steve Smart is a dedicated advocate for children's emotional well-being and a pioneer in contemporary co-parenting strategies. With years of experience guiding families through transition, he focuses on what matters most: the legacy we leave for our children.
              </p>
              <p>
                Having witnessed the profound impact of high-conflict divorce on the next generation, Steve developed the "Child-First Protocol"—a revolutionary approach that shifts the focus from winning cases to winning childhoods.
              </p>
              <div className="pt-4 flex items-center gap-4 text-white italic font-serif">
                <Quote className="w-8 h-8 text-amber-500/40" />
                "Your marriage might be over, but your family is just beginning a new chapter. Let's make it a story of strength."
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- ACT V: THE DAWN (CTA) --- */}
      <section className="relative py-32 flex items-center justify-center overflow-hidden bg-white text-black">
        <motion.div 
          className="absolute inset-0 opacity-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.05 }}
          style={{ backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)", backgroundSize: "20px 20px" }}
        />
        
        <div className="relative z-10 text-center space-y-12 px-6 max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <h2 className="text-5xl md:text-7xl font-serif font-bold tracking-tighter">Your Story is Not Over.</h2>
            <p className="text-2xl text-gray-600 font-light max-w-2xl mx-auto">
              "Divorce may end a marriage… but it should never destroy a child."
            </p>
          </motion.div>

          <motion.div 
            className="flex flex-col md:flex-row items-center justify-center gap-8 pt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="relative group">
              <div className="absolute -inset-4 bg-amber-500/20 blur-2xl group-hover:bg-amber-500/30 transition-all rounded-full" />
              <div className="relative bg-white p-2 rounded-lg shadow-2xl border border-black/5 transform -rotate-3 group-hover:rotate-0 transition-transform duration-500">
                <img 
                  src="input_file_5.png" 
                  alt="Book Cover"
                  className="w-48 h-64 object-cover rounded shadow-inner"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              </div>
            </div>

            <div className="text-left space-y-6 max-w-md">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-bold uppercase tracking-wider">
                Bestselling Guide
              </div>
              <h3 className="text-3xl font-serif font-bold">Parenting After Divorce</h3>
              <p className="text-gray-600 leading-relaxed">
                Start your journey toward healing today. Give them a home—and a future—full of peace.
              </p>
              <button className="w-full bg-black text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-gray-800 transition-all active:scale-95 group">
                DOWNLOAD THE EBOOK NOW
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <div className="flex items-center gap-6 justify-center md:justify-start pt-2">
                <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                  <Play className="w-3 h-3 fill-current" />
                  Free Bonus Audio
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                  <BookOpen className="w-3 h-3" />
                  12-Step Roadmap
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-black text-gray-600 py-12 px-6 border-t border-white/5 text-center space-y-4">
        <p className="font-serif italic text-white/40">"Heal the parents. Save the child."</p>
        <div className="text-xs tracking-widest uppercase">
          © 2026 STEVE SMART. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
