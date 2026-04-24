"use client";

import React from "react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  containerVariants,
  titleVariants,
  staggerItemVariants,
} from "@/lib/animations";
import type { FAQ } from "@/types/course";

interface CourseFAQProps {
  faqs: FAQ[];
}

export default function CourseFAQ({ faqs }: CourseFAQProps) {
  const t = useTranslations("courseDetail.faq");

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="space-y-6"
    >
      <motion.h2 variants={titleVariants} className="text-2xl font-bold">
        {t("title")}
      </motion.h2>

      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, idx) => (
          <motion.div key={faq.id} variants={staggerItemVariants}>
            <AccordionItem
              value={faq.id}
              className="border border-white/10 bg-background/10 backdrop-blur-sm rounded-2xl px-4 overflow-hidden"
            >
              <AccordionTrigger className="hover:no-underline text-left py-4 text-white font-medium">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-neutral-300 text-sm leading-relaxed pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          </motion.div>
        ))}
      </Accordion>
    </motion.section>
  );
}
