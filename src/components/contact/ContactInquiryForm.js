"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { FiCheck } from "react-icons/fi";

const SUBJECT_OPTIONS = [
  "Order & Delivery Support",
  "Bespoke Bridal & Custom Tailoring",
  "Size & Fabric Consultation",
  "Wholesale / Press",
];

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  subject: SUBJECT_OPTIONS[0],
  message: "",
};

function validateForm(values) {
  const errors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  const normalizedPhone = values.phone.replace(/[\s\-()]/g, "");
  const bdPhonePattern = /^(?:\+?880|0)?1[3-9]\d{8}$/;
  if (!values.phone.trim()) {
    errors.phone = "Please enter your phone number.";
  } else if (!bdPhonePattern.test(normalizedPhone)) {
    errors.phone = "Enter a valid BD number (e.g. +880 1700-000000 or 017XXXXXXXX).";
  }

  if (!values.subject) {
    errors.subject = "Please select an inquiry subject.";
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "Please share at least 10 characters about how we can assist you.";
  }

  return errors;
}

export default function ContactInquiryForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedData({
      ...formData,
      referenceId: `SHK-${Math.floor(100000 + Math.random() * 900000)}`,
    });
    setErrors({});
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmittedData(null);
  };

  const inputBaseClass =
    "w-full min-w-0 rounded-xl border bg-[#fdfdfd] px-3.5 py-2.5 text-[13px] text-[#091b36] outline-none transition-colors placeholder:text-[#94a3b8] sm:text-[14px]";

  if (submittedData) {
    return (
      <div className="flex h-full min-w-0 flex-col justify-between rounded-[24px] border border-[#2796b4]/25 bg-white p-5 shadow-[0_12px_36px_rgba(9,27,54,0.06)] sm:p-8">
        <div className="flex flex-col items-start gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#091b36] text-[#62d4ff] shadow-[0_8px_20px_rgba(9,27,54,0.16)]">
            <FiCheck
              aria-hidden="true"
              className="size-6 shrink-0"
            />
          </div>

          <span className="rounded-full bg-[#e6f7fc] px-3 py-1 text-[11px] font-semibold tracking-[0.9px] text-[#0f5b78] uppercase">
            Inquiry Received
          </span>

          <h2 className="break-words text-[22px] font-bold leading-tight text-[#091b36] sm:text-[26px]">
            Thank You, {submittedData.fullName}
          </h2>

          <p className="break-words text-[14px] leading-6 text-[#05080f] md:text-[13px] md:text-[#475569] sm:text-[14px]">
            Your message has been routed to our Dhaka Client Concierge desk. A
            dedicated stylist or care specialist will respond within 4 business
            hours (Sat – Thu, 10:00 AM – 9:00 PM).
          </p>

          <div className="mt-2 w-full rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
            <dl className="flex flex-col gap-2.5 text-[14px] md:text-[12px] sm:text-[13px]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2e8f0] pb-2">
                <dt className="font-medium text-[#05080f] md:text-[#64748b]">Reference</dt>
                <dd className="font-semibold text-[#05080f] md:text-[#091b36]">
                  {submittedData.referenceId}
                </dd>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2e8f0] pb-2">
                <dt className="font-medium text-[#05080f] md:text-[#64748b]">Subject</dt>
                <dd className="font-semibold text-[#0f5b78]">
                  {submittedData.subject}
                </dd>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <dt className="font-medium text-[#05080f] md:text-[#64748b]">Reply To</dt>
                <dd className="break-all font-medium text-[#05080f] md:text-[#091b36]">
                  {submittedData.email}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button
            className="!h-11 !rounded-full !bg-[#091b36] !px-6 !text-[13px] !font-semibold !text-white hover:!bg-[#0f294d]"
            onClick={handleReset}
            type="button"
          >
            Send Another Inquiry
          </Button>
          <a
            className="text-[13px] font-semibold text-[#2796b4] transition-colors hover:text-[#091b36]"
            href="tel:+8801700000000"
          >
            Need urgent help? Call +880 1700-000000
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      aria-label="Client Concierge Inquiry Form"
      className="flex min-w-0 flex-col gap-5 rounded-[24px] border border-[#e2e8f0] bg-white p-5 shadow-[0_12px_36px_rgba(9,27,54,0.06)] sm:p-8"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="flex flex-col gap-1.5 border-b border-[#f1f5f9] pb-4">
        <span className="text-[12px] font-semibold tracking-[1px] text-[#2796b4] uppercase md:text-[11px]">
          Private Concierge Desk
        </span>
        <h2 className="text-[20px] font-bold leading-snug text-[#05080f] md:text-[#091b36] sm:text-[24px]">
          Send Us a Message
        </h2>
        <p className="text-[14px] leading-6 text-[#05080f] md:text-[13px] md:leading-5 md:text-[#64748b]">
          Share your tailoring preferences, sizing questions, or order ID and
          our Banani atelier team will assist you personally.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-1.5">
          <label
            className="text-[12px] font-semibold text-[#091b36]"
            htmlFor="contact-fullName"
          >
            Full Name <span className="text-[#be123c]">*</span>
          </label>
          <input
            aria-describedby={errors.fullName ? "error-fullName" : undefined}
            aria-invalid={Boolean(errors.fullName)}
            className={`${inputBaseClass} ${
              errors.fullName
                ? "border-[#e11d48] focus:border-[#e11d48]"
                : "border-[#cbd5e1] focus:border-[#2796b4]"
            }`}
            id="contact-fullName"
            name="fullName"
            onChange={handleChange}
            placeholder="e.g. Tasnim Rahman"
            type="text"
            value={formData.fullName}
          />
          {errors.fullName && (
            <p className="text-[11px] font-medium text-[#be123c]" id="error-fullName">
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-1.5">
          <label
            className="text-[12px] font-semibold text-[#091b36]"
            htmlFor="contact-email"
          >
            Email Address <span className="text-[#be123c]">*</span>
          </label>
          <input
            aria-describedby={errors.email ? "error-email" : undefined}
            aria-invalid={Boolean(errors.email)}
            className={`${inputBaseClass} ${
              errors.email
                ? "border-[#e11d48] focus:border-[#e11d48]"
                : "border-[#cbd5e1] focus:border-[#2796b4]"
            }`}
            id="contact-email"
            name="email"
            onChange={handleChange}
            placeholder="you@example.com"
            type="email"
            value={formData.email}
          />
          {errors.email && (
            <p className="text-[11px] font-medium text-[#be123c]" id="error-email">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-1.5">
          <label
            className="text-[12px] font-semibold text-[#091b36]"
            htmlFor="contact-phone"
          >
            Phone Number (BD) <span className="text-[#be123c]">*</span>
          </label>
          <input
            aria-describedby={errors.phone ? "error-phone" : undefined}
            aria-invalid={Boolean(errors.phone)}
            className={`${inputBaseClass} ${
              errors.phone
                ? "border-[#e11d48] focus:border-[#e11d48]"
                : "border-[#cbd5e1] focus:border-[#2796b4]"
            }`}
            id="contact-phone"
            name="phone"
            onChange={handleChange}
            placeholder="+880 17XX-XXXXXX"
            type="tel"
            value={formData.phone}
          />
          {errors.phone && (
            <p className="text-[11px] font-medium text-[#be123c]" id="error-phone">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-1.5">
          <label
            className="text-[12px] font-semibold text-[#091b36]"
            htmlFor="contact-subject"
          >
            Inquiry Subject <span className="text-[#be123c]">*</span>
          </label>
          <select
            aria-describedby={errors.subject ? "error-subject" : undefined}
            aria-invalid={Boolean(errors.subject)}
            className={`${inputBaseClass} border-[#cbd5e1] focus:border-[#2796b4]`}
            id="contact-subject"
            name="subject"
            onChange={handleChange}
            value={formData.subject}
          >
            {SUBJECT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.subject && (
            <p className="text-[11px] font-medium text-[#be123c]" id="error-subject">
              {errors.subject}
            </p>
          )}
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-1.5">
        <label
          className="text-[12px] font-semibold text-[#091b36]"
          htmlFor="contact-message"
        >
          Message <span className="text-[#be123c]">*</span>
        </label>
        <textarea
          aria-describedby={errors.message ? "error-message" : undefined}
          aria-invalid={Boolean(errors.message)}
          className={`${inputBaseClass} min-h-[132px] resize-y ${
            errors.message
              ? "border-[#e11d48] focus:border-[#e11d48]"
              : "border-[#cbd5e1] focus:border-[#2796b4]"
          }`}
          id="contact-message"
          name="message"
          onChange={handleChange}
          placeholder="Tell us about your event date, preferred silhouette, sizing needs, or order reference..."
          rows={5}
          value={formData.message}
        />
        {errors.message && (
          <p className="text-[11px] font-medium text-[#be123c]" id="error-message">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] leading-4 text-[#64748b]">
          Typical response time: under 4 hours during atelier hours.
        </p>
        <Button
          className="!h-11 w-full !rounded-full !bg-[linear-gradient(109.65deg,#2796b4_11.68%,#01c0fb_95.23%)] !px-7 !text-[13px] !font-semibold !text-white shadow-[0_6px_18px_rgba(8,120,209,0.25)] sm:w-auto"
          type="submit"
        >
          Send Concierge Inquiry
        </Button>
      </div>
    </form>
  );
}
