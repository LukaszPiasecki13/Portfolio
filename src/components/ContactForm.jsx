import { useEffect, useRef, useState } from "react";
import { profile } from "../data/profile.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Field names are the variables of the EmailJS template.
const fields = [
  { name: "name", label: "Name", autoComplete: "name", error: "Please enter your name." },
  {
    name: "email",
    label: "Email",
    type: "email",
    autoComplete: "email",
    error: "Please enter a valid email address.",
    isValid: (value) => EMAIL_PATTERN.test(value),
  },
  { name: "title", label: "Subject", autoComplete: "off", error: "Please enter a subject." },
  { name: "message", label: "Message", multiline: true, error: "Please enter a message." },
];

const validate = (values) =>
  Object.fromEntries(
    fields
      .filter(({ name, isValid = Boolean }) => !isValid(values[name].trim()))
      .map(({ name, error }) => [name, error]),
  );

export default function ContactForm() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("loading"); // loading | idle | sending | sent | error
  const outcomeRef = useRef(null);
  const [errors, setErrors] = useState({});

  // The prerendered form cannot send anything until React has taken over.
  useEffect(() => setStatus("idle"), []);

  // Moving focus to the outcome makes screen readers announce it.
  useEffect(() => outcomeRef.current?.focus(), [status]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = formRef.current;
    const values = Object.fromEntries(new FormData(form));
    // Honeypot: people never see this field, bots usually fill it in.
    if (values.website) {
      setStatus("sent");
      return;
    }
    const found = validate(values);
    setErrors(found);
    const firstInvalid = fields.find(({ name }) => found[name]);
    if (firstInvalid) {
      form.elements[firstInvalid.name].focus();
      return;
    }

    setStatus("sending");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.sendForm("service_a8o1lbs", "template_sijpyek", form, {
        publicKey: "nRagWkW5Cw17IUA37",
      });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <p ref={outcomeRef} className="form-status" tabIndex={-1}>
        Thank you, your message has been sent. I will reply by email.
      </p>
    );
  }

  return (
    <form ref={formRef} className="contact-form" noValidate onSubmit={handleSubmit}>
      <input
        className="honeypot"
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      {fields.map(({ name, label, type = "text", autoComplete, multiline }) => {
        const Control = multiline ? "textarea" : "input";
        return (
          <div key={name} className={`field field-${name}`}>
            <label htmlFor={`contact-field-${name}`}>{label}</label>
            <Control
              id={`contact-field-${name}`}
              name={name}
              type={multiline ? undefined : type}
              rows={multiline ? 5 : undefined}
              autoComplete={autoComplete}
              required
              aria-invalid={errors[name] ? true : undefined}
              aria-describedby={errors[name] ? `contact-field-${name}-error` : undefined}
            />
            {errors[name] && (
              <p id={`contact-field-${name}-error`} className="field-error">
                {errors[name]}
              </p>
            )}
          </div>
        );
      })}
      {status === "error" && (
        <p ref={outcomeRef} className="field-error" tabIndex={-1}>
          The message was not sent. Please try again or write to {profile.email}.
        </p>
      )}
      <button
        type="submit"
        className="button"
        disabled={status === "loading"}
        aria-disabled={status === "sending" ? true : undefined}
      >
        {status === "sending" ? "Sending" : "Send message"}
      </button>
      <noscript>
        <p>The form needs JavaScript. Please write to {profile.email} instead.</p>
      </noscript>
    </form>
  );
}
