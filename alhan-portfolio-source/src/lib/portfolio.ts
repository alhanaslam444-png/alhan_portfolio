import { z } from "zod";
import cvPage from "@/assets/alhan-cv.jpg.asset.json";
import cvPdf from "@/assets/alhan-cv.pdf.asset.json";
import businessPreview from "@/assets/business-website-preview.jpg.asset.json";

export const portfolio = {
  name: "Muhammad Alhan",
  email: "alhanaslam444@gmail.com",
  phone: "03053067389",
  phoneHref: "tel:+923053067389",
  location: "Hyderabad, Pakistan",
  education: {
    degree: "Bachelor of Science in Information Technology",
    institution: "University of Sindh, Jamshoro",
    semester: 6,
    graduation: 2027,
    status: "Currently Studying",
  },
  internship: { organization: "Tecnify Software House", position: "Web Development Intern", technologies: ["HTML", "CSS"] },
  skills: [
    { name: "HTML", description: "Web Structure", icon: "html" },
    { name: "CSS", description: "Web Styling", icon: "css" },
    { name: "Frontend Development", description: "User-focused Interfaces", icon: "frontend" },
    { name: "Website Development", description: "Modern Web Experiences", icon: "website" },
  ],
  projects: [
    {
      name: "Business Website",
      description: "A business website project focused on presenting business information through a professional and modern web interface.",
      technologies: ["HTML", "CSS"],
      previewUrl: businessPreview.url,
      previewNote: "Design preview",
    },
  ] as PortfolioProject[],
  cv: {
    pageUrl: cvPage.url,
    pdfUrl: cvPdf.url,
    fileName: "Alhan-Aslam-CV.pdf",
  },
  social: { github: "", linkedin: "" },
};

export interface PortfolioProject {
  name: string;
  description: string;
  technologies: string[];
  previewUrl?: string;
  previewNote?: string;
  liveUrl?: string;
  repositoryUrl?: string;
}

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  subject: z.string().trim().min(1, "Please enter a subject."),
  message: z.string().trim().min(1, "Please enter your message."),
});

export type ContactValues = z.infer<typeof contactSchema>;

export function createEmailDraft(values: ContactValues) {
  const valid = contactSchema.parse(values);
  const body = `Hi Muhammad Alhan,\n\n${valid.message}\n\nFrom: ${valid.name}\nEmail: ${valid.email}`;
  return `mailto:${portfolio.email}?subject=${encodeURIComponent(valid.subject)}&body=${encodeURIComponent(body)}`;
}

export function getProjectLinks(project: PortfolioProject) {
  const links: { label: string; url: string }[] = [];
  if (project.liveUrl) links.push({ label: "Live Demo", url: project.liveUrl });
  if (project.repositoryUrl) links.push({ label: "GitHub", url: project.repositoryUrl });
  return links;
}