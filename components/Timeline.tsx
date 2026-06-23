"use client";

import { motion } from "framer-motion";

interface TimelineItem {
  period: string;
  company: string;
  brand: string;
  role: string;
}

const timelineData: TimelineItem[] = [
  {
    period: "2023 — Present",
    company: "Lung Feng Group",
    brand: "Rich Steps / TSUBO",
    role: "Mid-level Designer / Planning Lead",
  },
  {
    period: "2021 — 2023",
    company: "K-BOXING Group",
    brand: "KBXNG",
    role: "Mid-level Footwear Designer",
  },
  {
    period: "2020 — 2021",
    company: "XTEP",
    brand: "Running Footwear Division",
    role: "Running Footwear Designer",
  },
  {
    period: "2018 — 2020",
    company: "ERKE",
    brand: "Cross-Training / Lifestyle",
    role: "Footwear Designer",
  },
  {
    period: "2017",
    company: "Nanjing Dahe Media",
    brand: "",
    role: "Graphic Designer",
  },
  {
    period: "2016",
    company: "Snowscape Technology",
    brand: "Startup",
    role: "Industrial Designer",
  },
];

export default function Timeline() {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 hidden md:block" />

      <div className="space-y-12">
        {timelineData.map((item, i) => (
          <motion.div
            key={item.period}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className={`relative flex flex-col md:flex-row items-start gap-4 md:gap-8 ${
              i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Content */}
            <div
              className={`md:w-1/2 ${
                i % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"
              }`}
            >
              <p className="text-xs uppercase tracking-wider text-muted mb-1">
                {item.period}
              </p>
              <h4 className="text-lg font-bold">{item.company}</h4>
              {item.brand && (
                <p className="text-sm text-muted">{item.brand}</p>
              )}
              <p className="text-sm text-muted mt-1">{item.role}</p>
            </div>
            {/* Spacer for other side */}
            <div className="hidden md:block md:w-1/2" />
            {/* Dot on timeline */}
            <div className="hidden md:block absolute left-1/2 top-1 w-3 h-3 bg-foreground rounded-full -translate-x-1/2" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
