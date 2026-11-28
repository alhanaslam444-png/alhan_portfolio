import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ProjectsSection } from "@/components/portfolio-sections";
import { portfolio } from "@/lib/portfolio";
import businessPreview from "@/assets/business-website-preview.jpg.asset.json";

describe("Business Website preview", () => {
  it("shows the supplied preview image on the project card", () => {
    render(<ProjectsSection />);

    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("src", businessPreview.url);
    expect(portfolio.projects[0]?.previewUrl).toBe(businessPreview.url);
  });

  it("labels the mock-up as a design preview instead of a real screenshot", () => {
    render(<ProjectsSection />);

    expect(screen.getByText("Design preview")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAttribute("alt", "Business Website — Design preview");
    expect(screen.queryByText(/screenshot not yet provided/i)).toBeNull();
  });
});
