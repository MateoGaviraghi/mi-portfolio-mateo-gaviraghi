import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Calendar,
  Download,
  ArrowRight,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";

const stats = [
  { label: "Años de Experiencia", value: "4+" },
  { label: "Proyectos Completados", value: "50+" },
  { label: "Tecnologías", value: "20+" },
  { label: "Clientes Satisfechos", value: "30+" },
];

const timeline = [
  {
    year: "2024",
    title: "Desarrollador Full Stack Senior",
    description: "Liderando proyectos complejos de aplicaciones web",
  },
  {
    year: "2022",
    title: "Desarrollador Full Stack",
    description: "Construyendo soluciones web escalables",
  },
  {
    year: "2020",
    title: "Inicio del Camino en Programación",
    description: "Comencé a aprender desarrollo web",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-28 pb-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedSection animation="fade-up" className="text-center mb-20">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">
            Conóceme
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mt-4">
            SOBRE <span className="gradient-text">MÍ</span>
          </h1>
        </AnimatedSection>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Profile Image */}
          <AnimatedSection animation="fade-right" className="lg:col-span-5">
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-border">
                <Image
                  src="/images/profile.jpg"
                  alt="Mateo Gaviraghi"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              </div>

              {/* Floating Card */}
              <div className="absolute -bottom-6 -right-6 bg-card border border-border rounded-xl p-4 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold">Santa Fe</p>
                    <p className="text-sm text-muted-foreground">Argentina</p>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border border-primary/20 rounded-2xl" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-primary/10 rounded-full" />
            </div>
          </AnimatedSection>

          {/* Bio Content */}
          <div className="lg:col-span-7 space-y-8">
            <AnimatedSection animation="fade-left" delay={100}>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4">
                <Sparkles className="w-4 h-4" />
                Desarrollador Full Stack
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Construyo experiencias digitales que generan impacto
              </h2>
            </AnimatedSection>

            <AnimatedSection animation="fade-left" delay={200}>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Soy{" "}
                <span className="text-foreground font-medium">
                  Mateo Gaviraghi
                </span>
                , un apasionado Desarrollador Full Stack de Santa Fe, Argentina.
                Mi camino en la programación comenzó con curiosidad y evolucionó
                hacia una carrera dedicada a construir aplicaciones web que
                marcan la diferencia.
              </p>
            </AnimatedSection>

            <AnimatedSection animation="fade-left" delay={300}>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Me especializo en crear soluciones web completas, desde
                interfaces frontend elegantes hasta sistemas backend robustos.
                Mi enfoque combina experiencia técnica con resolución creativa
                de problemas para entregar resultados excepcionales que superan
                las expectativas.
              </p>
            </AnimatedSection>

            <AnimatedSection animation="fade-left" delay={400}>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Cuando no estoy programando, me encontrarás explorando nuevas
                tecnologías, contribuyendo a proyectos open-source, o
                disfrutando tiempo con amigos y familia mientras planeo mi
                próximo gran proyecto.
              </p>
            </AnimatedSection>

            {/* CTA Buttons */}
            <AnimatedSection animation="fade-left" delay={500}>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-full transition-all duration-300 hover:bg-primary/90"
                >
                  Hablemos
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="#"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-foreground font-medium rounded-full transition-all duration-300 hover:bg-secondary/80 border border-border"
                >
                  <Download className="w-4 h-4" />
                  Descargar CV
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Stats */}
        <AnimatedSection animation="fade-up" delay={200} className="mt-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="bg-card border border-border rounded-xl p-6 text-center card-hover"
              >
                <span className="text-4xl md:text-5xl font-bold gradient-text">
                  {stat.value}
                </span>
                <p className="text-muted-foreground text-sm mt-2">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Timeline */}
        <div className="mt-24">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-16">
              <span className="text-primary text-sm font-medium tracking-wider uppercase">
                Trayectoria
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mt-4">
                MI CAMINO
              </h2>
            </div>
          </AnimatedSection>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

            {timeline.map((item, index) => (
              <AnimatedSection
                key={item.year}
                animation={index % 2 === 0 ? "fade-right" : "fade-left"}
                delay={index * 150}
                className="relative mb-12 last:mb-0"
              >
                <div
                  className={`flex items-center gap-8 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div
                    className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"} pl-8 md:pl-0`}
                  >
                    <div className="bg-card border border-border rounded-xl p-6 card-hover">
                      <span className="text-primary font-bold text-lg">
                        {item.year}
                      </span>
                      <h3 className="text-xl font-bold mt-2">{item.title}</h3>
                      <p className="text-muted-foreground mt-2">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-primary rounded-full md:-translate-x-1/2 ring-4 ring-background" />
                  <div className="flex-1 hidden md:block" />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* Philosophy */}
        <AnimatedSection animation="fade-up" className="mt-24">
          <div className="bg-card border border-border rounded-2xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />

            <div className="text-center mb-12 relative z-10">
              <span className="text-primary text-sm font-medium tracking-wider uppercase">
                Principios
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mt-4">
                MI FILOSOFÍA
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              <div className="text-center group">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-xl font-bold mb-3">Calidad Primero</h4>
                <p className="text-muted-foreground">
                  Creo en escribir código limpio y mantenible que resista el
                  paso del tiempo y escale con tu negocio.
                </p>
              </div>
              <div className="text-center group">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                  <Sparkles className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-xl font-bold mb-3">
                  Centrado en el Usuario
                </h4>
                <p className="text-muted-foreground">
                  Cada decisión que tomo está guiada por la experiencia del
                  usuario final, asegurando interacciones intuitivas y
                  agradables.
                </p>
              </div>
              <div className="text-center group">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-xl font-bold mb-3">Crecimiento Continuo</h4>
                <p className="text-muted-foreground">
                  La tecnología evoluciona, y yo también. Siempre aprendiendo
                  nuevas habilidades y mejorando mi oficio.
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
