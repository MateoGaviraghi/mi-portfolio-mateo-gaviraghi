import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  Cloud,
  Palette,
  Play,
  Github,
  ExternalLink,
} from "lucide-react";
import { SkillsMarquee } from "@/components/skills-marquee";
import { AnimatedSection } from "@/components/animated-section";

const services = [
  {
    number: "01",
    title: "DESARROLLO FRONTEND",
    description:
      "Construyendo interfaces de usuario modernas, responsivas e interactivas usando React, Next.js y tecnologías web de vanguardia.",
    icon: Palette,
  },
  {
    number: "02",
    title: "DESARROLLO BACKEND",
    description:
      "Creando aplicaciones del lado del servidor robustas, APIs RESTful y arquitecturas escalables con Node.js y Python.",
    icon: Code2,
  },
  {
    number: "03",
    title: "DISEÑO DE BASES DE DATOS",
    description:
      "Diseñando esquemas de bases de datos eficientes, optimizando consultas con PostgreSQL, MongoDB y Redis.",
    icon: Database,
  },
  {
    number: "04",
    title: "CLOUD & DEVOPS",
    description:
      "Desplegando aplicaciones en AWS, Azure con pipelines CI/CD, Docker e infraestructura como código.",
    icon: Cloud,
  },
];

const featuredProjects = [
  {
    title: "Plataforma E-Commerce",
    category: "FULL STACK",
    description:
      "Tienda online completa con integración de pagos, inventario en tiempo real y panel de administración",
    image: "/images/project-1.jpg",
    technologies: ["Next.js", "Stripe", "PostgreSQL", "Prisma"],
  },
  {
    title: "Dashboard de Analítica",
    category: "WEB APP",
    description:
      "Plataforma de visualización de datos en tiempo real con gráficos interactivos e informes",
    image: "/images/project-2.jpg",
    technologies: ["React", "D3.js", "Node.js", "MongoDB"],
  },
  {
    title: "Gestión de Tareas",
    category: "MOBILE APP",
    description:
      "Herramienta colaborativa de gestión de proyectos con actualizaciones en tiempo real",
    image: "/images/project-3.jpg",
    technologies: ["React Native", "Firebase", "Redux"],
  },
  {
    title: "Chat en Tiempo Real",
    category: "BACKEND",
    description:
      "Aplicación de mensajería basada en WebSocket con cifrado de extremo a extremo",
    image: "/images/project-4.jpg",
    technologies: ["Node.js", "Socket.io", "Redis"],
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 lg:px-8 overflow-hidden pt-20">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="circle-decoration w-4 h-4 top-1/4 left-[10%] animate-float"
            style={{ animationDelay: "0s" }}
          />
          <div
            className="circle-decoration w-6 h-6 top-1/3 right-[15%] animate-float"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="circle-decoration w-3 h-3 bottom-1/4 left-[20%] animate-float"
            style={{ animationDelay: "2s" }}
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="flex flex-col items-center text-center">
            {/* Profile Image */}
            <AnimatedSection animation="scale" className="relative mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/30 rounded-full blur-xl animate-pulse-ring" />
                <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-2 border-primary/50 p-1 bg-card">
                  <Image
                    src="/images/profile.jpg"
                    alt="Mateo Gaviraghi"
                    fill
                    className="object-cover rounded-full"
                    priority
                  />
                </div>
              </div>
            </AnimatedSection>

            {/* Main Heading */}
            <AnimatedSection animation="fade-up" delay={100}>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none">
                DESARROLLADOR
                <br />
                <span className="gradient-text">FULL STACK</span>
              </h1>
            </AnimatedSection>

            {/* Description */}
            <AnimatedSection animation="fade-up" delay={200}>
              <p className="mt-8 text-muted-foreground text-lg md:text-xl max-w-2xl leading-relaxed">
                Hola, soy{" "}
                <span className="text-foreground font-medium">
                  Mateo Gaviraghi
                </span>
                , un apasionado Desarrollador Full Stack de{" "}
                <span className="text-foreground font-medium">
                  Santa Fe, Argentina
                </span>
                , dedicado a crear experiencias digitales excepcionales.
              </p>
            </AnimatedSection>

            {/* CTA Buttons */}
            <AnimatedSection animation="fade-up" delay={300}>
              <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full transition-all duration-300 hover:bg-primary/90 glow-primary-hover"
                >
                  Contáctame
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 px-8 py-4 bg-secondary text-foreground font-medium rounded-full transition-all duration-300 hover:bg-secondary/80 border border-border"
                >
                  <Play className="w-4 h-4" />
                  Ver Proyectos
                </Link>
              </div>
            </AnimatedSection>

            {/* Stats */}
            <AnimatedSection animation="fade-up" delay={400}>
              <div className="mt-16 flex items-center gap-8 md:gap-16">
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary">
                    4+
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    Años de Experiencia
                  </div>
                </div>
                <div className="w-px h-12 bg-border" />
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary">
                    50+
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    Proyectos Completados
                  </div>
                </div>
                <div className="w-px h-12 bg-border" />
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary">
                    30+
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    Clientes Satisfechos
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-primary rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Skills Marquee */}
      <SkillsMarquee />

      {/* Services Section */}
      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-16">
              <span className="text-primary text-sm font-medium tracking-wider uppercase">
                Lo Que Hago
              </span>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight mt-4">
                SERVICIOS
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <AnimatedSection
                  key={service.number}
                  animation="fade-up"
                  delay={index * 100}
                >
                  <div className="group relative bg-card rounded-xl p-8 border border-border hover:border-primary/50 transition-all duration-500 card-hover overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="flex items-start justify-between mb-8 relative z-10">
                      <span className="inline-flex items-center justify-center w-10 h-7 text-sm font-bold bg-primary text-primary-foreground rounded">
                        {service.number}
                      </span>
                      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-secondary group-hover:bg-primary transition-colors duration-300">
                        <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary-foreground transition-colors duration-300" />
                      </div>
                    </div>

                    <div className="mb-6 relative z-10">
                      <Icon className="w-10 h-10 text-primary" />
                    </div>

                    <div className="relative z-10">
                      <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="absolute -bottom-20 -right-20 w-40 h-40 rounded-full bg-primary/5 group-hover:bg-primary/10 transition-colors duration-500" />
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-24 px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection animation="fade-up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div>
                <span className="text-primary text-sm font-medium tracking-wider uppercase">
                  Portafolio
                </span>
                <h2 className="text-4xl md:text-6xl font-bold tracking-tight mt-4">
                  PROYECTOS DESTACADOS
                </h2>
              </div>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
              >
                Ver Todos los Proyectos
                <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((project, index) => (
              <AnimatedSection
                key={project.title}
                animation="fade-up"
                delay={index * 100}
              >
                <div className="group relative bg-card rounded-xl overflow-hidden border border-border card-hover">
                  <div className="absolute top-4 right-4 z-10">
                    <span className="px-3 py-1 text-xs font-medium bg-background/80 backdrop-blur-sm rounded-full text-foreground border border-border/50">
                      {project.category}
                    </span>
                  </div>

                  <div className="img-hover-zoom aspect-[16/10] relative">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs font-medium bg-secondary rounded text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 pt-4 border-t border-border">
                      <span className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                        <Github className="w-4 h-4" />
                        Código
                      </span>
                      <span className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors cursor-pointer">
                        <ExternalLink className="w-4 h-4" />
                        Demo en Vivo
                      </span>
                      <ArrowUpRight className="w-5 h-5 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <AnimatedSection animation="scale">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">
              Iniciar un Proyecto
            </span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mt-4 mb-6">
              TRABAJEMOS <span className="gradient-text">JUNTOS</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
              ¿Buscás un desarrollador que pueda dar vida a tus ideas? Creemos
              algo increíble juntos.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 px-10 py-5 bg-primary text-primary-foreground text-lg font-medium rounded-full transition-all duration-300 hover:bg-primary/90 glow-primary-hover"
            >
              Iniciar un Proyecto
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
