import { profileData } from "../data/profile";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Button } from "../components/ui/Button";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Get In Touch" 
          subtitle="Looking for a data analyst to join your team? I'm currently open to new opportunities."
        />
        
        <div className="grid md:grid-cols-5 gap-12 mt-12">
          <div className="md:col-span-2 space-y-8">
            <div className="glass p-6 rounded-2xl flex items-start space-x-4 border-l-4 border-l-primary">
              <div className="mt-1 bg-primary/20 p-2 rounded-full text-primary">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Email</h4>
                <a href={`mailto:${profileData.contact.email}`} className="text-text-muted hover:text-primary transition-colors">
                  {profileData.contact.email}
                </a>
              </div>
            </div>
            
            <div className="glass p-6 rounded-2xl flex items-start space-x-4 border-l-4 border-l-accent-teal">
              <div className="mt-1 bg-accent-teal/20 p-2 rounded-full text-accent-teal">
                <Phone size={20} />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Phone</h4>
                <a href={`tel:${profileData.contact.phone}`} className="text-text-muted hover:text-accent-teal transition-colors">
                  {profileData.contact.phone}
                </a>
              </div>
            </div>
            
            <div className="glass p-6 rounded-2xl flex items-start space-x-4 border-l-4 border-l-accent-purple">
              <div className="mt-1 bg-accent-purple/20 p-2 rounded-full text-accent-purple">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Location</h4>
                <p className="text-text-muted">
                  {profileData.contact.location}
                </p>
              </div>
            </div>
          </div>
          
          <div className="md:col-span-3">
            <form className="glass p-8 rounded-2xl space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-text-muted">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full bg-background border border-border rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-text-muted">Your Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full bg-background border border-border rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-text-muted">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="Job Opportunity / Freelance Project"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-text-muted">Message</label>
                <textarea 
                  id="message" 
                  rows={5}
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                  placeholder="Hi Rilwan, I'd like to discuss..."
                />
              </div>
              
              <Button type="submit" size="lg" className="w-full sm:w-auto">
                Send Message <Send className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
