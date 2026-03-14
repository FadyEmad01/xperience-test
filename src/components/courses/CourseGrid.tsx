// components/courses/CourseGrid.tsx
'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Course } from '@/types/course';
import { CourseCard } from './CourseCard';

interface CourseGridProps {
    courses: Course[];
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: {
        opacity: 0,
        y: 20,
        filter: 'blur(10px)',
    },
    visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: {
            duration: 0.5,
            ease: [0.25, 0.46, 0.45, 0.94] as const,
        },
    },
};

export function CourseGrid({ courses }: CourseGridProps) {
    const gridRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(gridRef, { once: true, amount: 0.1 });

    return (
        <motion.div
            ref={gridRef}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
            // className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            className="columns-1 md:columns-2 lg:columns-3 gap-6"
        >
            {courses.map((course) => (
                <motion.div key={course.id} variants={itemVariants}>
                    <CourseCard course={course} />
                </motion.div>
            ))}
        </motion.div>
    );
}