'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Layout, GitBranch, Terminal } from 'lucide-react';
import Container from '@/components/layout/Container';
import { cn } from '@/lib/utils';

const features = [
    {
        id: 0,
        title: "Zero-to-Hero Curriculum",
        description: "Our roadmap takes you from console.log to deploying scalable microservices. No fluff, just production-grade engineering practices.",
        icon: <Terminal className="w-5 h-5" />,
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: 1,
        title: "AI-Pair Programming",
        description: "Code inside our intelligent IDE that acts as a senior engineer, reviewing your PRs and suggesting refactors in real-time.",
        icon: <Code className="w-5 h-5" />,
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: 2,
        title: "Real-World Projects",
        description: "Build e-commerce backends, real-time chat apps, and SaaS dashboards. Gain the confidence to ship software that people actually use.",
        icon: <Layout className="w-5 h-5" />,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop",
    },
    {
        id: 3,
        title: "Verified Certification",
        description: "Pass our capstone exams to earn certificates that employers trust. Direct integrations with LinkedIn and GitHub.",
        icon: <GitBranch className="w-5 h-5" />,
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop",
    },
];

const DURATION = 5000;

// Clip-path based image transition variants
const imageVariants = {
    enter: (direction: number) => ({
        y: direction === 1 ? "100%" : "-100%",
        clipPath: direction === 1 ? "inset(100% 0 0 0)" : "inset(0 0 100% 0)",
    }),
    center: {
        y: "0%",
        clipPath: "inset(0 0 0 0)",
    },
    exit: (direction: number) => ({
        y: direction === 1 ? "-100%" : "100%",
        clipPath: direction === 1 ? "inset(0 0 100% 0)" : "inset(100% 0 0 0)",
    }),
};

export default function AboutUs() {
    const [activeTab, setActiveTab] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [isInView, setIsInView] = useState(false);
    const [direction, setDirection] = useState<1 | -1>(1);
    const sectionRef = useRef<HTMLElement>(null);

    const handleNext = useCallback(() => {
        setDirection(1);
        setActiveTab((prev) => (prev + 1) % features.length);
    }, []);

    const handleChange = (nextIndex: number) => {
        setDirection(nextIndex > activeTab ? 1 : -1);
        setActiveTab(nextIndex);
    };

    // Intersection Observer to detect when section is in view
    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsInView(entry.isIntersecting);
            },
            {
                threshold: 0.3,
                rootMargin: '-50px 0px',
            }
        );

        observer.observe(section);

        return () => {
            observer.unobserve(section);
        };
    }, []);

    // Auto-advance timer - only runs when in view and not paused
    useEffect(() => {
        if (isPaused || !isInView) return;
        const timer = setTimeout(handleNext, DURATION);
        return () => clearTimeout(timer);
    }, [activeTab, isPaused, isInView, handleNext]);

    // Computed state for whether animation should be running
    const isAnimating = isInView && !isPaused;

    return (
        <section ref={sectionRef} className="overflow-hidden relative">
            <Container className='pb-10 pt-32'>
                {/* Header */}
                <div className="mb-8 md:mb-12 space-y-4">
                    <h2 className="text-4xl md:text-6xl ltr:leading-[1.1] ltr:sm:leading-[1.05] leading-tight tracking-[-0.005em] md:tracking-[-0.01em] text-balance ">
                        <span className='effect-font-hero effect-font-gradient effect-font-styling'>Master modern</span> <br />
                        <span className="text-neutral-500">software engineering.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                    {/* Left: Accordion List */}
                    <div className="lg:col-span-6 space-y-4">
                        {features.map((feature, index) => (
                            <AccordionItem
                                key={feature.id}
                                feature={feature}
                                isActive={activeTab === index}
                                isAnimating={isAnimating}
                                onClick={() => {
                                    handleChange(index);
                                    setIsPaused(true);
                                }}
                                progressDuration={DURATION}
                            />
                        ))}

                        {/* Resume Button - Shows when paused */}
                        {isPaused && (
                            <motion.button
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                onClick={() => setIsPaused(false)}
                                className="mt-4 px-4 py-2 text-sm text-neutral-400 hover:text-white transition-colors flex items-center gap-2"
                            >
                                <span className="w-2 h-2 bg-white/50 rounded-full animate-pulse" />
                                Resume autoplay
                            </motion.button>
                        )}
                    </div>

                    {/* Right: Desktop Sticky Image */}
                    <div className="hidden lg:block lg:col-span-6 sticky top-24">
                        <ImageSwitcher direction={direction} activeIndex={activeTab} />
                    </div>
                </div>
            </Container>
        </section>
    );
}

