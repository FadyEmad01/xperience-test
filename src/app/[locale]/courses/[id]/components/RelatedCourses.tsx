"use client";

import React from "react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CourseCard } from "@/components/courses/CourseCard";
import {
  containerVariants,
  titleVariants,
  staggerItemVariants,
} from "@/lib/animations";
import type { Course } from "@/types/course";

interface RelatedCoursesProps {
  courses: Course[];
}

export default function RelatedCourses({ courses }: RelatedCoursesProps) {
  const t = useTranslations("courseDetail.related");

  if (courses.length === 0) return null;

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="space-y-6"
    >
      <motion.div
        variants={titleVariants}
        className="flex items-center justify-between"
      >
        <h2 className="text-2xl font-bold">{t("title")}</h2>
        <Button
          variant="ghost"
          className="text-[#47B671] hover:text-[#47B671] hover:bg-[#47B671]/10"
          asChild
        >
          <Link href="/courses">
            {t("viewAll")}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {courses.slice(0, 3).map((course) => (
          <motion.div key={course.id} variants={staggerItemVariants}>
            <CourseCard course={course} />
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
