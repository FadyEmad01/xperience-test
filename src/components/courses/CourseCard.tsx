// components/courses/CourseCard.tsx
'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, BookOpen, Users, Star, CheckCircle2, Award, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { HeroVideoDialog } from '@/components/ui/hero-video-dialog';
import { Course } from '@/types/course';
import Link from 'next/link';
import { CourseModal } from './CourseModal';

interface CourseCardProps {
    course: Course;
}

const levelConfig = {
    beginner: { label: 'Beginner', color: 'bg-green-500/20 text-green-400' },
    intermediate: { label: 'Intermediate', color: 'bg-yellow-500/20 text-yellow-400' },
    advanced: { label: 'Advanced', color: 'bg-red-500/20 text-red-400' },
};

const glowVariants = {
    hidden: { opacity: 0, scale: 1 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.4, ease: 'easeOut' as const },
    },
    exit: {
        opacity: 0,
        scale: 1,
        transition: { duration: 0.3, ease: 'easeIn' as const },
    },
};

export function CourseCard({ course }: CourseCardProps) {
    const [isHovered, setIsHovered] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const levelInfo = levelConfig[course.level];

    const handleEnrollClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsModalOpen(true);
    };

    return (
        <>
            <motion.div
                initial={{ opacity: 0, filter: 'blur(10px)' }}
                animate={{ opacity: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="relative bg-background shadow-xs rounded-3xl overflow-hidden group"
                style={{
                    background: `
                        linear-gradient(rgb(0, 0, 0), rgb(0, 0, 0)) padding-box,
                        linear-gradient(180deg, rgba(255, 255, 255, 0.1) 0%, rgb(0, 0, 0) 50%) border-box
                    `,
                    border: "2px solid transparent",
                }}
            >
                {/* Glow effect on hover */}
                <AnimatePresence>
                    {isHovered && (
                        <motion.div
                            variants={glowVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="absolute left-1/2 top-0 z-0 h-[300px] w-[80%] -translate-x-1/2 pointer-events-none"
                            style={{
                                background: `radial-gradient(50% 100% at 50% 0%, rgba(34, 197, 94, 0.1) 0%, rgba(0,0,0,0) 100%)`,
                            }}
                        />
                    )}
                </AnimatePresence>

                <div className="relative z-10 mb-6">
                    {/* Course Image / Video Preview */}
                    <div className="relative aspect-[16/11]">
                        <div className="mask-b-from-60% relative w-full h-full">
                            {course.previewVideo ? (
                                <HeroVideoDialog
                                    imageRounded="rounded-t-[20px]"
                                    className="block w-full h-full"
                                    animationStyle="from-center"
                                    videoSrc={course.previewVideo}
                                    thumbnailSrc={course.image}
                                    thumbnailAlt={course.title}
                                />
                            ) : (
                                <img
                                    src={course.image}
                                    alt={course.title}
                                    className="w-full h-full object-cover"
                                />
                            )}
                        </div>

                        {/* Badges */}
                        {/* <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                            <span className={cn("px-2.5 py-1 text-xs font-medium rounded-full", levelInfo.color)}>
                                {levelInfo.label}
                            </span>
                            {course.hasInternship && (
                                <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-purple-500/20 text-purple-400 flex items-center gap-1">
                                    <Award className="w-3 h-3" />
                                    Internship
                                </span>
                            )}
                        </div> */}

                        {/* Stats Overlay */}
                        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-2 md:gap-3 pointer-events-none">
                            <div className="flex items-center gap-1 text-xs text-white/90">
                                <Clock className="w-3.5 h-3.5" />
                                <span>{course.totalHours}h</span>
                            </div>
                            {course.totalLessons && (
                                <div className="flex items-center gap-1 text-xs text-white/90">
                                    <BookOpen className="w-3.5 h-3.5" />
                                    <span>{course.totalLessons} lessons</span>
                                </div>
                            )}
                            {course.students && (
                                <div className="flex items-center gap-1 text-xs text-white/90">
                                    <Users className="w-3.5 h-3.5" />
                                    <span>+{course.students.toLocaleString()}</span>
                                </div>
                            )}
                            {course.rating && (
                                <div className="flex items-center gap-1 text-xs ml-auto">
                                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                                    <span className="text-white font-medium">{course.rating}</span>
                                    {course.reviews && (
                                        <span className="text-white/60">({course.reviews})</span>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Course Content */}
                    <div className="p-4 md:p-5 space-y-4">
                        {/* Category */}
                        <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">
                            {course.category}
                        </span>

                        {/* Title & Description */}
                        <div className="space-y-2">
                            <h3 className="text-lg font-semibold text-white leading-tight line-clamp-2 group-hover:text-green-400 transition-colors">
                                {course.title}
                            </h3>
                            <p className="text-sm text-text-secondary leading-relaxed line-clamp-2">
                                {course.description}
                            </p>
                        </div>

                        {/* Instructor Info (Secondary) */}
                        {course.instructor && (
                            <div
                                className="flex items-center gap-3 p-2.5 rounded-xl"
                                style={{
                                    background: `
                                        linear-gradient(rgb(23, 23, 23), rgb(23, 23, 23)) padding-box,
                                        linear-gradient(0deg, rgb(23, 23, 23) 25%, rgba(255, 255, 255, 0.08)) border-box
                                    `,
                                    border: "1px solid transparent",
                                }}
                            >
                                <img
                                    src={course.instructor.avatar}
                                    alt={course.instructor.name}
                                    className="size-8 rounded-full object-cover"
                                />
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs font-medium text-white truncate">{course.instructor.name}</p>
                                    <p className="text-xs text-text-secondary truncate">{course.instructor.role}</p>
                                </div>
                            </div>
                        )}

                        {/* Expandable Curriculum - Mobile friendly */}
                        {course.curriculum && course.curriculum.length > 0 && (
                            <div className="space-y-2">
                                <button
                                    onClick={() => setIsExpanded(!isExpanded)}
                                    className="flex items-center justify-between w-full text-xs font-medium text-neutral-400 uppercase tracking-wider hover:text-white transition-colors"
                                >
                                    <span>What you'll learn</span>
                                    <ChevronDown className={cn(
                                        "w-4 h-4 transition-transform duration-300",
                                        isExpanded && "rotate-180"
                                    )} />
                                </button>

                                <AnimatePresence>
                                    {isExpanded && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                                            className="overflow-hidden"
                                        >
                                            <div className="grid grid-cols-1 gap-1.5 pt-2">
                                                {course.curriculum.slice(0, 4).map((item, index) => (
                                                    <div
                                                        key={index}
                                                        className="flex items-start gap-2 text-xs text-text-secondary"
                                                    >
                                                        <CheckCircle2 className="w-3.5 h-3.5 text-green-500 mt-0.5 shrink-0" />
                                                        <span className="leading-relaxed">{item.description}</span>
                                                    </div>
                                                ))}
                                                {course.curriculum.length > 4 && (
                                                    <span className="text-xs text-text-secondary">
                                                        +{course.curriculum.length - 4} more topics
                                                    </span>
                                                )}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        )}

                        {/* CTA */}
                        <div className="flex items-center gap-2 pt-1">
                            <Button
                                size="default"
                                className="flex-1 btn-primary cursor-pointer"
                                onClick={handleEnrollClick}
                            >
                                Enroll Now
                            </Button>
                            <Button
                                asChild
                                size="default"
                                variant="outline"
                                className="bg-transparent cursor-pointer hover:bg-input/50! px-8"
                            >
                                <Link href={`/courses/${course.id}`}>
                                    Details
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Course Modal */}
            <CourseModal
                course={course}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    );
}