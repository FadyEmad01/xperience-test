"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { PlayCircle, Clock, ChevronDown, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  containerVariants,
  fadeUpVariants,
  titleVariants,
  staggerItemVariants,
} from "@/lib/animations";
import type { Module, Lesson } from "@/types/course";

interface CourseContentProps {
  modules: Module[];
  totalHours: number;
  totalLessons: number;
}

export default function CourseContent({
  modules,
  totalHours,
  totalLessons,
}: CourseContentProps) {
  const t = useTranslations("courseDetail.content");
  const [openItems, setOpenItems] = useState<string[]>([]);
  const allItems = modules.map((m) => m.id);
  const allExpanded = openItems.length === modules.length;

  const toggleAll = () => {
    if (allExpanded) {
      setOpenItems([]);
    } else {
      setOpenItems(allItems);
    }
  };

  const getLessonIcon = (type: Lesson["type"]) => {
    switch (type) {
      case "video":
        return <PlayCircle className="w-4 h-4" />;
      case "quiz":
        return <BookOpen className="w-4 h-4" />;
      case "exercise":
        return <Clock className="w-4 h-4" />;
      default:
        return <PlayCircle className="w-4 h-4" />;
    }
  };

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="space-y-6"
    >
      {/* Header */}
      <motion.div
        variants={titleVariants}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h2 className="text-2xl font-bold">{t("title")}</h2>
          <p className="text-sm text-neutral-500 mt-1">
            {t("modulesCount", { count: modules.length })} •{" "}
            {t("lessonsCount", { count: totalLessons })} •{" "}
            {t("duration", { hours: totalHours })}
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={toggleAll}
          className="self-start sm:self-auto border-white/10 hover:bg-white/5"
        >
          {allExpanded ? t("collapseAll") : t("expandAll")}
        </Button>
      </motion.div>

      {/* Accordion */}
      <Accordion
        type="multiple"
        value={openItems}
        onValueChange={setOpenItems}
        className="space-y-3"
      >
        {modules.map((module, idx) => (
          <motion.div key={module.id} variants={staggerItemVariants}>
            <AccordionItem
              value={module.id}
              className="border border-white/10 bg-background/10 backdrop-blur-sm rounded-2xl overflow-hidden"
            >
              <AccordionTrigger className="hover:no-underline px-4 py-4 [&[data-state=open]]:border-b border-white/5">
                <div className="flex flex-col items-start text-left gap-1">
                  <span className="text-[#47B671] text-xs font-mono">
                    Module {idx + 1}
                  </span>
                  <span className="text-lg font-semibold text-white">
                    {module.title}
                  </span>
                  {module.description && (
                    <span className="text-sm text-neutral-400">
                      {module.description}
                    </span>
                  )}
                  <span className="text-xs text-neutral-500">
                    {module.lessons.length} lessons
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-0">
                <div className="divide-y divide-white/5">
                  {module.lessons.map((lesson, lessonIdx) => (
                    <motion.div
                      key={lesson.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: lessonIdx * 0.05 }}
                      className="flex items-center justify-between p-3 hover:bg-white/5 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-neutral-500 text-xs font-mono w-6">
                          {lessonIdx + 1}
                        </span>
                        <span className="text-neutral-400 group-hover:text-[#47B671] transition-colors">
                          {getLessonIcon(lesson.type)}
                        </span>
                        <span className="text-sm text-neutral-300">
                          {lesson.title}
                        </span>
                        {lesson.isPreview && (
                          <Badge
                            variant="outline"
                            className="text-[10px] border-[#47B671]/30 text-[#47B671]"
                          >
                            {t("preview")}
                          </Badge>
                        )}
                      </div>
                      <span className="text-xs text-neutral-500 font-mono">
                        {lesson.duration}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </motion.div>
        ))}
      </Accordion>
    </motion.section>
  );
}
