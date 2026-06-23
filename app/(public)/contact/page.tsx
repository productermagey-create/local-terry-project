"use client";

import { motion } from "framer-motion";

const contactLinks = [
  {
    label: "Email",
    value: "vilyw2013@163.com",
    href: "mailto:vilyw2013@163.com",
  },
  {
    label: "Behance",
    value: "behance.net/terryyang",
    href: "#",
  },
  {
    label: "Instagram",
    value: "@terryyang.design",
    href: "#",
  },
  {
    label: "LinkedIn",
    value: "Terry Yang",
    href: "#",
  },
];

export default function ContactPage() {
  return (
    <section className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl"
      >
        <p className="text-xs uppercase tracking-wider text-muted mb-4">
          Contact
        </p>
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Let&apos;s Connect
        </h1>
        <p className="text-lg text-muted leading-relaxed mb-16">
          Interested in collaborating or have a project in mind? I&apos;d love to
          hear from you. Feel free to reach out through any of the channels
          below.
        </p>

        <div className="space-y-8">
          {contactLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
              className="group block border-b border-border pb-6"
            >
              <p className="text-xs uppercase tracking-wider text-muted mb-1">
                {link.label}
              </p>
              <p className="text-xl font-bold group-hover:opacity-70 transition-opacity">
                {link.value}
              </p>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
