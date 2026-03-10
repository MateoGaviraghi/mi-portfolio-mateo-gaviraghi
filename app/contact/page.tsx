"use client";

import { useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  Github,
  Linkedin,
  Twitter,
  Send,
  ArrowRight,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "mateo.gaviraghi@email.com",
    href: "mailto:mateo.gaviraghi@email.com",
  },
  {
    icon: MapPin,
    label: "Ubicación",
    value: "Santa Fe, Argentina",
    href: null,
  },
  {
    icon: Phone,
    label: "Teléfono",
    value: "+54 342 XXX XXXX",
    href: "tel:+54342XXXXXXX",
  },
];

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com",
    username: "@mateogaviraghi",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com",
    username: "Mateo Gaviraghi",
  },
  {
    icon: Twitter,
    label: "Twitter",
    href: "https://twitter.com",
    username: "@mateogaviraghi",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="pt-28 pb-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedSection animation="fade-up" className="text-center mb-20">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">
            Contacto
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mt-4">
            PONETE EN <span className="gradient-text">CONTACTO</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mt-6 text-pretty">
            ¿Tenés un proyecto en mente? Trabajemos juntos para dar vida a tus
            ideas.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            <AnimatedSection animation="fade-right">
              <h2 className="text-2xl font-bold mb-6">
                Información de Contacto
              </h2>
              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <div
                      key={info.label}
                      className="flex items-center gap-4 bg-card border border-border rounded-xl p-5 card-hover"
                    >
                      <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          {info.label}
                        </p>
                        {info.href ? (
                          <a
                            href={info.href}
                            className="font-medium hover:text-primary transition-colors"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="font-medium">{info.value}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </AnimatedSection>

            {/* Social Links */}
            <AnimatedSection animation="fade-right" delay={100}>
              <h2 className="text-2xl font-bold mb-6">Sígueme</h2>
              <div className="space-y-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 bg-card border border-border rounded-xl p-4 hover:border-primary/50 transition-all duration-300 group"
                    >
                      <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
                        <Icon className="w-5 h-5 group-hover:text-primary transition-colors duration-300" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{social.label}</p>
                        <p className="text-sm text-muted-foreground">
                          {social.username}
                        </p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-primary transition-all duration-300" />
                    </a>
                  );
                })}
              </div>
            </AnimatedSection>

            {/* Availability Card */}
            <AnimatedSection animation="fade-right" delay={200}>
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="relative">
                    <div className="w-3 h-3 bg-green-500 rounded-full" />
                    <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping" />
                  </div>
                  <span className="font-medium">Disponible para Trabajar</span>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  Actualmente estoy abierto a proyectos freelance y
                  oportunidades de tiempo completo.
                </p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>Tiempo de respuesta: ~24 horas</span>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Contact Form */}
          <AnimatedSection animation="fade-left" className="lg:col-span-3">
            <div className="bg-card border border-border rounded-2xl p-8 md:p-10">
              <h2 className="text-2xl font-bold mb-2">Enviá un Mensaje</h2>
              <p className="text-muted-foreground mb-8">
                Completá el formulario y te responderé pronto.
              </p>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">¡Mensaje Enviado!</h3>
                  <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
                    Gracias por contactarme. Revisaré tu mensaje y te responderé
                    dentro de las 24 horas.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-foreground font-medium rounded-full hover:bg-secondary/80 transition-colors"
                  >
                    Enviar Otro Mensaje
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="relative">
                      <label
                        htmlFor="name"
                        className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                          focusedField === "name" || formData.name
                            ? "-top-2.5 text-xs bg-card px-2 text-primary"
                            : "top-4 text-muted-foreground"
                        }`}
                      >
                        Tu Nombre
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        onFocus={() => setFocusedField("name")}
                        onBlur={() => setFocusedField(null)}
                        required
                        className="w-full bg-secondary border border-border rounded-xl px-4 py-4 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <div className="relative">
                      <label
                        htmlFor="email"
                        className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                          focusedField === "email" || formData.email
                            ? "-top-2.5 text-xs bg-card px-2 text-primary"
                            : "top-4 text-muted-foreground"
                        }`}
                      >
                        Tu Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        onFocus={() => setFocusedField("email")}
                        onBlur={() => setFocusedField(null)}
                        required
                        className="w-full bg-secondary border border-border rounded-xl px-4 py-4 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <label
                      htmlFor="subject"
                      className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                        focusedField === "subject" || formData.subject
                          ? "-top-2.5 text-xs bg-card px-2 text-primary"
                          : "top-4 text-muted-foreground"
                      }`}
                    >
                      Asunto
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("subject")}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="w-full bg-secondary border border-border rounded-xl px-4 py-4 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div className="relative">
                    <label
                      htmlFor="message"
                      className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                        focusedField === "message" || formData.message
                          ? "-top-2.5 text-xs bg-card px-2 text-primary"
                          : "top-4 text-muted-foreground"
                      }`}
                    >
                      Tu Mensaje
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("message")}
                      onBlur={() => setFocusedField(null)}
                      required
                      rows={5}
                      className="w-full bg-secondary border border-border rounded-xl px-4 py-4 focus:outline-none focus:border-primary transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-medium rounded-xl transition-all duration-300 hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed glow-primary-hover"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        Enviar Mensaje
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
