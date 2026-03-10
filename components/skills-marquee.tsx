"use client"

const skills = [
  { name: "React", color: "#61DAFB" },
  { name: "Next.js", color: "#ffffff" },
  { name: "TypeScript", color: "#3178C6" },
  { name: "Node.js", color: "#339933" },
  { name: "Python", color: "#3776AB" },
  { name: "PostgreSQL", color: "#4169E1" },
  { name: "MongoDB", color: "#47A248" },
  { name: "Docker", color: "#2496ED" },
  { name: "AWS", color: "#FF9900" },
  { name: "GraphQL", color: "#E10098" },
  { name: "Tailwind CSS", color: "#06B6D4" },
  { name: "Git", color: "#F05032" },
  { name: "Prisma", color: "#2D3748" },
  { name: "Redis", color: "#DC382D" },
  { name: "Express", color: "#ffffff" },
  { name: "Vercel", color: "#ffffff" },
]

export function SkillsMarquee() {
  return (
    <div className="w-full overflow-hidden py-8 border-y border-border/50 bg-secondary/20">
      <div className="flex animate-marquee hover:[animation-play-state:paused]">
        {[...skills, ...skills, ...skills].map((skill, index) => (
          <div
            key={index}
            className="flex items-center gap-3 mx-8 whitespace-nowrap group cursor-default"
          >
            <span 
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: skill.color }}
            />
            <span className="text-muted-foreground text-base font-medium tracking-wide transition-colors duration-300 group-hover:text-foreground">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
