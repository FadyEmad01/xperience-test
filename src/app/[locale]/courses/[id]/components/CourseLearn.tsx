"use client";

import React from "react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { CheckCircle2 } from "lucide-react";
import {
  containerVariants,
  titleVariants,
  staggerItemVariants,
} from "@/lib/animations";

interface CourseLearnProps {
  outcomes: string[];
}

export default function CourseLearn({ outcomes }: CourseLearnProps) {
  const t = useTranslations("courseDetail.learn");

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="p-6 md:p-8 rounded-[28px] border border-white/10 bg-background/10 backdrop-blur-sm"
    >
      <motion.h2 variants={titleVariants} className="text-2xl font-bold mb-6">
        {t("title")}
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {outcomes.map((item, idx) => (
          <motion.div
            key={idx}
            variants={staggerItemVariants}
            className="flex gap-3 text-neutral-300 group"
          >
            <CheckCircle2 className="w-5 h-5 text-[#47B671] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
            <span className="text-sm leading-relaxed">{item}</span>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
