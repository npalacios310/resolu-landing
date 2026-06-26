"use client";

import { useState } from "react";
import { faq } from "@/lib/content";

export function Faq() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="recursos" className="bg-canvas">
      <div className="mx-auto max-w-[840px] px-6 py-20 sm:px-7 sm:py-24">
        <h2 className="mb-9 text-center text-[clamp(28px,4vw,46px)] font-bold leading-[1.05] text-ink">
          {faq.heading}
        </h2>
        <div className="flex flex-col gap-3">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="glass overflow-hidden rounded-[14px]">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 px-[22px] py-5 text-left"
                >
                  <span className="text-[17px] font-medium text-ink">{item.q}</span>
                  <span className="flex-none text-[22px] leading-none text-accent">
                    {isOpen ? "–" : "+"}
                  </span>
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[64ch] px-[22px] pb-5 text-[15px] leading-relaxed text-ink2">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
