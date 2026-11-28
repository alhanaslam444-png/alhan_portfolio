import { describe, expect, it } from "vitest";
import { contactSchema, createEmailDraft, getProjectLinks, portfolio } from "@/lib/portfolio";

describe("Portfolio facts and authenticity", () => {
  it("uses the supplied email for contact drafts", () => {
    const draft = createEmailDraft({ name: "A client", email: "client@example.com", subject: "Website & branding", message: "Let's work together." });
    expect(draft.split("?")[0]).toBe("mailto:alhanaslam444@gmail.com");
    expect(new URLSearchParams(draft.split("?")[1]).get("subject")).toBe("Website & branding");
  });
  it("records sixth semester and expected graduation in 2027", () => {
    expect(portfolio.education.semester).toBe(6);
    expect(portfolio.education.graduation).toBe(2027);
  });
  it("does not invent skill levels or percentages", () => {
    for (const skill of portfolio.skills) {
      expect(skill).not.toHaveProperty("level");
      expect(skill).not.toHaveProperty("percentage");
    }
  });
  it("only offers project links when provided", () => {
    const project = { name: "Business Website", description: "Business information", technologies: ["HTML", "CSS"] };
    expect(getProjectLinks(project)).toEqual([]);
    expect(getProjectLinks({ ...project, liveUrl: "https://example.com" })).toEqual([{ label: "Live Demo", url: "https://example.com" }]);
    expect(getProjectLinks({ ...project, repositoryUrl: "https://github.com/example/business" })).toEqual([{ label: "GitHub", url: "https://github.com/example/business" }]);
  });
  it("does not construct social URLs from unverified usernames", () => {
    expect(portfolio.social).toEqual({ github: "", linkedin: "" });
  });
  it("requires every contact field and validates email", () => {
    const valid = { name: "Client", email: "client@example.com", subject: "Website", message: "Hello Alhan" };
    expect(contactSchema.safeParse(valid).success).toBe(true);
    for (const key of ["name", "email", "subject", "message"] as const) {
      expect(contactSchema.safeParse({ ...valid, [key]: " " }).success).toBe(false);
    }
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
});