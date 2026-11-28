import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Hero } from "@/components/portfolio";
import { CurriculumSection } from "@/components/portfolio-sections";
import { portfolio } from "@/lib/portfolio";
import cvPdf from "@/assets/alhan-cv.pdf.asset.json";
import cvPage from "@/assets/alhan-cv.jpg.asset.json";

describe("Curriculum vitae", () => {
  it("downloads the supplied CV PDF from the hero button", () => {
    render(<Hero />);

    const link = screen.getByRole("link", { name: /download cv/i });
    expect(link).toHaveAttribute("href", cvPdf.url);
    expect(link).toHaveAttribute("download", "Alhan-Aslam-CV.pdf");
    expect(screen.queryByText(/available to download yet/)).toBeNull();
  });

  it("shows the supplied CV page and offers the same PDF in the CV section", () => {
    render(<CurriculumSection />);

    expect(screen.getByRole("img")).toHaveAttribute("src", cvPage.url);
    const download = screen.getByRole("link", { name: /download cv/i });
    expect(download).toHaveAttribute("href", portfolio.cv.pdfUrl);
    expect(download).toHaveAttribute("download", portfolio.cv.fileName);
  });
});
