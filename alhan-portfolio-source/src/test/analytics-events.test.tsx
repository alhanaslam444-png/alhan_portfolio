import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// The real portfolio ships no project URLs, so the Projects section renders no
// links to click. Give it a live + repository URL to exercise the click handler.
vi.mock("@/lib/portfolio", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/portfolio")>();
  const first = actual.portfolio.projects[0] ?? {
    name: "Business Website",
    description: "",
    technologies: [],
  };
  return {
    ...actual,
    portfolio: {
      ...actual.portfolio,
      projects: [
        {
          ...first,
          liveUrl: "https://example.com/business-website",
          repositoryUrl: "https://github.com/example/business-website",
        },
      ],
    },
  };
});

import { ContactSection } from "@/components/portfolio-contact";
import { ProjectsSection } from "@/components/portfolio-sections";

type Tracked = { event: string; properties?: Record<string, unknown> };

let tracked: Tracked[] = [];

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("OK", { status: 200 })));
  tracked = [];
  window.__lovableEvents = {
    track: (event, properties) => {
      tracked.push(properties === undefined ? { event } : { event, properties });
      return null;
    },
  };
});

afterEach(() => {
  vi.unstubAllGlobals();
  delete window.__lovableEvents;
});

describe("Portfolio analytics events", () => {
  it("records which project link a visitor opens", () => {
    render(<ProjectsSection />);

    fireEvent.click(screen.getByRole("link", { name: /live demo/i }));

    expect(tracked).toEqual([
      {
        event: "project.project_link_clicked",
        properties: { project_name: "Business Website", link_label: "Live Demo" },
      },
    ]);
  });

  it("records a click on the contact email link", () => {
    render(<ContactSection />);

    fireEvent.click(screen.getByRole("link", { name: /email me/i }));

    expect(tracked).toEqual([
      { event: "project.contact_email_clicked", properties: { source: "email_link" } },
    ]);
  });

  it("records the contact email only once the form is valid", async () => {
    render(<ContactSection />);

    fireEvent.change(screen.getByLabelText("Your Name"), { target: { value: "Aisha Khan" } });
    fireEvent.change(screen.getByLabelText("Email Address"), { target: { value: "not an email" } });
    fireEvent.change(screen.getByLabelText("Subject"), { target: { value: "Project enquiry" } });
    fireEvent.change(screen.getByLabelText("Your Message"), { target: { value: "Let's talk." } });
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(tracked).toEqual([]);

    fireEvent.change(screen.getByLabelText("Email Address"), { target: { value: "aisha@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    await screen.findByRole("status");

    expect(tracked).toEqual([
      { event: "project.contact_email_clicked", properties: { source: "contact_form" } },
    ]);
  });
});
