"use client";

import { useEffect, useState, useRef } from "react";
import { AnimatedSection } from "@/components/animated-section";
import { Code2, Server, Database, Cloud, Cpu, Layers } from "lucide-react";

const skillCategories = [
  {
    title: "Desarrollo Frontend",
    icon: Code2,
    number: "01",
    skills: [
      { name: "React", level: 95, color: "#61DAFB" },
      { name: "Next.js", level: 90, color: "#ffffff" },
      { name: "TypeScript", level: 90, color: "#3178C6" },
      { name: "Tailwind CSS", level: 95, color: "#06B6D4" },
      { name: "JavaScript", level: 95, color: "#F7DF1E" },
      { name: "HTML/CSS", level: 95, color: "#E34F26" },
    ],
  },
  {
    title: "Desarrollo Backend",
    icon: Server,
    number: "02",
    skills: [
      { name: "Node.js", level: 90, color: "#339933" },
      { name: "Express.js", level: 85, color: "#ffffff" },
      { name: "Python", level: 80, color: "#3776AB" },
      { name: "FastAPI", level: 75, color: "#009688" },
      { name: "GraphQL", level: 80, color: "#E10098" },
    ],
  },
  {
    title: "Bases de Datos",
    icon: Database,
    number: "03",
    skills: [
      { name: "PostgreSQL", level: 85, color: "#4169E1" },
      { name: "MongoDB", level: 85, color: "#47A248" },
      { name: "Redis", level: 75, color: "#DC382D" },
      { name: "Prisma", level: 85, color: "#2D3748" },
      { name: "MySQL", level: 80, color: "#4479A1" },
      { name: "Supabase", level: 80, color: "#3ECF8E" },
    ],
  },
  {
    title: "DevOps y Herramientas",
    icon: Cloud,
    number: "04",
    skills: [
      { name: "Git", level: 90, color: "#F05032" },
      { name: "Docker", level: 80, color: "#2496ED" },
      { name: "AWS", level: 75, color: "#FF9900" },
      { name: "CI/CD", level: 80, color: "#2088FF" },
      { name: "Linux", level: 75, color: "#FCC624" },
      { name: "Vercel", level: 90, color: "#ffffff" },
    ],
  },
];

const otherSkills = [
  "Agile/Scrum",
  "Testing (Jest, Vitest)",
  "WebSocket",
  "OAuth/JWT",
  "Responsive Design",
  "SEO Optimization",
  "Performance Optimization",
  "Clean Architecture",
  "Design Patterns",
  "API Design",
  "Microservices",
  "System Design",
];

const learningSkills = [
  { name: "Rust", color: "#DEA584" },
  { name: "Web3/Blockchain", color: "#627EEA" },
  { name: "Machine Learning", color: "#FF6F00" },
  { name: "Kubernetes", color: "#326CE5" },
];

function SkillBar({
  name,
  level,
  color,
}: {
  name: string;
  level: number;
  color: string;
}) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(level), 200);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [level]);

  return (
    <div ref={ref} className="group">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <span
            className="w-3 h-3 rounded-full transition-transform duration-300 group-hover:scale-125"
            style={{ backgroundColor: color }}
          />
          <span className="text-sm font-medium">{name}</span>
        </div>
        <span className="text-xs text-muted-foreground font-mono">
          {level}%
        </span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, ${color} 0%, ${color}99 100%)`,
          }}
        />
      </div>
    </div>
  );
}

export default function SkillsPage() {
  return (
    <div className="pt-28 pb-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedSection animation="fade-up" className="text-center mb-20">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">
            Lo Que Sé
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mt-4">
            MIS <span className="gradient-text">HABILIDADES</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mt-6">
            Tecnologías y herramientas que uso para dar vida a las ideas
          </p>
        </AnimatedSection>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <AnimatedSection
                key={category.title}
                animation="fade-up"
                delay={categoryIndex * 100}
              >
                <div className="group bg-card border border-border rounded-2xl p-8 card-hover relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-8">
                      <span className="inline-flex items-center justify-center w-12 h-8 text-sm font-bold bg-primary text-primary-foreground rounded-lg">
                        {category.number}
                      </span>
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5 text-primary" />
                        <h2 className="text-xl font-bold">{category.title}</h2>
                      </div>
                    </div>

                    <div className="space-y-5">
                      {category.skills.map((skill) => (
                        <SkillBar key={skill.name} {...skill} />
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Other Skills */}
        <AnimatedSection animation="fade-up" className="mt-20">
          <div className="text-center mb-12">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">
              Más Habilidades
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-4">
              Otros Conocimientos
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {otherSkills.map((skill) => (
              <span
                key={skill}
                className="bg-card border border-border px-5 py-2.5 rounded-full text-sm font-medium hover:border-primary hover:text-primary transition-all duration-300 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </AnimatedSection>

        {/* Currently Learning */}
        <AnimatedSection animation="fade-up" className="mt-20">
          <div className="bg-card border border-border rounded-2xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />

            <div className="relative z-10">
              <div className="text-center mb-12">
                <span className="text-primary text-sm font-medium tracking-wider uppercase">
                  Siempre Creciendo
                </span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-4">
                  Aprendiendo Actualmente
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto mt-4">
                  Siempre estoy expandiendo mis conocimientos. Esto es lo que
                  estoy explorando actualmente:
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {learningSkills.map((tech) => (
                  <div
                    key={tech.name}
                    className="group bg-secondary/50 border border-border rounded-xl p-6 text-center card-hover"
                  >
                    <div
                      className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{ backgroundColor: `${tech.color}20` }}
                    >
                      <Cpu className="w-6 h-6" style={{ color: tech.color }} />
                    </div>
                    <span className="font-medium">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
