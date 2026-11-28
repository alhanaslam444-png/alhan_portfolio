import { useEffect, useState } from "react";
import { ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, Braces, Code2, Github, Linkedin, MapPin, Menu, Monitor, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { portfolio } from "@/lib/portfolio";
const portraitPhoto = "https://raw.githubusercontent.com/alhanaslam444-png/alhan_portfolio/main/alhan-portfolio-source/public/alhan-portrait.jpg";

export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "cv", label: "CV" },
  { id: "contact", label: "Contact" },
];

export function Brand() {
  return <a href="#home" className="brand" aria-label="Alhan home">ALHAN<span className="brand-dot">.</span></a>;
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-15% 0px -65% 0px", threshold: 0 });
    for (const item of navigation) {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="page-width header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => <a key={item.id} href={`#${item.id}`} className={`nav-link ${active === item.id ? "active" : ""}`} aria-current={active === item.id ? "location" : undefined}>{item.label}</a>)}
        </nav>
        <Button asChild variant="neon" size="nav" className="header-talk"><a href="#contact">Let’s Talk <ArrowUpRight /></a></Button>
        <Button variant="portfolioOutline" size="icon" className="mobile-menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
      </div>
      {menuOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{navigation.map((item) => <a key={item.id} href={`#${item.id}`} className={`nav-link ${active === item.id ? "active" : ""}`} onClick={() => setMenuOpen(false)}>{item.label}</a>)}</nav>}
    </header>
  );
}

export function SocialLinks() {
  return <>
    {[{ name: "GitHub", icon: Github, url: portfolio.social.github }, { name: "LinkedIn", icon: Linkedin, url: portfolio.social.linkedin }].map(({ name, icon: Icon, url }) =>
      url ? <Button key={name} asChild variant="social" size="icon"><a href={url} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}><Icon /></a></Button> :
        <span key={name} title={`${name} profile not yet provided`} tabIndex={0}><Button variant="social" size="icon" disabled aria-label={`${name} profile not yet provided`}><Icon /></Button></span>
    )}
  </>;
}

function TypedTitle() {
  const [title, setTitle] = useState("Frontend Web Developer");
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const titles = ["Frontend Web Developer", "Aspiring IT Professional"];
    let index = 0;
    let length = titles[0]?.length ?? 0;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const current = titles[index] ?? "Frontend Web Developer";
      length += deleting ? -1 : 1;
      setTitle(current.slice(0, Math.max(0, length)));
      if (deleting && length <= 0) {
        index = (index + 1) % titles.length;
        deleting = false;
        timer = setTimeout(tick, 350);
      } else if (!deleting && length >= current.length) {
        deleting = true;
        timer = setTimeout(tick, 3500);
      } else timer = setTimeout(tick, deleting ? 35 : 70);
    };
    timer = setTimeout(tick, 3500);
    return () => clearTimeout(timer);
  }, []);
  return <><span className="sr-only">Aspiring IT Professional | Frontend Web Developer</span><span aria-hidden="true">{title}<span className="typing-cursor">_</span></span></>;
}

export function Hero() {
  return (
    <section id="home" className="hero-section" aria-labelledby="hero-title">
      <div className="page-width hero-inner">
        <div className="reveal">
          <p className="eyebrow">HELLO, I’M</p>
          <h1 id="hero-title" className="hero-title">MUHAMMAD<span>ALHAN<span className="text-foreground inline!">.</span></span></h1>
          <p className="hero-role"><Code2 /><TypedTitle /></p>
          <p className="hero-description">Turning creative ideas into modern digital experiences. I’m an IT student and passionate web developer, building thoughtful websites and learning something new every day.</p>
          <div className="hero-actions">
            <Button asChild variant="neon" size="portfolio"><a href="#projects">Explore My Work <ArrowUpRight /></a></Button>
            <Button asChild variant="portfolioOutline" size="portfolio"><a href={portfolio.cv.pdfUrl} download={portfolio.cv.fileName}><ArrowDownToLine />Download CV</a></Button>
          </div>
          <div className="hero-socials"><span className="social-divider" /><SocialLinks /><span className="social-note">BASED IN HYDERABAD, PK</span></div>
        </div>
        <div className="portrait-stage reveal">
          <div className="portrait-orbit" aria-hidden="true" />
          <div className="portrait-orbit portrait-orbit-inner" aria-hidden="true" />
          <img src={portraitPhoto.url} className="portrait-image" alt="Muhammad Alhan, wearing glasses, a white shirt and a dark blazer" width="896" height="1200" />
          <span className="portrait-caption"><span className="text-muted-foreground">&lt;</span> developer <span className="text-muted-foreground">/&gt;</span></span>
          <div className="portrait-badge"><Braces /><div><strong>Turning ideas into interfaces.</strong><span>ONE LINE OF CODE AT A TIME</span></div></div>
        </div>
      </div>
      <div className="page-width hero-bottom">
        <span className="status"><span className="status-dot" />OPEN TO NEW OPPORTUNITIES</span>
        <span className="hero-motto">THINK. CREATE. INNOVATE.</span>
        <a className="scroll-link" href="#about">SCROLL TO EXPLORE <ArrowDown /></a>
      </div>
    </section>
  );
}

export function SectionHeading({ number, label, title, accent, caption }: { number: string; label: string; title: string; accent: string; caption?: string }) {
  return <div className="section-heading reveal"><div><p className="eyebrow">{number} / {label}</p><h2 className="section-title">{title} <span>{accent}</span></h2></div>{caption && <p className="section-caption">{caption}</p>}</div>;
}

export function Footer() {
  return <footer className="site-footer"><div className="page-width"><div className="footer-top"><div><Brand /><p className="footer-tagline">Aspiring Developer. Future Innovator.</p></div><nav className="footer-nav" aria-label="Footer navigation">{["Home", "About", "Projects", "Contact"].map((item) => <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">{item}</a>)}</nav><div className="flex gap-3"><SocialLinks /></div></div><div className="footer-bottom"><span>© 2026 Muhammad Alhan. All Rights Reserved.</span><span className="footer-signature">Think. Create. Innovate. Build the Future. <Code2 /></span></div></div></footer>;
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return visible ? <Button variant="neon" size="icon" className="to-top" title="Back to top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}><ArrowRight className="-rotate-90" /></Button> : null;
}

export function BrandLoader() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 750);
    return () => clearTimeout(timer);
  }, []);
  return visible ? <div className="brand-loader" aria-hidden="true"><div className="brand">ALHAN<span className="brand-dot">.</span></div><div className="loader-line" /></div> : null;
}

export const skillIcons = { html: Code2, css: Braces, frontend: Monitor, website: Sparkles };
export { MapPin };
