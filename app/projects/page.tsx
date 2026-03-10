import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Github, ExternalLink, Filter } from "lucide-react"
import { AnimatedSection } from "@/components/animated-section"

const projects = [
  {
    number: "01",
    title: "E-Commerce Platform",
    category: "FULL STACK",
    description: "A complete e-commerce solution with product management, shopping cart, payment integration with Stripe, and admin dashboard. Built with Next.js, PostgreSQL, and Prisma.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Stripe", "Tailwind CSS"],
    image: "/images/project-1.jpg",
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
  },
  {
    number: "02",
    title: "Analytics Dashboard",
    category: "WEB APP",
    description: "Real-time data visualization platform with interactive charts, custom reports, and export functionality. Processes millions of data points efficiently.",
    technologies: ["React", "D3.js", "Node.js", "MongoDB"],
    image: "/images/project-2.jpg",
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    number: "03",
    title: "Task Management App",
    category: "MOBILE APP",
    description: "A collaborative project management tool with real-time updates, team collaboration features, drag-and-drop functionality, and progress tracking.",
    technologies: ["React Native", "Firebase", "Redux", "TypeScript"],
    image: "/images/project-3.jpg",
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    number: "04",
    title: "Real-time Chat",
    category: "BACKEND",
    description: "WebSocket-based messaging application with private and group chats, file sharing, and end-to-end encryption. Handles thousands of concurrent connections.",
    technologies: ["Node.js", "Socket.io", "Redis", "PostgreSQL"],
    image: "/images/project-4.jpg",
    github: "https://github.com",
    live: null,
  },
  {
    number: "05",
    title: "API Gateway Service",
    category: "MICROSERVICES",
    description: "A high-performance API gateway that handles authentication, rate limiting, request routing, and load balancing for microservices architecture.",
    technologies: ["Node.js", "Express", "Redis", "Docker", "Kubernetes"],
    image: "/images/project-5.jpg",
    github: "https://github.com",
    live: null,
  },
  {
    number: "06",
    title: "Portfolio Website",
    category: "FRONTEND",
    description: "Modern portfolio website with animations, dark theme, and responsive design. Built with attention to performance and accessibility.",
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
    image: "/images/project-6.jpg",
    github: "https://github.com",
    live: "https://example.com",
  },
]

const categories = ["All", "FULL STACK", "WEB APP", "MOBILE APP", "BACKEND", "FRONTEND", "MICROSERVICES"]

export default function ProjectsPage() {
  return (
    <div className="pt-28 pb-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedSection animation="fade-up" className="text-center mb-12">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Portfolio</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mt-4">
            MY <span className="gradient-text">PROJECTS</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mt-6 text-pretty">
            A selection of projects I've worked on, showcasing my skills in full stack development
          </p>
        </AnimatedSection>

        {/* Filter Tags */}
        <AnimatedSection animation="fade-up" delay={100} className="mb-12">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((category, index) => (
              <button
                key={category}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                  index === 0
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <AnimatedSection
              key={project.number}
              animation="fade-up"
              delay={index * 100}
              className={project.featured ? "md:col-span-2" : ""}
            >
              <div
                className={`group relative bg-card rounded-2xl overflow-hidden border border-border card-hover ${
                  project.featured ? "grid md:grid-cols-2 gap-0" : ""
                }`}
              >
                {/* Image */}
                <div className="img-hover-zoom relative aspect-[16/10]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 text-xs font-medium bg-background/90 backdrop-blur-sm rounded-full text-foreground border border-border/50">
                      {project.category}
                    </span>
                  </div>

                  {/* Number */}
                  <div className="absolute bottom-4 right-4">
                    <span className="text-6xl font-bold text-primary/30">
                      {project.number}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className={`p-6 md:p-8 ${project.featured ? "flex flex-col justify-center" : ""}`}>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium bg-secondary rounded-full text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4 pt-4 border-t border-border">
                    {project.github && (
                      <Link
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-foreground text-sm font-medium rounded-full transition-all duration-300 hover:bg-secondary/80"
                      >
                        <Github className="w-4 h-4" />
                        Code
                      </Link>
                    )}
                    {project.live && (
                      <Link
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-full transition-all duration-300 hover:bg-primary/90"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </Link>
                    )}
                    <ArrowUpRight className="w-5 h-5 text-muted-foreground ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* GitHub CTA */}
        <AnimatedSection animation="fade-up" className="mt-20">
          <div className="bg-card border border-border rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
            <div className="relative z-10">
              <Github className="w-16 h-16 mx-auto mb-6 text-muted-foreground" />
              <h2 className="text-2xl md:text-4xl font-bold mb-4">
                Want to see more?
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
                Check out my GitHub profile for more projects and open-source contributions
              </p>
              <Link
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background font-medium rounded-full transition-all duration-300 hover:bg-foreground/90"
              >
                <Github className="w-5 h-5" />
                View GitHub Profile
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  )
}
