import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt,
  FaPython, FaJava, FaHtml5, FaCss3Alt, FaDatabase, FaCode,
  FaLaptopCode, FaProjectDiagram, FaCertificate, FaGraduationCap,
  FaBriefcase, FaUser, FaTools, FaLightbulb, FaUsers, FaRocket,
  FaPaintBrush, FaExternalLinkAlt,
} from "react-icons/fa";
import { SiMysql, SiOpenai } from "react-icons/si";
import profileAsset from "@/assets/profile.png.asset.json";
import projBirthday from "@/assets/proj-birthday.jpg";
import projAvprop from "@/assets/proj-avprop.jpg";
import projGolden from "@/assets/proj-golden.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shaik Adam Arif — Web Developer & Designer" },
      { name: "description", content: "Portfolio of Shaik Adam Arif — Web Developer, Web Designer & Coder based in Guntur, India." },
    ],
  }),
  component: Index,
});

const ROLES = ["Web Developer", "Web Designer", "Coder"];

function useTypewriter(words: string[]) {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const current = words[idx];
    const t = setTimeout(() => {
      if (!del) {
        setText(current.slice(0, text.length + 1));
        if (text.length + 1 === current.length) setTimeout(() => setDel(true), 1400);
      } else {
        setText(current.slice(0, text.length - 1));
        if (text.length - 1 === 0) { setDel(false); setIdx((idx + 1) % words.length); }
      }
    }, del ? 50 : 110);
    return () => clearTimeout(t);
  }, [text, del, idx, words]);
  return text;
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

