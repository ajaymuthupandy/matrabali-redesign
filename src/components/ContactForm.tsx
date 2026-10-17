"use client";

import { useState } from "react";

const field =
  "mt-1.5 w-full rounded border border-[#d3d3d3] bg-white px-3.5 py-2.5 text-[16px] text-ink outline-none transition-colors focus:border-accent-strong focus:ring-2 focus:ring-accent/25";

// UI only for now: no backend is wired up yet.
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex h-full min-h-72 flex-col items-start justify-center rounded border border-line bg-muted p-8" role="status">
        <h3 className="text-[24px]">Thank you!</h3>
        <p className="mt-2">We&apos;ve got your message and will get back to you soon.</p>
        <button type="button" onClick={() => setSent(false)} className="link mt-4">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <label className="block text-[14px] font-bold text-ink">
        Name
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="block text-[14px] font-bold text-ink">
        Email
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="block text-[14px] font-bold text-ink">
        Interested in
        <select name="interest" className={field} defaultValue="Guest House">
          <option>Guest House</option>
          <option>Surf Camp</option>
          <option>Coliving &amp; Coworking</option>
          <option>Apartment</option>
          <option>Pranava Yoga</option>
        </select>
      </label>
      <label className="block text-[14px] font-bold text-ink">
        Your address <span className="font-normal text-body">(optional)</span>
        <input name="address" autoComplete="street-address" className={field} />
      </label>
      <label className="block text-[14px] font-bold text-ink sm:col-span-2">
        Message
        <textarea name="message" required rows={5} className={field} placeholder="Your dates, number of guests, questions…" />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary">
          Send message
        </button>
      </div>
    </form>
  );
}
