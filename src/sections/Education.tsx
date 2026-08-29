import { profileData } from "../data/profile";
import { SectionHeading } from "../components/ui/SectionHeading";
import { GraduationCap } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="py-20 bg-background/50">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title="Education" />
        
        <div className="max-w-3xl mx-auto">
          <div className="relative border-l border-border ml-3 md:ml-0 md:pl-8 space-y-12">
            {profileData.education.map((edu) => (
              <div key={edu.id} className="relative pl-8 md:pl-0">
                {/* Timeline dot */}
                <div className="absolute -left-12 md:-left-[41px] top-1 h-8 w-8 rounded-full bg-card border-2 border-accent-teal flex items-center justify-center">
                  <GraduationCap size={14} className="text-accent-teal" />
                </div>
                
                <div className="bg-card p-6 md:p-8 rounded-2xl border border-border hover:border-accent-teal/50 transition-colors shadow-sm">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                    <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                    <span className="inline-block px-3 py-1 rounded-full bg-background border border-border text-sm text-text-muted self-start md:self-auto">
                      {edu.year}
                    </span>
                  </div>
                  <p className="text-accent-teal font-medium">{edu.institution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
