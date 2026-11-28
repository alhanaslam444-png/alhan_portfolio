import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, LoaderCircle, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, portfolio, type ContactValues } from "@/lib/portfolio";
import { sendContactEmail } from "@/lib/contact-email";

export function ContactSection() {
  const [errors, setErrors] = useState<Partial<Record<keyof ContactValues, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [sendError, setSendError] = useState("");
  const sending = useRef(false);
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const result = contactSchema.safeParse(Object.fromEntries(data));
    if (!result.success) {
      const nextErrors: Partial<Record<keyof ContactValues, string>> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "email" || key === "subject" || key === "message") nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      const firstKey = Object.keys(nextErrors)[0];
      if (firstKey) form.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
      setStatus("idle");
      return;
    }
    setErrors({});
    sending.current = true;
    setStatus("sending");
    setSendError("");
    window.__lovableEvents?.track?.("project.contact_email_clicked", { source: "contact_form" });
    try {
      await sendContactEmail(result.data);
      form.reset();
      setStatus("sent");
    } catch (error) {
      setSendError(error instanceof Error && error.name !== "TimeoutError" ? error.message : "The message could not be sent. Please try again or email me directly.");
      setStatus("error");
    } finally {
      sending.current = false;
    }
  };
  const errorText = (key: keyof ContactValues) => errors[key] ? <p id={`${key}-error`} className="form-error" role="alert">{errors[key]}</p> : null;

  return <section id="contact" className="content-section section-tinted"><div className="page-width">
    <div className="section-heading reveal"><div><p className="eyebrow">08 / LET’S CONNECT</p><h2 className="section-title">Let’s build <span>something great.</span></h2></div></div>
    <div className="contact-grid reveal"><div><p className="contact-intro">Have a project, collaboration idea, or opportunity? I’d love to hear from you. Let’s create something amazing together.</p>
      <a className="contact-method" href={`mailto:${portfolio.email}`} onClick={() => window.__lovableEvents?.track?.("project.contact_email_clicked", { source: "email_link" })}><Mail /><div><small>EMAIL ME</small><span>{portfolio.email}</span></div></a>
      <a className="contact-method" href={portfolio.phoneHref}><Phone /><div><small>GIVE ME A CALL</small><span>{portfolio.phone}</span></div></a>
      <div className="contact-method"><MapPin /><div><small>BASED IN</small><span>{portfolio.location}</span></div></div>
    </div><form className="contact-form" onSubmit={submit} noValidate aria-busy={status === "sending"} onChange={() => { if (status === "sent" || status === "error") setStatus("idle"); }}>
      <div className="form-row"><div className="form-field"><label htmlFor="contact-name">Your Name</label><Input id="contact-name" name="name" autoComplete="name" placeholder="Your full name" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />{errorText("name")}</div><div className="form-field"><label htmlFor="contact-email">Email Address</label><Input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />{errorText("email")}</div></div>
      <div className="form-field"><label htmlFor="contact-subject">Subject</label><Input id="contact-subject" name="subject" placeholder="What’s on your mind?" required aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? "subject-error" : undefined} />{errorText("subject")}</div>
      <div className="form-field"><label htmlFor="contact-message">Your Message</label><Textarea id="contact-message" name="message" placeholder="Tell me a little about your project or idea…" required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} />{errorText("message")}</div>
      <div className="form-footer"><Button type="submit" variant="neon" size="portfolio" disabled={status === "sending"}>{status === "sending" ? <>Sending… <LoaderCircle className="animate-spin motion-reduce:animate-none" /></> : <>Send Message <ArrowUpRight /></>}</Button></div>
      {status === "sent" && <div className="form-status" role="status">Your message was sent successfully. Thank you for getting in touch.</div>}
      {status === "error" && <p className="form-error" role="alert">{sendError} Your message is still here so you can retry.</p>}
    </form></div>
  </div></section>;
}