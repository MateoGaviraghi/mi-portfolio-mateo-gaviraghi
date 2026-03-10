import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github, ExternalLink, Filter } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";

const projects = [
  {
    number: "01",
    title: "Plataforma E-Commerce",
    category: "FULL STACK",
    description:
      "Una solución e-commerce completa con gestión de productos, carrito de compras, integración de pagos con Stripe y panel de administración. Construida con Next.js, PostgreSQL y Prisma.",
    technologies: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Stripe",
      "Tailwind CSS",
    ],
    image: "/images/project-1.jpg",
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
  },
  {
    number: "02",
    title: "Dashboard de Analítica",
    category: "WEB APP",
    description:
      "Plataforma de visualización de datos en tiempo real con gráficos interactivos, informes personalizados y funcionalidad de exportación. Procesa millones de puntos de datos eficientemente.",
    technologies: ["React", "D3.js", "Node.js", "MongoDB"],
    image: "/images/project-2.jpg",
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    number: "03",
    title: "App de Gestión de Tareas",
    category: "MOBILE APP",
    description:
      "Herramienta colaborativa de gestión de proyectos con actualizaciones en tiempo real, funciones de colaboración en equipo, drag-and-drop y seguimiento de progreso.",
    technologies: ["React Native", "Firebase", "Redux", "TypeScript"],
    image: "/images/project-3.jpg",
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    number: "04",
    title: "Chat en Tiempo Real",
    category: "BACKEND",
    description:
      "Aplicación de mensajería basada en WebSocket con chats privados y grupales, compartición de archivos y cifrado de extremo a extremo. Maneja miles de conexiones simultáneas.",
    technologies: ["Node.js", "Socket.io", "Redis", "PostgreSQL"],
    image: "/images/project-4.jpg",
    github: "https://github.com",
    live: null,
  },
  {
    number: "05",
    title: "Servicio API Gateway",
    category: "MICROSERVICES",
    description:
      "Un API gateway de alto rendimiento que maneja autenticación, limitación de tasa, enrutamiento de solicitudes y balanceo de carga para arquitectura de microservicios.",
    technologies: ["Node.js", "Express", "Redis", "Docker", "Kubernetes"],
    image: "/images/project-5.jpg",
    github: "https://github.com",
    live: null,
  },
  {
    number: "06",
    title: "Sitio Web Portfolio",
    category: "FRONTEND",
    description:
      "Sitio web portfolio moderno con animaciones, tema oscuro y diseño responsivo. Construido con atención al rendimiento y la accesibilidad.",
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
    image: "/images/project-6.jpg",
    github: "https://github.com",
    live: "https://example.com",
  },
];

const categories = [
  "Todos",
  "FULL STACK",
  "WEB APP",
  "MOBILE APP",
  "BACKEND",
  "FRONTEND",
  "MICROSERVICES",
];

export default function ProjectsPage() {
  return (
    <div className="pt-28 pb-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedSection animation="fade-up" className="text-center mb-12">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">
            Portafolio
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mt-4">
            MIS <span className="gradient-text">PROYECTOS</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mt-6 text-pretty">
            Una selección de proyectos en los que he trabajado, mostrando mis
            habilidades en desarrollo full stack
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
                <div
                  className={`p-6 md:p-8 ${project.featured ? "flex flex-col justify-center" : ""}`}
                >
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
                        Código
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
                        Demo en Vivo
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
                ¿Querés ver más?
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
                Mirá mi perfil de GitHub para más proyectos y contribuciones
                open-source
              </p>
              <Link
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background font-medium rounded-full transition-all duration-300 hover:bg-foreground/90"
              >
                <Github className="w-5 h-5" />
                Ver Perfil de GitHub
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
