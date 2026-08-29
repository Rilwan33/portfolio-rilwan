import { profileData } from "../data/profile";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Briefcase } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title="Experience" />
        
        <div className="max-w-3xl mx-auto">
          <div className="relative border-l border-border ml-3 md:ml-0 md:pl-8 space-y-12">
            {profileData.experience.map((job) => (
              <div key={job.id} className="relative pl-8 md:pl-0">
                {/* Timeline dot */}
                <div className="absolute -left-12 md:-left-[41px] top-1 h-8 w-8 rounded-full bg-card border-2 border-primary flex items-center justify-center">
                  <Briefcase size={14} className="text-primary" />
                </div>
                
                <div className="glass p-6 md:p-8 rounded-2xl hover:border-primary/50 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <div>
                      <h3 className="text-xl font-bold text-white">{job.role}</h3>
                      <p className="text-primary font-medium">{job.company}</p>
                    </div>
                    {job.duration !== "N/A" && (
                      <span className="inline-block px-3 py-1 rounded-full bg-border text-sm text-text-muted self-start md:self-auto">
                        {job.duration}
                      </span>
                    )}
                  </div>
                  
                  <p className="text-text-muted leading-relaxed">
                    {job.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