function Section({ id, children, className = "" }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-24 py-24 px-6 md:px-12 lg:px-24 ${className}`}>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.2 }}
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        className="max-w-6xl mx-auto"
      >
        {children}
      </motion.div>
    </section>
  );
}

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <motion.div variants={fadeUp} className="mb-14 text-center">
      <p className="text-primary text-sm tracking-[0.3em] uppercase mb-3">{kicker}</p>
      <h2 className="text-4xl md:text-5xl font-bold">{title}</h2>
      <div className="mt-4 mx-auto h-1 w-20 bg-primary rounded-full" />
    </motion.div>
  );
}

/** Glow-on-click wrapper — replayable glow animation */
function GlowCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const [glow, setGlow] = useState(0);
  return (
    <motion.div
      onClick={() => setGlow((g) => g + 1)}
      onHoverStart={() => setGlow((g) => g + 1)}
      whileHover={{ y: -6 }}
      className={`relative cursor-pointer ${className}`}
    >
      <AnimatePresence>
        <motion.span
          key={glow}
          initial={{ opacity: 0.9, scale: 0.95 }}
          animate={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{ boxShadow: "0 0 0 2px hsl(var(--primary) / 0.6), 0 0 40px 8px hsl(var(--primary) / 0.45)" }}
        />
      </AnimatePresence>
      {children}
    </motion.div>
  );
}

function Index() {
  const typed = useTypewriter(ROLES);
  const [tab, setTab] = useState<"experience" | "education" | "skills" | "about">("experience");
  const [sent, setSent] = useState(false);

  const nav = [
    { id: "home", label: "Home" },
    { id: "services", label: "Skills" },
    { id: "resume", label: "Resume" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/70 border-b border-border">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12 py-5">
          <a href="#home" className="text-xl md:text-2xl font-bold">
            Adam Arif<span className="text-primary">.</span>
          </a>
          <nav className="hidden md:flex gap-10">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="min-h-screen flex items-center pt-28 pb-16 px-6 md:px-12 lg:px-24 relative overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">Shaik Adam Arif</h1>
            <div className="mt-4 text-2xl md:text-3xl font-semibold">
              I'm a <span className="text-primary border-r-2 border-primary pr-1">{typed}</span>
            </div>
            <p className="mt-6 text-muted-foreground max-w-lg leading-relaxed">
              A passionate web developer, designer and coder seeking a challenging environment that
              promotes continuous learning, creativity, and innovative idea-building on the web.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.06, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="px-7 py-3 rounded-md bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/30 hover:shadow-primary/60 transition-all"
              >
                Hire Me
              </motion.a>
              <div className="flex items-center gap-4 text-2xl">
                <motion.a whileHover={{ scale: 1.2, rotate: 6 }} href="https://github.com/ShaikAdamarif" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors"><FaGithub /></motion.a>
                <motion.a whileHover={{ scale: 1.2, rotate: -6 }} href="https://www.linkedin.com/in/shaik-adam-arif-2785a3321" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors"><FaLinkedin /></motion.a>
                <motion.a whileHover={{ scale: 1.2, rotate: 6 }} href="mailto:shaikadamarif1745@gmail.com" className="hover:text-primary transition-colors"><FaEnvelope /></motion.a>
              </div>
            </div>
          </motion.div>

          {/* Profile w/ animated orbit */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto w-72 h-72 md:w-96 md:h-96"
          >
            <div className="absolute inset-0 rounded-full bg-primary/30 blur-2xl animate-pulse" />
            {/* Rotating dashed ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-primary/70"
            />
            {/* Counter-rotating ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 rounded-full border border-primary/30"
            />
            {/* Orbiting dot */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0"
            >
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary shadow-[0_0_20px_hsl(var(--primary))]" />
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 11, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0"
            >
              <div className="absolute top-1/2 -right-2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary/80 shadow-[0_0_15px_hsl(var(--primary))]" />
            </motion.div>
            <div className="relative w-full h-full rounded-full p-2 bg-gradient-to-br from-primary via-primary/40 to-transparent">
              <img src={profileAsset.url} alt="Shaik Adam Arif" className="w-full h-full object-cover rounded-full border-4 border-background" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* SKILLS (formerly Services) */}
      <Section id="services" className="bg-card/40">
        <SectionTitle kicker="What I Do" title="My Skills" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: FaLaptopCode, title: "Web Development", desc: "Building responsive, modern websites with HTML, CSS and JavaScript — including full-stack project work like real-estate login portals." },
            { icon: FaPaintBrush, title: "Web Design", desc: "Crafting clean, accessible and visually engaging interfaces with a focus on layout, typography and user experience." },
            { icon: FaCode, title: "Coding", desc: "Problem solving and programming in Python and Java with hands-on internship experience in automation and Generative AI." },
            { icon: FaPython, title: "Python & Automation", desc: "Writing automation scripts and applications using Python from real internship experience at BlackBucks." },
            { icon: SiOpenai, title: "Generative AI", desc: "Practical exposure to Generative AI and ChatGPT through a dedicated internship at BlackBucks." },
            { icon: FaDatabase, title: "Database (MySQL)", desc: "Designing and querying relational databases with MySQL for structured data management." },
          ].map((s, i) => (
            <motion.div key={i} variants={fadeUp}>
              <GlowCard>
                <div className="p-8 rounded-2xl bg-card border border-border hover:border-primary/60 transition-colors group">
                  <div className="w-14 h-14 rounded-xl bg-primary/15 text-primary flex items-center justify-center text-2xl mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <s.icon />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* WHY HIRE ME */}
      <Section id="why">
        <SectionTitle kicker="Why Hire Me?" title="Strengths That Set Me Apart" />
        <div className="grid md:grid-cols-4 gap-5">
          {[
            { icon: FaLightbulb, label: "Innovative" },
            { icon: FaUsers, label: "Leadership Skills" },
            { icon: FaRocket, label: "Quick Learner" },
            { icon: FaUser, label: "Strong Communication" },
          ].map((s, i) => (
            <motion.div key={i} variants={fadeUp}>
              <GlowCard>
                <div className="p-6 rounded-xl bg-card border border-border text-center hover:border-primary transition-colors">
                  <s.icon className="mx-auto text-3xl text-primary mb-3" />
                  <p className="font-semibold">{s.label}</p>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* RESUME / TABS */}
      <Section id="resume" className="bg-card/40">
        <SectionTitle kicker="Resume" title="My Journey" />
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {([
            { id: "experience", label: "Internships", icon: FaBriefcase },
            { id: "education", label: "Education", icon: FaGraduationCap },
            { id: "skills", label: "Skills", icon: FaTools },
            { id: "about", label: "About Me", icon: FaUser },
          ] as const).map((t) => (
            <motion.button
              key={t.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setTab(t.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 transition-all border ${
                tab === t.id ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/40" : "bg-transparent border-border text-muted-foreground hover:text-primary hover:border-primary"
              }`}
            >
              <t.icon /> {t.label}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
            {tab === "experience" && (
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { period: "May 2025 – July 2025", title: "Python Programming & Automation Intern", org: "BlackBucks", desc: "Completed an internship focused on Python programming and automation, applying scripting and workflow automation techniques." },
                  { period: "April 2024 – June 2024", title: "Generative AI & ChatGPT Intern", org: "BlackBucks", desc: "Hands-on internship exploring Generative AI concepts and practical applications of ChatGPT." },
                ].map((e, i) => (
                  <GlowCard key={i}>
                    <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/60 transition-colors">
                      <p className="text-primary text-xs tracking-widest uppercase">{e.period}</p>
                      <h3 className="mt-2 text-xl font-semibold">{e.title}</h3>
                      <p className="text-muted-foreground text-sm mt-1">{e.org}</p>
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{e.desc}</p>
                    </div>
                  </GlowCard>
                ))}
                <div className="md:col-span-2 p-6 rounded-xl bg-card border border-border">
                  <h3 className="text-xl font-semibold flex items-center gap-2"><FaCertificate className="text-primary" /> Certifications</h3>
                  <ul className="mt-4 grid md:grid-cols-3 gap-3 text-sm text-muted-foreground">
                    <li className="p-3 rounded-lg bg-background/50 border border-border">Python Developer Certification — MISAC, California, U.S.A.</li>
                    <li className="p-3 rounded-lg bg-background/50 border border-border">Generative AI & ChatGPT — BlackBucks</li>
                    <li className="p-3 rounded-lg bg-background/50 border border-border">Python Programming & Automation — BlackBucks</li>
                  </ul>
                </div>
              </div>
            )}

            {tab === "education" && (
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { year: "2022 – 2026", title: "B.Tech", org: "Kits Akshar Institute of Technology", score: "69.61%" },
                  { year: "2020 – 2022", title: "Intermediate", org: "Sri Chaitanya Junior College", score: "75.6%" },
                  { year: "2019 – 2020", title: "Class X", org: "St Luke's School", score: "60.6%" },
                ].map((e, i) => (
                  <GlowCard key={i}>
                    <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/60 transition-colors">
                      <p className="text-primary text-xs tracking-widest uppercase">{e.year}</p>
                      <h3 className="mt-2 text-xl font-semibold">{e.title}</h3>
                      <p className="text-muted-foreground text-sm mt-1">{e.org}</p>
                      <p className="mt-4 text-2xl font-bold text-primary">{e.score}</p>
                    </div>
                  </GlowCard>
                ))}
              </div>
            )}

            {tab === "skills" && (
              <div className="grid md:grid-cols-2 gap-10">
                <div>
                  <h3 className="text-lg font-semibold mb-5">Technical Skills</h3>
                  <div className="space-y-5">
                    {[
                      { name: "HTML5", level: 88 },
                      { name: "CSS3", level: 85 },
                      { name: "Web Design", level: 82 },
                      { name: "Python", level: 85 },
                      { name: "Java", level: 75 },
                      { name: "MySQL", level: 78 },
                    ].map((s, i) => (
                      <div key={i}>
                        <div className="flex justify-between text-sm mb-2"><span>{s.name}</span><span className="text-primary">{s.level}%</span></div>
                        <div className="h-2 rounded-full bg-secondary overflow-hidden">
                          <motion.div initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} viewport={{ once: false }} transition={{ duration: 1, delay: i * 0.1 }} className="h-full bg-primary rounded-full" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-5">Tools & Stack</h3>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { icon: FaHtml5, label: "HTML5" },
                      { icon: FaCss3Alt, label: "CSS3" },
                      { icon: FaPaintBrush, label: "Design" },
                      { icon: FaPython, label: "Python" },
                      { icon: FaJava, label: "Java" },
                      { icon: SiMysql, label: "MySQL" },
                    ].map((t, i) => (
                      <GlowCard key={i}>
                        <div className="p-5 rounded-xl bg-card border border-border flex flex-col items-center gap-2 hover:border-primary transition-all">
                          <t.icon className="text-4xl text-primary" />
                          <span className="text-xs text-muted-foreground">{t.label}</span>
                        </div>
                      </GlowCard>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === "about" && (
              <div className="grid md:grid-cols-2 gap-10">
                <div>
                  <h3 className="text-2xl font-bold mb-4">About <span className="text-primary">Me</span></h3>
                  <p className="text-muted-foreground leading-relaxed">
                    I'm Shaik Adam Arif, a B.Tech student at Kits Akshar Institute of Technology
                    passionate about web development, design and coding. I love turning ideas into
                    working products on the web.
                  </p>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    My goal is to keep learning and contribute to teams that value creativity and growth.
                  </p>
                </div>
                <div className="space-y-3 text-sm">
                  {[
                    ["Full Name", "Shaik Adam Arif"],
                    ["Father's Name", "Shaik Anwar Basha"],
                    ["Date of Birth", "18 October 2004"],
                    ["Languages", "English, Telugu, Hindi"],
                    ["Address", "Sitaram Nagar 2nd Line, Guntur, Andhra Pradesh – 522001, India"],
                    ["Email", "shaikadamarif1745@gmail.com"],
                    ["Phone", "+91 9989478236"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-4 p-3 rounded-lg bg-card border border-border">
                      <span className="w-32 shrink-0 text-primary font-medium">{k}</span>
                      <span className="text-muted-foreground">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </Section>

      {/* PROJECTS */}
      <Section id="projects">
        <SectionTitle kicker="Portfolio" title="Sample Projects" />
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              n: "01",
              title: "Happy Birthday Surprise",
              tags: ["HTML", "CSS", "JavaScript"],
              desc: "An interactive birthday surprise web page with animations, balloons and a celebratory design.",
              img: projBirthday,
              url: "https://happybirthday-suprise.netlify.app/",
            },
            {
              n: "02",
              title: "AV Prop Mission — Company Logins",
              tags: ["Web App", "Auth", "Full Stack"],
              desc: "A secure company login portal for AV Prop Mission with a clean, professional dashboard interface.",
              img: projAvprop,
              url: "https://avpropmission-company-logins.vercel.app",
            },
            {
              n: "03",
              title: "Golden Web Solutions India",
              tags: ["Agency", "Landing Page", "Design"],
              desc: "A premium agency landing site for Golden Web Solutions showcasing services with an elegant dark theme.",
              img: projGolden,
              url: "https://goldenwebsolutions-india.netlify.app",
            },
          ].map((p, i) => (
            <motion.div key={i} variants={fadeUp}>
              <GlowCard>
                <div className="rounded-2xl bg-card border border-border hover:border-primary/60 relative overflow-hidden group">
                  <div className="relative">
                    <img src={p.img} alt={p.title} loading="lazy" width={1024} height={1024} className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute top-3 left-3 w-12 h-12 rounded-full bg-primary text-primary-foreground font-extrabold flex items-center justify-center text-lg shadow-lg shadow-primary/40">
                      {p.n}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold">{p.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/30">{t}</span>
                      ))}
                    </div>
                    <motion.a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm shadow-lg shadow-primary/30 hover:shadow-primary/60 transition-shadow"
                    >
                      View Project <FaExternalLinkAlt className="text-xs" />
                    </motion.a>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" className="bg-card/40">
        <SectionTitle kicker="Get In Touch" title="Let's Work Together" />
        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {[
            { icon: FaPhone, label: "Phone", value: "+91 9989478236", href: "tel:+919989478236" },
            { icon: FaEnvelope, label: "Email", value: "shaikadamarif1745@gmail.com", href: "mailto:shaikadamarif1745@gmail.com" },
            { icon: FaMapMarkerAlt, label: "Address", value: "Guntur, Andhra Pradesh, India" },
          ].map((c, i) => (
            <motion.a
              key={i}
              variants={fadeUp}
              href={c.href ?? "#"}
              whileHover={{ y: -6, scale: 1.02 }}
              className="p-6 rounded-xl bg-card border border-border text-center hover:border-primary transition-colors block"
            >
              <c.icon className="mx-auto text-2xl text-primary mb-3" />
              <p className="text-xs uppercase tracking-widest text-muted-foreground">{c.label}</p>
              <p className="mt-1 font-medium break-words">{c.value}</p>
            </motion.a>
          ))}
        </div>

        <motion.form
          variants={fadeUp}
          action="https://formsubmit.co/shaikadamarif1745@gmail.com"
          method="POST"
          onSubmit={() => setSent(true)}
          className="max-w-2xl mx-auto p-8 rounded-2xl bg-card border border-border space-y-4"
        >
          {/* FormSubmit config */}
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_subject" value="New portfolio contact message" />

          <div className="grid md:grid-cols-2 gap-4">
            <input name="name" required placeholder="Your Name" className="px-4 py-3 rounded-lg bg-background border border-border focus:border-primary outline-none transition-colors" />
            <input name="email" required type="email" placeholder="Your Email" className="px-4 py-3 rounded-lg bg-background border border-border focus:border-primary outline-none transition-colors" />
          </div>
          <input name="subject" placeholder="Subject" className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary outline-none transition-colors" />
          <textarea name="message" required rows={5} placeholder="Your Message" className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary outline-none resize-none transition-colors" />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/30 hover:shadow-primary/60 transition-shadow"
          >
            {sent ? "Sending…" : "Send Message"}
          </motion.button>
          <p className="text-xs text-muted-foreground text-center">
            Your message will be delivered directly to shaikadamarif1745@gmail.com.
          </p>
        </motion.form>
      </Section>

      <footer className="py-8 text-center text-sm text-muted-foreground border-t border-border">
        © {new Date().getFullYear()} Shaik Adam Arif. All rights reserved.
      </footer>
    </div>
  );
}
