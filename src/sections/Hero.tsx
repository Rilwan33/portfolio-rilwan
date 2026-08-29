import { Button } from "../components/ui/Button";
import { profileData } from "../data/profile";
import { motion } from "framer-motion";
import heroImg from "../assets/herorilwan.jpeg";
import { Mail, Globe, User } from "lucide-react";

export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-24 pb-12 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6 md:pr-12"
        >
          <div className="text-text-muted text-lg tracking-wide mb-2">
            Hi I am
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-2">
            {profileData.name}
          </h1>
          
          <h2 className="text-5xl md:text-7xl font-bold text-primary tracking-tight leading-tight mb-8">
            {profileData.role}
          </h2>
          
          {/* Social Icons */}
          <div className="flex space-x-4 mb-10 pt-4">
            <a href={profileData.socials[0].url} className="h-10 w-10 rounded-full border border-border flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-colors">
              <Mail size={18} />
            </a>
            <a href={profileData.socials[1].url} className="h-10 w-10 rounded-full border border-border flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-colors">
              <Globe size={18} />
            </a>
            <a href={profileData.socials[2].url} className="h-10 w-10 rounded-full border border-border flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-colors">
              <User size={18} />
            </a>
          </div>
          
          {/* CTAs */}
          <div className="flex flex-wrap gap-4 pt-4 mb-16">
            <Button size="lg" className="px-10 rounded-md font-semibold" onClick={() => document.getElementById('projects')?.scrollIntoView()}>
              View Projects
            </Button>
            <Button size="lg" variant="outline" className="px-10 rounded-md text-white border-white hover:bg-white/10" onClick={() => {
              const link = document.createElement('a');
              link.href = '/Resume-Rilwan-2026.pdf';
              link.download = 'S-Rilwan-Resume.pdf';
              link.click();
            }}>
              Download CV
            </Button>
          </div>
          
          {/* Stats Box */}
          <div className="bg-card/50 border border-border rounded-xl p-6 md:p-8 grid grid-cols-3 gap-4 max-w-xl backdrop-blur-sm">
            <div className="border-r border-border pr-4">
              <div className="text-2xl font-bold text-primary mb-1">3+</div>
              <div className="text-xs text-text-muted uppercase tracking-wider">Projects Done</div>
            </div>
            <div className="border-r border-border px-4">
              <div className="text-2xl font-bold text-primary mb-1">10+</div>
              <div className="text-xs text-text-muted uppercase tracking-wider">Tech Stack</div>
            </div>
            <div className="pl-4">
              <div className="text-2xl font-bold text-primary mb-1">1</div>
              <div className="text-xs text-text-muted uppercase tracking-wider">Internship</div>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="hidden md:flex justify-end relative h-full items-center"
        >
          {/* Circular container to clip the white background */}
          <div className="relative w-[450px] h-[450px] rounded-full overflow-hidden bg-[#161616] border-4 border-[#1F1F1F] shadow-2xl z-10 flex items-end justify-center">
            <img 
              src={heroImg} 
              alt={profileData.name} 
              className="w-full h-full object-cover object-top"
            />
          </div>
          
          {/* Decorative background circle behind the image */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#161616]/50 rounded-full -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
