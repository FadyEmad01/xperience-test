"use client";

import React from "react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { Star, ThumbsUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import {
  containerVariants,
  titleVariants,
  scaleFadeVariants,
  staggerItemVariants,
} from "@/lib/animations";
import type { Review } from "@/types/course";

interface CourseReviewsProps {
  reviews: Review[];
  rating: number;
  reviewCount: number;
}

export default function CourseReviews({
  reviews,
  rating,
  reviewCount,
}: CourseReviewsProps) {
  const t = useTranslations("courseDetail.reviews");

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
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
          <div className="flex items-center gap-2 mt-1">
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              <span className="font-bold text-white">{rating}</span>
            </div>
            <span className="text-neutral-500">
              • {t("count", { count: reviewCount })}
            </span>
          </div>
        </div>
        <Button
          variant="outline"
          className="self-start sm:self-auto border-white/10 hover:bg-white/5"
        >
          {t("writeReview")}
        </Button>
      </motion.div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 gap-4">
        {reviews.slice(0, 4).map((review) => (
          <motion.div key={review.id} variants={scaleFadeVariants}>
            <Card className="bg-background/10 backdrop-blur-sm border-white/10 rounded-2xl hover:border-white/20 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10 flex-shrink-0">
                    <OptimizedImage
                      src={review.userAvatar}
                      alt={review.userName}
                      width={48}
                      height={48}
                      className="object-cover w-full h-full"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h4 className="font-semibold text-white">
                        {review.userName}
                      </h4>
                      <span className="text-xs text-neutral-500">
                        {formatDate(review.date)}
                      </span>
                    </div>

                    {/* Stars */}
                    <div className="flex items-center gap-0.5 mb-3">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-neutral-600"
                          }`}
                        />
                      ))}
                    </div>

                    {/* Comment */}
                    <p className="text-sm text-neutral-300 leading-relaxed">
                      {review.comment}
                    </p>

                    {/* Helpful */}
                    <div className="flex items-center gap-2 mt-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 px-3 text-xs text-neutral-500 hover:text-white hover:bg-white/5"
                      >
                        <ThumbsUp className="w-3 h-3 mr-1" />
                        {t("helpful")} ({review.helpful})
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Show more button if there are more reviews */}
      {reviews.length > 4 && (
        <motion.div variants={staggerItemVariants} className="text-center pt-4">
          <Button
            variant="outline"
            className="border-white/10 hover:bg-white/5"
          >
            View all {reviews.length} reviews
          </Button>
        </motion.div>
      )}
    </motion.section>
  );
}
