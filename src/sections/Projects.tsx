import { profileData } from "../data/profile";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Card, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { ExternalLink, BarChart3 } from "lucide-react";

export function Projects() {
  return (
    <section id="projects" className="py-20 bg-background/50">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Featured Projects" 
          subtitle="Real-world data scenarios solved through analysis and visualization."
        />
        
        <div className="space-y-12">
          {profileData.projects.map((project, index) => (
            <Card key={project.id} className="overflow-hidden group border-border/50 hover:border-border transition-colors">
              <div className="grid md:grid-cols-2 gap-0">
                {/* Project Mockup Visual - dynamic based on index for variety */}
                <div className={`relative min-h-[300px] md:min-h-full bg-gradient-to-br ${
                  index % 3 === 0 ? 'from-primary/20 to-card' : 
                  index % 3 === 1 ? 'from-accent-teal/20 to-card' : 
                  'from-accent-purple/20 to-card'
                } flex items-center justify-center p-8 border-b md:border-b-0 md:border-r border-border`}>
                  <div className="w-full h-full max-w-sm bg-background/80 backdrop-blur rounded-lg border border-border shadow-2xl p-4 flex flex-col">
                    <div className="flex items-center space-x-2 mb-4 border-b border-border pb-2">
                      <BarChart3 size={16} className="text-primary" />
                      <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">{project.category}</span>
                    </div>
                    
                    {/* Simulated Dashboard UI */}
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div className="h-16 bg-card rounded flex flex-col justify-center px-3 border border-border/50">
                        <div className="h-2 w-8 bg-text-muted/50 rounded mb-2"></div>
                        <div className="h-4 w-16 bg-primary/80 rounded"></div>
                      </div>
                      <div className="h-16 bg-card rounded flex flex-col justify-center px-3 border border-border/50">
                        <div className="h-2 w-8 bg-text-muted/50 rounded mb-2"></div>
                        <div className="h-4 w-16 bg-accent-teal/80 rounded"></div>
                      </div>
                    </div>
                    <div className="flex-1 bg-card rounded border border-border/50 flex items-end p-4 space-x-2">
                      {[30, 45, 25, 60, 40, 80, 55].map((h, i) => (
                        <div key={i} className="flex-1 bg-primary/40 rounded-t" style={{ height: `${h}%` }}></div>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Project Details */}
                <CardContent className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex items-center space-x-4 mb-4">
                    <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                    <span className="px-2.5 py-0.5 rounded text-xs font-medium bg-border text-text-muted">
                      {project.year}
                    </span>
                  </div>
                  
                  <p className="text-primary text-sm font-medium mb-6">{project.type}</p>
                  
                  <div className="space-y-4 mb-8">
                    <p className="text-text-muted leading-relaxed">
                      {project.description}
                    </p>
                    <p className="text-text-muted leading-relaxed">
                      {project.additionalDetail}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline">{tech}</Badge>
                    ))}
                  </div>
                  
                  {project.githubUrl && (
                    <div>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-medium text-white hover:text-primary transition-colors">
                        View on GitHub <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </div>
                  )}
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
