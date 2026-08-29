import { profileData } from "../../data/profile";
import { Mail, Globe, User } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12 mt-20">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <h2 className="text-2xl font-bold text-white tracking-tighter">
            {profileData.name}
          </h2>
          <p className="text-text-muted mt-2">{profileData.role}</p>
        </div>
        
        <div className="flex space-x-6 mb-6 md:mb-0">
          <a href={profileData.socials[0].url} className="text-text-muted hover:text-primary transition-colors">
            <Mail size={20} />
          </a>
          <a href={profileData.socials[1].url} className="text-text-muted hover:text-primary transition-colors">
            <Globe size={20} />
          </a>
          <a href={profileData.socials[2].url} className="text-text-muted hover:text-primary transition-colors">
            <User size={20} />
          </a>
        </div>
      </div>
      
      <div className="container mx-auto px-6 md:px-12 mt-8 pt-8 border-t border-border/50 text-center text-sm text-text-muted">
        <p>&copy; {new Date().getFullYear()} {profileData.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
