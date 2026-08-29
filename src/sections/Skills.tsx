import { profileData } from "../data/profile";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Database, Layout, Server, BrainCircuit } from "lucide-react";

export function Skills() {
  const categories = Object.entries(profileData.skills);
  
  const icons = {
    "Data Analysis & Visualization": <Layout className="text-primary mb-4" size={32} />,
    "Querying": <Database className="text-accent-teal mb-4" size={32} />,
    "Big Data Tools": <Server className="text-accent-purple mb-4" size={32} />,
    "Core Concepts": <BrainCircuit className="text-white mb-4" size={32} />
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Technical Skills" 
          subtitle="A comprehensive toolkit for data extraction, analysis, and visualization."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map(([category, skills]) => (
            <Card key={category} className="bg-card hover:bg-card/80 transition-colors border-border/50 hover:border-primary/50 group">
              <CardHeader>
                {icons[category as keyof typeof icons]}
                <CardTitle className="text-lg">{category}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
