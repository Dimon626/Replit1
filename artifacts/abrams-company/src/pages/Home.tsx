import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Leaf, Shield, HeartHandshake, Phone, Mail, MapPin, Menu, X } from 'lucide-react';

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Noise Texture for Organic Feel */}
      <div 
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.03] mix-blend-overlay"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      ></div>

      {/* Top Header Bar */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-10 py-5 bg-background/80 backdrop-blur-sm border-b border-border/40"
      >
        {/* Hamburger Button */}
        <button
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Menü öffnen"
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary/10 text-foreground/70 hover:text-primary transition-all duration-300"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Company Name centered in header */}
        <h1 className="font-serif text-xl md:text-2xl tracking-tight text-foreground absolute left-1/2 -translate-x-1/2">
          Abrams <span className="text-primary italic font-light">Company</span>
        </h1>
      </motion.header>

      {/* Slide-down Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-30 bg-foreground/10 backdrop-blur-[2px]"
              onClick={() => setMenuOpen(false)}
            />
            {/* Menu Panel */}
            <motion.nav
              key="menu"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-[69px] left-0 right-0 z-35 bg-background/95 backdrop-blur-md border-b border-border shadow-sm px-6 md:px-10 py-8 flex flex-col gap-6"
              style={{ zIndex: 39 }}
            >
              {[
                { href: '#ueber-uns', label: 'Über uns' },
                { href: '#leistungen', label: 'Leistungen' },
                { href: '#kontakt', label: 'Kontakt' },
              ].map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setMenuOpen(false)}
                  className="text-2xl md:text-3xl font-serif text-foreground/80 hover:text-primary transition-colors duration-300 w-fit relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
                </motion.a>
              ))}
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex flex-col items-center justify-center px-6 pt-24 pb-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          {/* Avatar Placeholder */}
          <div className="flex flex-col items-center mb-12">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-card border border-border flex items-center justify-center shadow-sm relative overflow-hidden group">
              {/* Subtle inner gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>
              <span className="font-serif text-3xl md:text-4xl text-primary/40 group-hover:text-primary/60 transition-colors duration-500">AC</span>
            </div>
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-4 text-sm text-muted-foreground font-medium tracking-wide"
            >
              Ihr Foto hier
            </motion.span>
          </div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-4xl"
          >
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight text-foreground leading-[1.1] mb-6">
              Abrams <span className="text-primary italic font-light">Company</span>
            </h1>
            <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto font-light leading-relaxed">
              Verlässliche Partnerschaft und fundierte Expertise. Wir begleiten Sie mit Weitsicht, Ruhe und einem klaren Blick für das Wesentliche.
            </p>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-muted-foreground"
        >
          <span className="text-xs tracking-widest uppercase">Entdecken</span>
          <div className="w-[1px] h-12 bg-border relative overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 w-full h-1/2 bg-primary"
              animate={{ top: ['-50%', '100%'] }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            />
          </div>
        </motion.div>
      </section>

      {/* Über uns Section */}
      <section id="ueber-uns" className="py-24 md:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="font-serif text-3xl md:text-5xl mb-8">Raum für <br/><span className="text-primary italic">Entwicklung</span></h2>
              <div className="space-y-6 text-foreground/80 font-light leading-relaxed text-lg">
                <p>
                  Bei Abrams Company glauben wir daran, dass wahre Stärke in der Ruhe liegt. Wie ein gut gepflegter Garten braucht auch unternehmerischer Erfolg Zeit, die richtige Umgebung und beständige Pflege.
                </p>
                <p>
                  Wir stehen für eine Arbeitsweise, die von tiefem Vertrauen und professioneller Distanz geprägt ist – niemals hektisch, immer präsent. Unsere Entscheidungen basieren auf einem soliden Fundament aus Erfahrung und dem Blick für nachhaltiges Wachstum.
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[4/5] bg-card rounded-2xl border border-border shadow-sm overflow-hidden flex items-center justify-center group"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-secondary/30"></div>
              <Leaf className="w-16 h-16 text-primary/20 group-hover:text-primary/40 transition-colors duration-700" strokeWidth={1} />
              <span className="absolute bottom-6 right-6 text-xs text-muted-foreground uppercase tracking-widest">Wachstum</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leistungen Section */}
      <section id="leistungen" className="py-24 md:py-32 px-6 bg-primary/5">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-20"
          >
            <h2 className="font-serif text-3xl md:text-5xl mb-6">Unsere <span className="italic text-primary">Leistungen</span></h2>
            <p className="text-foreground/70 max-w-2xl mx-auto font-light text-lg">
              Präzise, durchdacht und auf Ihre spezifischen Bedürfnisse zugeschnitten. Wir bieten Lösungen, die Bestand haben.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Strategische Beratung",
                desc: "Wir analysieren Ihre Ausgangslage mit scharfem Blick und entwickeln Strategien, die nicht nur auf dem Papier, sondern in der Realität funktionieren."
              },
              {
                icon: HeartHandshake,
                title: "Verlässliche Partnerschaft",
                desc: "Ein Handschlag bedeutet uns viel. Wir begleiten Sie als verlässlicher Partner durch komplexe Phasen und stehen Ihnen mit Rat und Tat zur Seite."
              },
              {
                icon: Leaf,
                title: "Nachhaltiges Wachstum",
                desc: "Kurzfristige Erfolge sind flüchtig. Wir fokussieren uns auf Strukturen und Prozesse, die ein gesundes und langfristiges Wachstum ermöglichen."
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="bg-background p-10 rounded-2xl border border-border/50 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-500 group"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-500">
                  <item.icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-2xl mb-4">{item.title}</h3>
                <p className="text-foreground/70 font-light leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Kontakt Section */}
      <section id="kontakt" className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="bg-card rounded-3xl border border-border p-10 md:p-16 shadow-sm relative overflow-hidden"
          >
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-bl-full -z-10"></div>
            
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-5xl mb-6">Lassen Sie uns <span className="italic text-primary">sprechen</span></h2>
              <p className="text-foreground/70 font-light text-lg">
                Wir freuen uns darauf, Sie kennenzulernen und mehr über Ihre Herausforderungen zu erfahren.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-8 text-center mt-16">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center mb-4 text-primary">
                  <Phone className="w-4 h-4" />
                </div>
                <h4 className="font-medium mb-1">Telefon</h4>
                <p className="text-sm text-muted-foreground">+49 (0) 123 456 789</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center mb-4 text-primary">
                  <Mail className="w-4 h-4" />
                </div>
                <h4 className="font-medium mb-1">E-Mail</h4>
                <p className="text-sm text-muted-foreground">kontakt@abrams.co</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center mb-4 text-primary">
                  <MapPin className="w-4 h-4" />
                </div>
                <h4 className="font-medium mb-1">Büro</h4>
                <p className="text-sm text-muted-foreground">Friedrichstraße 123<br/>10117 Berlin</p>
              </div>
            </div>

            <div className="mt-16 flex justify-center">
              <button className="group bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium tracking-wide flex items-center gap-3 hover:bg-primary/90 transition-all duration-300 shadow-sm hover:shadow-md">
                Nachricht senden
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border text-center">
        <p className="text-sm text-muted-foreground font-light">
          &copy; {new Date().getFullYear()} Abrams Company. Alle Rechte vorbehalten.
        </p>
      </footer>
    </div>
  );
}
