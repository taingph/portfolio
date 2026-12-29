"use client";

import { useState, type FormEvent } from "react";
import { Mail, Phone } from "lucide-react";
import { personalInfo, socialLinks } from "@/data/personal";
import { isEmailConfigured, sendContactEmail } from "@/lib/emailjs";
import Reveal from "./Reveal";

type Status = "idle" | "sending" | "sent" | "failed";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const message = {
      fullname: String(data.get("fullname")),
      email: String(data.get("email")),
      message: String(data.get("message")),
    };

    if (!isEmailConfigured) {
      // Without EmailJS keys, hand the message to the visitor's own mail app.
      const subject = encodeURIComponent(`Portfolio message from ${message.fullname}`);
      const body = encodeURIComponent(
        `${message.message}\n\n${message.fullname}\n${message.email}`,
      );
      window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      await sendContactEmail(message);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <section className="wrap" id="contact">
      <Reveal className="contact">
        <div>
          <h2 className="heading">
            Let’s build <em>reliable AI systems</em>
          </h2>
          <p className="contact-lead">
            Have a role, project, or research idea involving LLM agents, RAG,
            multimodal document AI, or voice? Send me a message.
          </p>
          <ul className="contact-direct">
            <li>
              <Mail size={18} aria-hidden />
              <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
            </li>
            <li>
              <Phone size={18} aria-hidden />
              <a href={`tel:${personalInfo.phone.replace(/\s/g, "")}`}>{personalInfo.phone}</a>
            </li>
          </ul>
          <ul className="contact-social">
            {socialLinks
              .filter((link) => link.icon !== "mail")
              .map((link) => (
                <li key={link.name}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer">
                    {link.name}
                  </a>
                </li>
              ))}
          </ul>
        </div>
        <form onSubmit={submit}>
          <label>
            Full name
            <input name="fullname" autoComplete="name" required pattern=".*\S.*" />
          </label>
          <label>
            Email address
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Message
            <textarea name="message" rows={5} required />
          </label>
          <button className="button dark" type="submit" disabled={status === "sending"}>
            {!isEmailConfigured
              ? "Write in my mail app"
              : status === "sending"
                ? "Sending message"
                : "Send message"}
          </button>
          <p className="form-status" role="status">
            {status === "sent" && "Message sent. I’ll reply by email."}
            {status === "failed" &&
              `The message was not sent. Try again, or email ${personalInfo.email}.`}
          </p>
        </form>
      </Reveal>
    </section>
  );
}
