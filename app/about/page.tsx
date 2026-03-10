import Image from "next/image"
import Link from "next/link"
import { MapPin, Calendar, Download, ArrowRight, Sparkles, Target, Zap } from "lucide-react"
import { AnimatedSection } from "@/components/animated-section"

const stats = [
  { label: "Years Experience", value: "4+" },
  { label: "Projects Completed", value: "50+" },
  { label: "Technologies", value: "20+" },
  { label: "Happy Clients", value: "30+" },
]

const timeline = [
  {
    year: "2024",
    title: "Senior Full Stack Developer",
    description: "Leading complex web application projects",
  },
  {
    year: "2022",
    title: "Full Stack Developer",
    description: "Building scalable web solutions",
  },
  {
    year: "2020",
    title: "Started Coding Journey",
    description: "Began learning web development",
  },
]

export default function AboutPage() {
  return (
    <div className="pt-28 pb-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedSection animation="fade-up" className="text-center mb-20">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Get to know me</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mt-4">
            ABOUT <span className="gradient-text">ME</span>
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
                Full Stack Developer
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                I build digital experiences that make an impact
              </h2>
            </AnimatedSection>

            <AnimatedSection animation="fade-left" delay={200}>
              <p className="text-muted-foreground text-lg leading-relaxed">
                I'm <span className="text-foreground font-medium">Mateo Gaviraghi</span>, a passionate Full Stack Developer 
                based in Santa Fe, Argentina. My journey in programming started with curiosity and has evolved 
                into a dedicated career building web applications that make a difference.
              </p>
            </AnimatedSection>

            <AnimatedSection animation="fade-left" delay={300}>
              <p className="text-muted-foreground text-lg leading-relaxed">
                I specialize in creating complete web solutions, from elegant frontend interfaces to robust 
                backend systems. My approach combines technical expertise with creative problem-solving 
                to deliver exceptional results that exceed expectations.
              </p>
            </AnimatedSection>

            <AnimatedSection animation="fade-left" delay={400}>
              <p className="text-muted-foreground text-lg leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source 
                projects, or enjoying time with friends and family while planning my next big project.
              </p>
            </AnimatedSection>

            {/* CTA Buttons */}
            <AnimatedSection animation="fade-left" delay={500}>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-full transition-all duration-300 hover:bg-primary/90"
                >
                  Let's Talk
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="#"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-foreground font-medium rounded-full transition-all duration-300 hover:bg-secondary/80 border border-border"
                >
                  <Download className="w-4 h-4" />
                  Download CV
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
                <p className="text-muted-foreground text-sm mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Timeline */}
        <div className="mt-24">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-16">
              <span className="text-primary text-sm font-medium tracking-wider uppercase">Career Path</span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mt-4">MY JOURNEY</h2>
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
                <div className={`flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} pl-8 md:pl-0`}>
                    <div className="bg-card border border-border rounded-xl p-6 card-hover">
                      <span className="text-primary font-bold text-lg">{item.year}</span>
                      <h3 className="text-xl font-bold mt-2">{item.title}</h3>
                      <p className="text-muted-foreground mt-2">{item.description}</p>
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
              <span className="text-primary text-sm font-medium tracking-wider uppercase">Principles</span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mt-4">MY PHILOSOPHY</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              <div className="text-center group">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-xl font-bold mb-3">Quality First</h4>
                <p className="text-muted-foreground">
                  I believe in writing clean, maintainable code that stands the test of time and scales with your business.
                </p>
              </div>
              <div className="text-center group">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                  <Sparkles className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-xl font-bold mb-3">User-Centric</h4>
                <p className="text-muted-foreground">
                  Every decision I make is guided by the end user's experience, ensuring intuitive and delightful interactions.
                </p>
              </div>
              <div className="text-center group">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-xl font-bold mb-3">Continuous Growth</h4>
                <p className="text-muted-foreground">
                  Technology evolves, and so do I. Always learning new skills and improving my craft.
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  )
}
