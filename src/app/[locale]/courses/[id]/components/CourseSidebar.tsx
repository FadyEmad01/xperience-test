"use client";

import React from "react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import {
  Clock,
  BookOpen,
  Award,
  Globe,
  Briefcase,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog";
import { visualVariants, fadeUpVariants } from "@/lib/animations";
import type { Course } from "@/types/course";

interface CourseSidebarProps {
  course: Course;
}

export default function CourseSidebar({ course }: CourseSidebarProps) {
  const t = useTranslations("courseDetail.sidebar");

  const discount = Math.round(
    ((course.price.original - course.price.current) / course.price.original) * 100
  );

  const features = [
    {
      icon: Clock,
      text: t("featureHours", { hours: course.totalHours }),
    },
    {
      icon: BookOpen,
      text: t("featureLessons", { count: course.totalLessons }),
    },
    ...(course.hasCertificate
      ? [{ icon: Award, text: t("featureCertificate") }]
      : []),
    ...(course.hasInternship
      ? [{ icon: Briefcase, text: t("featureInternship") }]
      : []),
    { icon: Globe, text: t("featureLifetime") },
  ];

  return (
    <motion.div
      variants={visualVariants}
      initial="hidden"
      animate="visible"
      className="lg:sticky lg:top-24"
    >
      {/* Main Card */}
      <div className="bg-background/20 backdrop-blur-3xl rounded-4xl border ring-1 ring-border/50 shadow-lg shadow-zinc-950/15 overflow-hidden">
        {/* Video Preview */}
        <div className="p-1">
          <div className="aspect-video relative group overflow-hidden rounded-[28px]">
            {course.previewVideo ? (
              <HeroVideoDialog
                videoSrc={course.previewVideo}
                thumbnailSrc={course.image}
                thumbnailAlt={course.title}
                animationStyle="from-center"
              />
            ) : (
              <div className="w-full h-full bg-zinc-900 flex items-center justify-center">
                <span className="text-neutral-500 text-sm">No preview available</span>
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Pricing */}
          <div className="space-y-2">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-white">
                ${course.price.current}
              </span>
              <span className="text-xl text-neutral-500 line-through">
                ${course.price.original}
              </span>
            </div>
            {discount > 0 && (
              <Badge className="bg-red-500/10 text-red-400 border border-red-500/20">
                {t("discount", { amount: discount })}
              </Badge>
            )}
          </div>

          {/* CTA Button */}
          <Button className="btn-primary w-full py-6 text-lg font-bold text-black rounded-xl hover:opacity-90 transition-opacity">
            {t("enrollButton")}
          </Button>

          {/* Features */}
          <div className="space-y-4 pt-4 border-t border-white/5">
            <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">
              {t("includes")}
            </p>
            <div className="space-y-3">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={fadeUpVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3 text-neutral-300 text-sm"
                >
                  <div className="w-5 h-5 rounded-full bg-[#47B671]/10 flex items-center justify-center">
                    <Check className="w-3 h-3 text-[#47B671]" />
                  </div>
                  <span>{feature.text}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Meta Info */}
          <div className="pt-4 border-t border-white/5 space-y-2 text-xs text-neutral-500">
            <div className="flex justify-between">
              <span>Last updated:</span>
              <span className="text-neutral-400">{course.lastUpdated}</span>
            </div>
            <div className="flex justify-between">
              <span>Language:</span>
              <span className="text-neutral-400">{course.language}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
