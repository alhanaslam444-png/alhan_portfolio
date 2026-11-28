import { ArrowDownToLine, ArrowUpRight, BookOpen, BriefcaseBusiness, Code2, FileText, Gamepad2, GraduationCap, Heart, Image, Lightbulb, Monitor, MoveUpRight, Rocket, ScanLine, Sparkles, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MapPin, SectionHeading, skillIcons } from "@/components/portfolio";
import { getProjectLinks, portfolio } from "@/lib/portfolio";
import portraitPhoto from "@/assets/alhan-portrait.jpg.asset.json";

export function AboutSection() {
  return <section id="about" className="content-section section-tinted"><div className="page-width">
    <SectionHeading number="01" label="ABOUT ME" title="A curious mind." accent="A builder at heart." />
    <div className="about-grid reveal">
      <div className="about-visual"><img src={portraitPhoto.url} width="896" height="1200" loading="lazy" alt="Muhammad Alhan in a dark blazer and white shirt" /><div className="about-visual-label"><strong>Muhammad Alhan <span className="text-primary">↗</span></strong><p><MapPin className="size-3" />{portfolio.location}</p></div></div>
      <div className="about-copy"><h3>Learning today.<br /><span className="text-primary">Building for tomorrow.</span></h3>
        <p>I am an aspiring IT professional currently pursuing my <em>Bachelor’s degree in Information Technology at the University of Sindh, Jamshoro.</em> I have a strong interest in web development, programming, and modern technologies.</p>
        <p>I enjoy exploring new ideas, learning through practical experience, and improving my technical abilities. My Web Development Internship at <em>Tecnify Software House</em> gave me practical experience working with HTML and CSS.</p>
        <p>My ambition is to become a skilled software developer and establish my own software house. Beyond technology, I enjoy sports, gaming, and maintaining a balanced life. I believe in humility, continuous learning, and treating everyone with respect.</p>
        <dl className="about-facts"><div><dt>EDUCATION</dt><dd>BS Information Technology</dd></div><div><dt>MY NEXT CHAPTER</dt><dd>My own software house <MoveUpRight className="inline size-3 text-primary" /></dd></div></dl>
      </div>
    </div>
  </div></section>;
}

export function SkillsSection() {
  return <section id="skills" className="content-section"><div className="page-width">
    <SectionHeading number="02" label="MY TECHNICAL SKILLS" title="The tools behind" accent="the ideas." caption="A growing toolkit, a hands-on approach, and a commitment to getting better." />
    <div className="skill-grid reveal">{portfolio.skills.map((skill, index) => {
      const Icon = skillIcons[skill.icon as keyof typeof skillIcons] ?? Code2;
      return <article className="skill-card" key={skill.name}><span className="item-index">0{index + 1}</span><Icon className="skill-icon" /><h3>{skill.name}</h3><p>{skill.description}</p></article>;
    })}</div>
    <div className="learning-row reveal"><BookOpen /><div><strong>Currently Learning <span className="text-primary">↗</span></strong><p>Deepening my frontend foundations, exploring new technologies, and learning by building.</p></div></div>
  </div></section>;
}

export function ServicesSection() {
  return <section id="services" className="content-section section-tinted"><div className="page-width">
    <SectionHeading number="03" label="WHAT I DO" title="Thoughtful design." accent="Purposeful development." />
    <div className="service-grid reveal">
      <article className="service-card"><span className="item-index">01 /</span><div className="service-icon"><Monitor /></div><h3>Frontend Web Development</h3><p>Creating modern, attractive, responsive, and user-friendly website interfaces using HTML and CSS.</p><div className="service-tags"><span>RESPONSIVE INTERFACES</span><span>CLEAN CODE</span></div></article>
      <article className="service-card"><span className="item-index">02 /</span><div className="service-icon"><ScanLine /></div><h3>Website Development</h3><p>Developing professional websites with clean layouts, attractive designs, and smooth user experiences.</p><div className="service-tags"><span>BUSINESS WEBSITES</span><span>USER-FIRST DESIGN</span></div></article>
    </div>
  </div></section>;
}

