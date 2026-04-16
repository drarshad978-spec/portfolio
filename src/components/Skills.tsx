import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Motion", "Redux"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Firebase", "GraphQL"],
  },
  {
    title: "Tools & Design",
    skills: ["Figma", "Git", "Docker", "AWS", "Vercel", "Jest"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="container px-6 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold tracking-tight mb-4">Technical Toolkit</h2>
          <p className="text-lg text-muted-foreground">
            I specialize in modern web technologies and design tools to build 
            performant and beautiful applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="space-y-6"
            >
              <h3 className="text-xl font-bold flex items-center gap-2">
                <span className="w-8 h-[1px] bg-primary" />
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <Badge 
                    key={skill} 
                    variant="outline" 
                    className="px-4 py-2 text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Experience Section */}
        <div className="mt-32 p-8 md:p-12 rounded-3xl bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32" />
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">Years of experience building for the web.</h3>
              <p className="text-primary-foreground/80 text-lg">
                I've worked with startups and established companies to deliver 
                high-quality digital products. My approach is always user-first.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 text-center">
              <div>
                <div className="text-5xl font-bold mb-2">5+</div>
                <div className="text-sm uppercase tracking-widest opacity-70">Years Exp.</div>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">40+</div>
                <div className="text-sm uppercase tracking-widest opacity-70">Projects</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
