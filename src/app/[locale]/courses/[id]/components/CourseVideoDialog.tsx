"use client";

import React from "react";
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog";

interface CourseVideoDialogProps {
  videoSrc: string;
  thumbnailSrc: string;
  thumbnailAlt: string;
}

export default function CourseVideoDialog({
  videoSrc,
  thumbnailSrc,
  thumbnailAlt,
}: CourseVideoDialogProps) {
  return (
    <HeroVideoDialog
      videoSrc={videoSrc}
      thumbnailSrc={thumbnailSrc}
      thumbnailAlt={thumbnailAlt}
      animationStyle="from-center"
    />
  );
}
