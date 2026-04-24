"use client";

import React from "react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { Star, Users, BookOpen, Globe, Twitter, Linkedin, Github } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import {
  containerVariants,
  titleVariants,
  fadeUpVariants,
} from "@/lib/animations";
import type { Instructor } from "@/types/course";

interface InstructorCardProps {
  instructor: Instructor;
}

export default function InstructorCard({ instructor }: InstructorCardProps) {
  const t = useTranslations("courseDetail.instructor");

  const stats = [
    { icon: Star, value: instructor.rating, label: t("rating") },
    { icon: Users, value: instructor.students.toLocaleString(), label: t("students") },
    { icon: BookOpen, value: instructor.courses, label: t("courses") },
  ];

  const socialLinks = [
    { icon: Twitter, url: instructor.socialLinks?.twitter, label: "Twitter" },
    { icon: Linkedin, url: instructor.socialLinks?.linkedin, label: "LinkedIn" },
    { icon: Github, url: instructor.socialLinks?.github, label: "GitHub" },
  ].filter((link) => link.url);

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

      <motion.div variants={fadeUpVariants}>
        <Card className="bg-background/20 backdrop-blur-3xl border-white/10 rounded-[28px] overflow-hidden">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-6 md:gap-8">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden border-2 border-white/10 ring-2 ring-[#47B671]/20">
                  <OptimizedImage
                    src={instructor.avatar}
                    alt={instructor.name}
                    width={128}
                    height={128}
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 space-y-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold">{instructor.name}</h3>
                  <p className="text-[#47B671] text-sm">{instructor.role}</p>
                </div>

                {/* Stats */}
                <div className="flex flex-wrap gap-4 md:gap-6">
                  {stats.map((stat, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                        <stat.icon className="w-4 h-4 text-[#47B671]" />
                      </div>
                      <div>
                        <p className="text-sm font-bold leading-none">{stat.value}</p>
                        <p className="text-[10px] uppercase text-neutral-500 font-medium">
                          {stat.label}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bio */}
                <p className="text-neutral-300 text-sm leading-relaxed line-clamp-3">
                  {instructor.bio}
                </p>

                {/* Social Links */}
                {socialLinks.length > 0 && (
                  <div className="flex gap-2 pt-2">
                    {socialLinks.map((social, idx) => (
                      <Button
                        key={idx}
                        variant="outline"
                        size="icon"
                        className="w-9 h-9 rounded-full border-white/10 hover:bg-white/5 hover:border-[#47B671]/30"
                        asChild
                      >
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                        >
                          <social.icon className="w-4 h-4 text-neutral-400" />
                        </a>
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.section>
  );
}
