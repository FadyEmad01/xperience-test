"use client";

import React from "react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { Check, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  containerVariants,
  titleVariants,
  staggerItemVariants,
  scaleFadeVariants,
} from "@/lib/animations";

interface CourseRequirementsProps {
  requirements: string[];
  targetAudience: string[];
}

export default function CourseRequirements({
  requirements,
  targetAudience,
}: CourseRequirementsProps) {
  const t = useTranslations("courseDetail.requirements");

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      {/* Requirements */}
      <motion.div variants={scaleFadeVariants}>
        <Card className="h-full bg-background/10 backdrop-blur-sm border-white/10 rounded-[28px]">
          <CardContent className="p-6 space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#47B671]/10 flex items-center justify-center">
                <Check className="w-4 h-4 text-[#47B671]" />
              </div>
              {t("title")}
            </h3>
            <ul className="space-y-3">
              {requirements.map((req, idx) => (
                <motion.li
                  key={idx}
                  variants={staggerItemVariants}
                  className="flex items-start gap-3 text-sm text-neutral-300"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#47B671] mt-2 shrink-0" />
                  {req}
                </motion.li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </motion.div>

      {/* Target Audience */}
      <motion.div variants={scaleFadeVariants}>
        <Card className="h-full bg-background/10 backdrop-blur-sm border-white/10 rounded-[28px]">
          <CardContent className="p-6 space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#47B671]/10 flex items-center justify-center">
                <Users className="w-4 h-4 text-[#47B671]" />
              </div>
              {t("targetAudience")}
            </h3>
            <ul className="space-y-3">
              {targetAudience.map((audience, idx) => (
                <motion.li
                  key={idx}
                  variants={staggerItemVariants}
                  className="flex items-start gap-3 text-sm text-neutral-300"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#47B671] mt-2 shrink-0" />
                  {audience}
                </motion.li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </motion.div>
    </motion.section>
  );
}
