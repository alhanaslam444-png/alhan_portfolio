import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactSection } from "@/components/portfolio-contact";
import { createContactEmailPayload, sendContactEmail } from "@/lib/contact-email";

const values = { name: "Portfolio Test", email: "visitor@example.com", subject: "Website enquiry", message: "A contact form test." };

afterEach(() => vi.unstubAllGlobals());

function fillForm() {
  for (const [label, value] of [["Your Name", values.name], ["Email Address", values.email], ["Subject", values.subject], ["Your Message", values.message]]) {
    if (label && value) fireEvent.change(screen.getByLabelText(label), { target: { value } });
  }
}

describe("EmailJS contact delivery", () => {
  it("uses the supplied service and template with the sender and owner fields", () => {
    const payload = createContactEmailPayload(values);
    expect(payload.service_id).toBe("service_bc283r1");
    expect(payload.template_id).toBe("template_g3co10w");
    expect(payload.user_id).toBe("tgFxhh_0D-VYl-AAM");
    expect(payload.template_params).toMatchObject({ from_name: values.name, reply_to: values.email, subject: values.subject, message: values.message, to_email: "alhanaslam444@gmail.com" });
  });
  it("does not send invalid contact details", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await expect(sendContactEmail({ ...values, email: "invalid" })).rejects.toThrow();
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it("sends through EmailJS and resets the form only after acceptance", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("OK", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactSection />);
    fillForm();
    fireEvent.click(screen.getByRole("button", { name: "Send Message" }));
    await screen.findByRole("status");
    expect(fetchMock).toHaveBeenCalledWith("https://api.emailjs.com/api/v1.0/email/send", expect.objectContaining({ method: "POST", body: JSON.stringify(createContactEmailPayload(values)) }));
    expect(screen.getByLabelText("Your Message")).toHaveValue("");
  });
  it("preserves input and enables retry when EmailJS rejects sending", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Service unavailable", { status: 503 })));
    render(<ContactSection />);
    fillForm();
    fireEvent.click(screen.getByRole("button", { name: "Send Message" }));
    await screen.findByRole("alert");
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Your Message")).toHaveValue(values.message);
    await waitFor(() => expect(screen.getByRole("button", { name: "Send Message" })).toBeEnabled());
  });
});