interface AccordionItemProps {
    feature: typeof features[0];
    isActive: boolean;
    isAnimating: boolean;
    onClick: () => void;
    progressDuration: number;
}

// function AccordionItem({ feature, isActive, onClick, progressDuration, isAnimating }: AccordionItemProps) {
//     const [progressKey, setProgressKey] = useState(0);

//     // Reset progress animation when item becomes active and is animating
//     useEffect(() => {
//         if (isActive && isAnimating) {
//             setProgressKey((prev) => prev + 1);
//         }
//     }, [isActive, isAnimating]);

//     return (
//         <div
//             onClick={onClick}
//             className={cn(
//                 "group relative p-6 rounded-3xl transition-all duration-500 cursor-pointer",
//                 isActive ? "bg-neutral-900/50 ring-1 ring-white/10" : "hover:bg-neutral-900/30"
//             )}
//         >
//             <div className="flex items-center gap-4">
//                 <div className={cn(
//                     "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
//                     isActive ? "bg-white text-black" : "bg-neutral-800 text-neutral-400"
//                 )}>
//                     {feature.icon}
//                 </div>
//                 <h3 className={cn(
//                     "text-xl font-medium transition-colors",
//                     isActive ? "text-white" : "text-neutral-500"
//                 )}>
//                     {feature.title}
//                 </h3>
//             </div>

//             <AnimatePresence>
//                 {isActive && (
//                     <motion.div
//                         initial={{ height: 0, opacity: 0 }}
//                         animate={{ height: "auto", opacity: 1 }}
//                         exit={{ height: 0, opacity: 0 }}
//                         transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
//                         className="overflow-hidden"
//                     >
//                         <div className="pt-4">
//                             <p className="text-neutral-400 leading-relaxed text-lg">
//                                 {feature.description}
//                             </p>

//                             {/* Mobile Image (Visible only inside accordion) */}
//                             <div className="lg:hidden rounded-xl overflow-hidden aspect-video border border-white/10 mt-6">
//                                 <img src={feature.image} alt="" className="w-full h-full object-cover" />
//                             </div>

//                             {/* Progress Bar - Only shows when animating (not paused and in view) */}
//                             <AnimatePresence mode="wait">
//                                 {/* {isAnimating ? (
//                                     <motion.div
//                                         key="progress-active"
//                                         initial={{ opacity: 0 }}
//                                         animate={{ opacity: 1 }}
//                                         exit={{ opacity: 0 }}
//                                         className="h-1 w-full bg-neutral-800 rounded-full overflow-hidden mt-6"
//                                     >
//                                         <motion.div
//                                             key={progressKey}
//                                             initial={{ width: "0%" }}
//                                             animate={{ width: "100%" }}
//                                             transition={{
//                                                 duration: progressDuration / 1000,
//                                                 ease: "linear",
//                                             }}
//                                             className="h-full bg-white"
//                                         />
//                                     </motion.div>
//                                 ) : (
//                                     <motion.div
//                                         key="progress-paused"
//                                         initial={{ opacity: 0 }}
//                                         animate={{ opacity: 1 }}
//                                         exit={{ opacity: 0 }}
//                                         className="h-1 w-full bg-neutral-800 rounded-full overflow-hidden mt-6"
//                                     >
//                                         <div className="h-full bg-white/30 w-full" />
//                                     </motion.div>
//                                 )} */}
//                                 {isAnimating && (
//                                     <motion.div
//                                         key="progress-active"
//                                         initial={{ opacity: 0 }}
//                                         animate={{ opacity: 1 }}
//                                         exit={{ opacity: 0 }}
//                                         className="h-1 w-full bg-neutral-800 rounded-full overflow-hidden mt-6"
//                                     >
//                                         <motion.div
//                                             key={progressKey}
//                                             initial={{ width: "0%" }}
//                                             animate={{ width: "100%" }}
//                                             transition={{
//                                                 duration: progressDuration / 1000,
//                                                 ease: "linear",
//                                             }}
//                                             className="h-full bg-white"
//                                         />
//                                     </motion.div>
//                                 )}
//                             </AnimatePresence>
//                         </div>
//                     </motion.div>
//                 )}
//             </AnimatePresence>
//         </div>
//     );
// }

