"use client";

import React from "react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { Star, Users, Globe, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import {
  containerVariants,
  fadeUpVariants,
  titleVariants,
} from "@/lib/animations";
import type { Course } from "@/types/course";

interface CourseHeroProps {
  course: Course;
}

export default function CourseHero({ course }: CourseHeroProps) {
  const t = useTranslations("courseDetail.hero");

  const discount = Math.round(
    ((course.price.original - course.price.current) / course.price.original) * 100
  );

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Back Link */}
      <motion.div variants={fadeUpVariants}>
        <Link
          href="/courses"
          className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors duration-300"
        >
          <ArrowLeft className="w-4 h-4" />
          {t("backToCourses")}
        </Link>
      </motion.div>

      {/* Badges */}
      <motion.div variants={fadeUpVariants} className="flex flex-wrap gap-3">
        <Badge className="px-3 py-1 rounded-full bg-[#47B671]/10 text-[#47B671] text-xs font-bold uppercase tracking-widest border border-[#47B671]/20 hover:bg-[#47B671]/20">
          {course.category}
        </Badge>
        <Badge className="px-3 py-1 rounded-full bg-white/5 text-white/70 text-xs border border-white/10 hover:bg-white/10">
          {course.level.toUpperCase()}
        </Badge>
        {discount > 0 && (
          <Badge className="px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-xs border border-red-500/20 hover:bg-red-500/20">
            -{discount}%
          </Badge>
        )}
      </motion.div>

      {/* Title */}
      <motion.h1
        variants={titleVariants}
        className="text-4xl md:text-5xl font-bold leading-tight effect-font-hero effect-font-gradient effect-font-styling"
      >
        {course.title}
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        variants={fadeUpVariants}
        className="text-xl text-text-secondary leading-relaxed"
      >
        {course.subtitle}
      </motion.p>

      {/* Stats */}
      <motion.div
        variants={fadeUpVariants}
        className="flex flex-wrap items-center gap-6 text-sm text-neutral-300"
      >
        <div className="flex items-center gap-1.5">
          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          <span className="font-bold text-white">{course.rating}</span>
          <span className="text-neutral-500">
            ({course.reviews} {t("ratingLabel")})
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <Users className="w-4 h-4 text-neutral-500" />
          <span>
            {course.students.toLocaleString()} {t("studentsLabel")}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <Globe className="w-4 h-4 text-neutral-500" />
          <span>{course.language}</span>
        </div>
      </motion.div>

      {/* Instructor */}
      <motion.div
        variants={fadeUpVariants}
        className="flex items-center gap-4 pt-4"
      >
        <div className="w-12 h-12 rounded-full border border-white/10 overflow-hidden">
          <OptimizedImage
            src={course.instructor.avatar}
            alt={course.instructor.name}
            width={48}
            height={48}
            className="object-cover w-full h-full"
          />
        </div>
        <div>
          <p className="text-sm text-neutral-400">{t("createdBy")}</p>
          <p className="text-white font-medium hover:text-[#47B671] transition-colors cursor-pointer">
            {course.instructor.name}
          </p>
        </div>
      </motion.div>

      {/* Tags */}
      <motion.div variants={fadeUpVariants} className="flex flex-wrap gap-2">
        {course.tags.slice(0, 5).map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 text-xs bg-white/5 text-neutral-400 rounded-md border border-white/5"
          >
            {tag}
          </span>
        ))}
      </motion.div>
    </motion.section>
  );
}
