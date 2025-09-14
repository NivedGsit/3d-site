"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  { q: "Is there a free trial?", a: "Yes, you can try TradeFlow free for 14 days with no credit card required." },
  {
    q: "Do you offer support?",
    a: "All plans include support. Growth and Enterprise get priority and dedicated channels.",
  },
  {
    q: "How secure is the platform?",
    a: "We use industry-standard encryption, regular audits, and strict access controls.",
  },
  { q: "Can we integrate our systems?", a: "Yes, we offer REST APIs and webhooks with extensive documentation." },
]

export function FAQ() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20">
      <h2 className="text-center text-3xl font-semibold md:text-4xl">FAQs</h2>
      <Accordion type="single" collapsible className="mt-8 space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem
            key={i}
            value={`item-${i}`}
            className="rounded-xl border border-white/10 bg-white/5 px-4 backdrop-blur"
          >
            <AccordionTrigger className="text-left text-white/90 hover:no-underline">{f.q}</AccordionTrigger>
            <AccordionContent className="text-white/70">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
