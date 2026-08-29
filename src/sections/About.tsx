import { profileData } from "../data/profile";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Database, LineChart, PieChart } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-20 bg-background/50">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title="About Me" />
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-lg text-text-muted leading-relaxed">
            <p>
              I am a detail-oriented Data Analyst with a passion for turning raw data into meaningful stories. 
              My expertise lies in extracting, cleaning, and modeling data to build interactive dashboards that drive strategic business decisions.
            </p>
            <p>
              {profileData.careerObjective}
            </p>
            <p>
              Whether it's writing complex SQL queries, designing dynamic Power BI reports, or performing exploratory data analysis, I focus on delivering accuracy and clarity.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="glass p-6 rounded-2xl flex flex-col items-center text-center space-y-4 hover:border-primary/50 transition-colors">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Database size={24} />
              </div>
              <h3 className="text-white font-semibold">Data Modeling</h3>
              <p className="text-sm text-text-muted">Structuring data for optimal querying and performance.</p>
            </div>
            
            <div className="glass p-6 rounded-2xl flex flex-col items-center text-center space-y-4 hover:border-accent-teal/50 transition-colors sm:translate-y-6">
              <div className="h-12 w-12 rounded-full bg-accent-teal/10 flex items-center justify-center text-accent-teal">
                <LineChart size={24} />
              </div>
              <h3 className="text-white font-semibold">Data Analysis</h3>
              <p className="text-sm text-text-muted">Extracting trends and patterns to answer business questions.</p>
            </div>
            
            <div className="glass p-6 rounded-2xl flex flex-col items-center text-center space-y-4 hover:border-accent-purple/50 transition-colors sm:col-span-2 sm:w-1/2 sm:mx-auto">
              <div className="h-12 w-12 rounded-full bg-accent-purple/10 flex items-center justify-center text-accent-purple">
                <PieChart size={24} />
              </div>
              <h3 className="text-white font-semibold">Visualization</h3>
              <p className="text-sm text-text-muted">Creating intuitive dashboards using Power BI.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
