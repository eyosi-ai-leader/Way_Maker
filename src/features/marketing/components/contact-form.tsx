"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { contactTopics } from "@/features/marketing/content";

export function ContactForm() {
  const [topic, setTopic] = useState(contactTopics[0]);
  const [submitted, setSubmitted] = useState(false);

  // Any element with data-topic="..." (e.g. "Become a Partner") pre-selects the topic.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const trigger = target.closest<HTMLElement>("[data-topic]");
      if (trigger?.dataset.topic) setTopic(trigger.dataset.topic);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: send the data to an API route / server action / email service here.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="p-[30px] text-center">
        <div className="ico mx-auto mb-3">✓</div>
        <h3>Thank you!</h3>
        <p>We’ll be in touch soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-[14px]">
      <input
        className="field"
        name="name"
        required
        placeholder="Your name"
        aria-label="Name"
        autoComplete="name"
      />
      <input
        className="field"
        name="email"
        type="email"
        required
        placeholder="Email address"
        aria-label="Email"
        autoComplete="email"
      />
      <select
        className="field"
        name="topic"
        aria-label="Topic"
        value={topic}
        onChange={(event) => setTopic(event.target.value)}
      >
        {contactTopics.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      <textarea
        className="field"
        name="message"
        rows={4}
        placeholder="How can we help?"
        aria-label="Message"
      />
      <Button type="submit" className="justify-center">
        Send Message
      </Button>
    </form>
  );
}