function AccordionItem({ feature, isActive, onClick, progressDuration, isAnimating }: AccordionItemProps) {
    const [progressKey, setProgressKey] = useState(0);

    // Reset progress animation when item becomes active and is animating
    useEffect(() => {
        if (isActive && isAnimating) {
            setProgressKey((prev) => prev + 1);
        }
    }, [isActive, isAnimating]);

    // Glow effect variants (matching FAQ)
    const glowVariants = {
        hidden: {
            opacity: 0,
            scale: 1,
        },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.4,
                ease: 'easeOut' as const,
            },
        },
        exit: {
            opacity: 0,
            scale: 1,
            transition: {
                duration: 0.3,
                ease: 'easeIn' as const,
            },
        },
    };

    return (
        <div
            onClick={onClick}
            className="relative bg-background shadow-xs rounded-3xl px-4 overflow-hidden cursor-pointer"
            style={{
                background: `
                    linear-gradient(rgb(0, 0, 0), rgb(0, 0, 0)) padding-box,
                    linear-gradient(0deg, rgb(0, 0, 0) 25%, rgba(255, 255, 255, 0.15)) border-box
                `,
                border: "2px solid transparent",
            }}
        >
            {/* Animated glow effect - only visible when active */}
            <AnimatePresence>
                {isActive && (
                    <motion.div
                        variants={glowVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="absolute left-1/2 top-0 z-0 h-[200px] w-[80%] -translate-x-1/2 pointer-events-none"
                        style={{
                            background: `radial-gradient(50% 100% at 50% 0%, rgba(34, 197, 94, 0.15) 0%, rgba(0,0,0,0) 100%)`,
                        }}
                    />
                )}
            </AnimatePresence>

            {/* Trigger area */}
            <div className="py-5 relative z-10">
                <div className="flex items-center gap-4">
                    <div className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                        isActive ? "bg-white text-black" : "bg-neutral-800 text-neutral-400"
                    )}>
                        {feature.icon}
                    </div>
                    <h3 className={cn(
                        "text-base font-medium transition-colors",
                        isActive ? "text-white" : "text-neutral-500"
                    )}>
                        {feature.title}
                    </h3>
                </div>
            </div>

            <AnimatePresence>
                {isActive && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                    >
                        <div className="pb-5 relative z-10">
                            <p className="text-base text-text-secondary">
                                {feature.description}
                            </p>

                            {/* Mobile Image (Visible only inside accordion) */}
                            <div className="lg:hidden rounded-xl overflow-hidden aspect-video border border-white/10 mt-6">
                                <img src={feature.image} alt="" className="w-full h-full object-cover" />
                            </div>

                            {/* Progress Bar - Only shows when animating (not paused and in view) */}
                            <AnimatePresence mode="wait">
                                {isAnimating && (
                                    <motion.div
                                        key="progress-active"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="h-1 w-full bg-neutral-800 rounded-full overflow-hidden mt-6"
                                    >
                                        <motion.div
                                            key={progressKey}
                                            initial={{ width: "0%" }}
                                            animate={{ width: "100%" }}
                                            transition={{
                                                duration: progressDuration / 1000,
                                                ease: "linear",
                                            }}
                                            className="h-full bg-white"
                                        />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

const ImageSwitcher = ({ activeIndex, direction }: { activeIndex: number; direction: 1 | -1 }) => {
    return (
        <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl bg-cover bg-center"
            style={{
                backgroundImage: `url(/images/tahoe-light.jpg)`,
            }}
        >
            <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center"
                >
                    <motion.img
                        src={features[activeIndex].image}
                        initial={{ scale: 1.1, filter: 'blur(10px)' }}
                        animate={{ scale: 1, filter: 'blur(0px)' }}
                        exit={{ scale: 0.95, filter: 'blur(10px)' }}
                        transition={{
                            duration: 0.3,
                            ease: [0.22, 1, 0.36, 1]
                        }}
                        className="w-full h-full max-w-[90%] max-h-[90%] rounded-lg object-cover"
                    />
                </motion.div>
            </AnimatePresence>
        </div>
    );
};