import {
  Briefcase,
  GraduationCap,
  Award,
  MapPin,
  Calendar,
  ArrowUpRight,
} from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import Link from "next/link";

const experiences = [
  {
    title: "Desarrollador Full Stack Senior",
    company: "Tech Solutions Inc.",
    location: "Remoto",
    period: "2023 - Presente",
    description:
      "Liderando el desarrollo de aplicaciones web empresariales usando React, Next.js y Node.js. Implementé arquitectura de microservicios y mejoré el rendimiento de la aplicación en un 40%.",
    responsibilities: [
      "Lideré un equipo de 5 desarrolladores en múltiples proyectos de alto impacto",
      "Arquitecté e implementé microservicios usando Node.js y Docker",
      "Implementé pipelines CI/CD reduciendo el tiempo de despliegue en un 60%",
      "Optimicé consultas de base de datos mejorando los tiempos de respuesta en un 50%",
    ],
  },
  {
    title: "Desarrollador Full Stack",
    company: "Digital Agency Pro",
    location: "Buenos Aires, Argentina",
    period: "2022 - 2023",
    description:
      "Desarrollé aplicaciones web responsivas para varios clientes de diferentes industrias. Enfocado en crear interfaces pixel-perfect y experiencias de usuario fluidas.",
    responsibilities: [
      "Construí más de 15 sitios web para clientes usando React y Tailwind CSS",
      "Integré sistemas de pago (Stripe, MercadoPago) para e-commerce",
      "Colaboré con diseñadores para implementar diseños UI/UX complejos",
      "Mantuve y mejoré bases de código existentes",
    ],
  },
  {
    title: "Desarrollador Web Junior",
    company: "StartupX",
    location: "Santa Fe, Argentina",
    period: "2021 - 2022",
    description:
      "Comencé mi camino profesional construyendo aplicaciones web y aprendiendo las mejores prácticas de la industria en un entorno ágil.",
    responsibilities: [
      "Desarrollé funcionalidades frontend usando React y JavaScript",
      "Participé en daily standups y revisiones de código",
      "Aprendí metodologías ágiles y control de versiones con Git",
      "Corregí bugs y mejoré la estabilidad de la aplicación",
    ],
  },
];

const education = [
  {
    title: "Licenciatura en Ciencias de la Computación",
    institution: "Universidad Nacional del Litoral",
    period: "2019 - 2023",
    description:
      "Estudié fundamentos de ciencias de la computación, algoritmos, estructuras de datos, principios de ingeniería de software y matemáticas avanzadas.",
  },
  {
    title: "Bootcamp de Desarrollo Full Stack",
    institution: "Platzi Academy",
    period: "2021",
    description:
      "Bootcamp intensivo de 6 meses cubriendo tecnologías modernas de desarrollo web incluyendo React, Node.js, bases de datos y despliegue en la nube.",
  },
];

const certifications = [
  {
    title: "AWS Certified Developer",
    issuer: "Amazon Web Services",
    year: "2023",
    credential: "AWS-DEV-2023",
  },
  {
    title: "Meta Frontend Developer",
    issuer: "Meta (Coursera)",
    year: "2022",
    credential: "META-FE-2022",
  },
  {
    title: "Algoritmos y Estructuras de Datos en JavaScript",
    issuer: "freeCodeCamp",
    year: "2021",
    credential: "FCC-JS-2021",
  },
  {
    title: "Desarrollador Backend con Node.js",
    issuer: "The Odin Project",
    year: "2021",
    credential: "TOP-NODE-2021",
  },
];

export default function ExperiencePage() {
  return (
    <div className="pt-28 pb-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedSection animation="fade-up" className="text-center mb-20">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">
            Mi Trayectoria
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mt-4">
            MI <span className="gradient-text">EXPERIENCIA</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mt-6 text-pretty">
            Mi trayectoria profesional y formación académica
          </p>
        </AnimatedSection>

        {/* Work Experience */}
        <div className="mb-24">
          <AnimatedSection animation="fade-up">
            <div className="flex items-center gap-4 mb-12">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
                <Briefcase className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold">
                  Experiencia Laboral
                </h2>
                <p className="text-muted-foreground">Dónde he trabajado</p>
              </div>
            </div>
          </AnimatedSection>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-border" />

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <AnimatedSection
                  key={index}
                  animation="fade-left"
                  delay={index * 150}
                >
                  <div className="relative pl-8 md:pl-20">
                    {/* Timeline Dot */}
                    <div className="absolute left-0 md:left-8 top-0 w-4 h-4 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background" />

                    <div className="bg-card border border-border rounded-2xl p-6 md:p-8 card-hover">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                        <div>
                          <span className="inline-flex items-center gap-2 text-sm text-primary font-medium mb-2">
                            <Calendar className="w-4 h-4" />
                            {exp.period}
                          </span>
                          <h3 className="text-xl md:text-2xl font-bold">
                            {exp.title}
                          </h3>
                          <div className="flex items-center gap-2 text-muted-foreground mt-1">
                            <span className="font-medium text-foreground">
                              {exp.company}
                            </span>
                            <span>•</span>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {exp.location}
                            </div>
                          </div>
                        </div>
                      </div>

                      <p className="text-muted-foreground mb-6">
                        {exp.description}
                      </p>

                      <div className="space-y-2">
                        {exp.responsibilities.map((resp, respIndex) => (
                          <div
                            key={respIndex}
                            className="flex items-start gap-3 text-sm"
                          >
                            <ArrowUpRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground">
                              {resp}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>

        {/* Education & Certifications Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <AnimatedSection animation="fade-up">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <GraduationCap className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold">Educación</h2>
                  <p className="text-muted-foreground">Dónde estudié</p>
                </div>
              </div>
            </AnimatedSection>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <AnimatedSection
                  key={index}
                  animation="fade-up"
                  delay={index * 100}
                >
                  <div className="bg-card border border-border rounded-2xl p-6 card-hover">
                    <span className="inline-flex items-center gap-2 text-sm text-primary font-medium mb-3">
                      <Calendar className="w-4 h-4" />
                      {edu.period}
                    </span>
                    <h3 className="text-xl font-bold mb-1">{edu.title}</h3>
                    <p className="text-muted-foreground mb-3">
                      {edu.institution}
                    </p>
                    <p className="text-muted-foreground text-sm">
                      {edu.description}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <AnimatedSection animation="fade-up">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <Award className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold">
                    Certificaciones
                  </h2>
                  <p className="text-muted-foreground">Lo que he obtenido</p>
                </div>
              </div>
            </AnimatedSection>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map((cert, index) => (
                <AnimatedSection
                  key={index}
                  animation="fade-up"
                  delay={index * 100}
                >
                  <div className="bg-card border border-border rounded-2xl p-6 text-center card-hover group">
                    <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                      <Award className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-bold mb-1">{cert.title}</h3>
                    <p className="text-muted-foreground text-sm mb-2">
                      {cert.issuer}
                    </p>
                    <span className="text-primary text-sm font-medium">
                      {cert.year}
                    </span>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <AnimatedSection animation="fade-up" className="mt-20">
          <div className="bg-card border border-border rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
            <div className="relative z-10">
              <h2 className="text-2xl md:text-4xl font-bold mb-4">
                ¿Querés trabajar juntos?
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
                Siempre estoy abierto a nuevas oportunidades y proyectos
                emocionantes
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full transition-all duration-300 hover:bg-primary/90 glow-primary-hover"
              >
                Contáctame
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
