import { Briefcase, GraduationCap, Award, MapPin, Calendar, ArrowUpRight } from "lucide-react"
import { AnimatedSection } from "@/components/animated-section"
import Link from "next/link"

const experiences = [
  {
    title: "Senior Full Stack Developer",
    company: "Tech Solutions Inc.",
    location: "Remote",
    period: "2023 - Present",
    description: "Leading development of enterprise web applications using React, Next.js, and Node.js. Implemented microservices architecture and improved application performance by 40%.",
    responsibilities: [
      "Led a team of 5 developers on multiple high-impact projects",
      "Architected and implemented microservices using Node.js and Docker",
      "Implemented CI/CD pipelines reducing deployment time by 60%",
      "Optimized database queries improving response times by 50%",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Digital Agency Pro",
    location: "Buenos Aires, Argentina",
    period: "2022 - 2023",
    description: "Developed responsive web applications for various clients across different industries. Focused on creating pixel-perfect UIs and seamless user experiences.",
    responsibilities: [
      "Built 15+ client websites using React and Tailwind CSS",
      "Integrated payment systems (Stripe, MercadoPago) for e-commerce",
      "Collaborated with designers to implement complex UI/UX designs",
      "Maintained and improved existing codebases",
    ],
  },
  {
    title: "Junior Web Developer",
    company: "StartupX",
    location: "Santa Fe, Argentina",
    period: "2021 - 2022",
    description: "Started my professional journey building web applications and learning industry best practices in an agile environment.",
    responsibilities: [
      "Developed frontend features using React and JavaScript",
      "Participated in daily standups and code reviews",
      "Learned agile methodologies and version control with Git",
      "Fixed bugs and improved application stability",
    ],
  },
]

const education = [
  {
    title: "Computer Science Degree",
    institution: "Universidad Nacional del Litoral",
    period: "2019 - 2023",
    description: "Studied computer science fundamentals, algorithms, data structures, software engineering principles, and advanced mathematics.",
  },
  {
    title: "Full Stack Development Bootcamp",
    institution: "Platzi Academy",
    period: "2021",
    description: "Intensive 6-month bootcamp covering modern web development technologies including React, Node.js, databases, and cloud deployment.",
  },
]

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
    title: "JavaScript Algorithms & Data Structures",
    issuer: "freeCodeCamp",
    year: "2021",
    credential: "FCC-JS-2021",
  },
  {
    title: "Node.js Backend Developer",
    issuer: "The Odin Project",
    year: "2021",
    credential: "TOP-NODE-2021",
  },
]

export default function ExperiencePage() {
  return (
    <div className="pt-28 pb-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedSection animation="fade-up" className="text-center mb-20">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">My Journey</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mt-4">
            MY <span className="gradient-text">EXPERIENCE</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mt-6 text-pretty">
            My professional journey and educational background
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
                <h2 className="text-2xl md:text-3xl font-bold">Work Experience</h2>
                <p className="text-muted-foreground">Where I've worked</p>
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
                          <h3 className="text-xl md:text-2xl font-bold">{exp.title}</h3>
                          <div className="flex items-center gap-2 text-muted-foreground mt-1">
                            <span className="font-medium text-foreground">{exp.company}</span>
                            <span>•</span>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {exp.location}
                            </div>
                          </div>
                        </div>
                      </div>

                      <p className="text-muted-foreground mb-6">{exp.description}</p>

                      <div className="space-y-2">
                        {exp.responsibilities.map((resp, respIndex) => (
                          <div
                            key={respIndex}
                            className="flex items-start gap-3 text-sm"
                          >
                            <ArrowUpRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground">{resp}</span>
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
                  <h2 className="text-2xl md:text-3xl font-bold">Education</h2>
                  <p className="text-muted-foreground">Where I studied</p>
                </div>
              </div>
            </AnimatedSection>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <AnimatedSection key={index} animation="fade-up" delay={index * 100}>
                  <div className="bg-card border border-border rounded-2xl p-6 card-hover">
                    <span className="inline-flex items-center gap-2 text-sm text-primary font-medium mb-3">
                      <Calendar className="w-4 h-4" />
                      {edu.period}
                    </span>
                    <h3 className="text-xl font-bold mb-1">{edu.title}</h3>
                    <p className="text-muted-foreground mb-3">{edu.institution}</p>
                    <p className="text-muted-foreground text-sm">{edu.description}</p>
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
                  <h2 className="text-2xl md:text-3xl font-bold">Certifications</h2>
                  <p className="text-muted-foreground">What I've earned</p>
                </div>
              </div>
            </AnimatedSection>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map((cert, index) => (
                <AnimatedSection key={index} animation="fade-up" delay={index * 100}>
                  <div className="bg-card border border-border rounded-2xl p-6 text-center card-hover group">
                    <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                      <Award className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-bold mb-1">{cert.title}</h3>
                    <p className="text-muted-foreground text-sm mb-2">{cert.issuer}</p>
                    <span className="text-primary text-sm font-medium">{cert.year}</span>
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
                Want to work together?
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
                I'm always open to new opportunities and exciting projects
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full transition-all duration-300 hover:bg-primary/90 glow-primary-hover"
              >
                Get In Touch
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  )
}