export function ProjectsSection() {
  return <section id="projects" className="content-section"><div className="page-width">
    <SectionHeading number="04" label="FEATURED PROJECTS" title="Ideas brought" accent="to life." caption="A little of what I’ve been working on. Every project is another step forward." />
    <div className="grid gap-6 reveal">{portfolio.projects.map((project, index) => <article key={project.name} className="project-card">
      <div className="project-placeholder">{project.previewUrl ? <div className="project-preview"><img src={project.previewUrl} alt={`${project.name} — ${project.previewNote ?? "project preview"}`} loading="lazy" />{project.previewNote && <span className="preview-note">{project.previewNote}</span>}</div> : <div className="project-placeholder-inner"><Image aria-hidden="true" /><strong>Project preview coming soon</strong><span>BUSINESS WEBSITE / SCREENSHOT NOT YET PROVIDED</span></div>}</div>
      <div className="project-content"><span className="project-category">0{index + 1} / WEBSITE DEVELOPMENT</span><h3>{project.name}</h3><p>{project.description}</p><div className="tech-tags">{project.technologies.map((technology) => <span className="tech-tag" key={technology}>{technology}</span>)}</div>
        {getProjectLinks(project).length > 0 && <div className="mt-6 flex flex-wrap gap-3">{getProjectLinks(project).map((link) => <Button key={link.label} asChild variant="portfolioOutline"><a href={link.url} target="_blank" rel="noopener noreferrer" onClick={() => window.__lovableEvents?.track?.("project.project_link_clicked", { project_name: project.name, link_label: link.label })}>{link.label}<ArrowUpRight /></a></Button>)}</div>}
      </div>
    </article>)}</div>
    <p className="project-footnote"><Sparkles />MORE IDEAS. MORE BUILDS. MORE TO COME.</p>
  </div></section>;
}

export function EducationSection() {
  return <section id="education" className="content-section section-tinted"><div className="page-width">
    <SectionHeading number="05" label="MY EDUCATION" title="Always learning." accent="Always moving forward." />
    <div className="education-grid reveal">
      <div><p className="timeline-label"><GraduationCap />Education</p><article className="timeline-item"><span className="timeline-date">CURRENTLY STUDYING · CLASS OF {portfolio.education.graduation}</span><h3>{portfolio.education.degree}</h3><p>{portfolio.education.institution}</p><div className="timeline-details"><span>{portfolio.education.semester}th Semester</span><span>Expected Graduation: {portfolio.education.graduation}</span></div></article></div>
      <div><p className="timeline-label"><BriefcaseBusiness />Professional Experience</p><article className="timeline-item"><span className="timeline-date">WEB DEVELOPMENT INTERNSHIP</span><h3>{portfolio.internship.position}</h3><p>{portfolio.internship.organization}<br />Hands-on experience developing web interfaces with HTML and CSS.</p><div className="tech-tags">{portfolio.internship.technologies.map((tech) => <span key={tech} className="tech-tag">{tech}</span>)}</div></article></div>
    </div>
  </div></section>;
}

export function InterestsSection() {
  const interests = [{ icon: Trophy, name: "Sports & Staying Active" }, { icon: Gamepad2, name: "Gaming" }, { icon: Lightbulb, name: "Learning New Technologies" }, { icon: Rocket, name: "Social Media & Digital Trends" }, { icon: Sparkles, name: "Personal Growth" }, { icon: Heart, name: "Prayer & a Balanced Life" }];
  return <section id="interests" className="content-section"><div className="page-width"><SectionHeading number="06" label="BEYOND TECHNOLOGY" title="More than" accent="just code." caption="The things that keep me inspired, grounded, and curious about the world." /><div className="interests-grid reveal">{interests.map(({ icon: Icon, name }) => <div key={name} className="interest-item"><Icon /><span>{name}</span></div>)}</div></div></section>;
}

export function CurriculumSection() {
  return <section id="cv" className="content-section"><div className="page-width">
    <SectionHeading number="07" label="CURRICULUM VITAE" title="My CV," accent="in one page." caption="Read it here at full size, or download the PDF to keep a copy." />
    <div className="cv-grid reveal">
      <div className="cv-document"><a href={portfolio.cv.pageUrl} target="_blank" rel="noopener noreferrer" aria-label="Open Muhammad Alhan’s CV at full size in a new tab"><img src={portfolio.cv.pageUrl} width="813" height="1055" loading="lazy" alt="Muhammad Alhan’s curriculum vitae: profile, contact, education, professional experience and skills" /></a></div>
      <div className="cv-copy">
        <p className="cv-file"><FileText />{portfolio.cv.fileName}<span>PDF · ONE PAGE</span></p>
        <p>This is the CV I currently share. It covers my studies, my experience, and the skills I bring to a team.</p>
        <div className="cv-actions">
          <Button asChild variant="neon" size="portfolio"><a href={portfolio.cv.pdfUrl} download={portfolio.cv.fileName}><ArrowDownToLine />Download CV</a></Button>
          <Button asChild variant="portfolioOutline" size="portfolio"><a href={portfolio.cv.pageUrl} target="_blank" rel="noopener noreferrer">Open full size<ArrowUpRight /></a></Button>
        </div>
      </div>
    </div>
  </div></section>;
}