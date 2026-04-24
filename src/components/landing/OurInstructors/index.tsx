// 'use client';

// import React, { useState, useRef } from 'react';
// import { motion, AnimatePresence, useInView } from 'framer-motion';
// import { Play, Clock, BookOpen, Users, ChevronLeft, ChevronRight, Star, CheckCircle2 } from 'lucide-react';
// import Container from '@/components/layout/Container';
// import { cn } from '@/lib/utils';
// import { HeroVideoDialog } from '@/components/ui/hero-video-dialog';
// import { Button } from '@/components/ui/button';

// const instructors = [
//     {
//         id: 1,
//         name: "Ahmed Hassan",
//         role: "Senior Frontend Engineer",
//         bio: "10+ years building scalable web applications at Google and Meta.",
//         avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
//         track: "Frontend Development",
//         course: {
//             title: "Complete React & Next.js Mastery",
//             description: "Master modern React patterns, Server Components, and build production-ready applications with Next.js 14. This comprehensive course takes you from intermediate to advanced level.",
//             duration: "42 hours",
//             lessons: 128,
//             students: 2840,
//             rating: 4.9,
//             reviews: 486,
//             level: "Intermediate",
//             image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop",
//             previewUrl: "#",
//             curriculum: [
//                 "React Fundamentals & Hooks Deep Dive",
//                 "State Management with Zustand & Redux",
//                 "Next.js App Router & Server Actions",
//                 "Authentication & Authorization",
//                 "Database Integration with Prisma",
//                 "Deployment & Performance Optimization"
//             ]
//         }
//     },
//     {
//         id: 2,
//         name: "Sarah Mitchell",
//         role: "Backend Architect",
//         bio: "Former Amazon engineer specializing in distributed systems.",
//         avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
//         track: "Backend Development",
//         course: {
//             title: "Node.js & Express Masterclass",
//             description: "Build scalable REST APIs and microservices with Node.js, Express, and modern backend practices. Learn industry-standard patterns used by top companies.",
//             duration: "38 hours",
//             lessons: 96,
//             students: 1920,
//             rating: 4.8,
//             reviews: 324,
//             level: "Intermediate",
//             image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?q=80&w=2074&auto=format&fit=crop",
//             previewUrl: "#",
//             curriculum: [
//                 "Node.js Core Concepts & Event Loop",
//                 "Express.js & RESTful API Design",
//                 "MongoDB & PostgreSQL Integration",
//                 "Authentication with JWT & OAuth",
//                 "Microservices Architecture",
//                 "Testing & CI/CD Pipelines"
//             ]
//         }
//     },
//     {
//         id: 3,
//         name: "Mohamed Ali",
//         role: "Full Stack Developer",
//         bio: "Built and scaled 3 successful startups from zero to millions of users.",
//         avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
//         track: "Full Stack",
//         course: {
//             title: "Full Stack Development Bootcamp",
//             description: "From zero to full-stack hero. Learn to build complete web applications from frontend to backend. Perfect for beginners who want to become job-ready developers.",
//             duration: "64 hours",
//             lessons: 180,
//             students: 3200,
//             rating: 4.9,
//             reviews: 567,
//             level: "Beginner",
//             image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop",
//             previewUrl: "#",
//             curriculum: [
//                 "HTML, CSS & JavaScript Fundamentals",
//                 "React & Component Architecture",
//                 "Node.js & Database Design",
//                 "API Development & Integration",
//                 "DevOps & Cloud Deployment",
//                 "Capstone Project: SaaS Application"
//             ]
//         }
//     },
//     {
//         id: 4,
//         name: "Lina Khaled",
//         role: "DevOps Engineer",
//         bio: "Leading infrastructure teams at Netflix for 5+ years.",
//         avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
//         track: "DevOps & Cloud",
//         course: {
//             title: "DevOps & Cloud Engineering",
//             description: "Master Docker, Kubernetes, AWS, and modern DevOps practices for scalable infrastructure. Deploy applications like a senior DevOps engineer.",
//             duration: "48 hours",
//             lessons: 112,
//             students: 1560,
//             rating: 4.7,
//             reviews: 289,
//             level: "Advanced",
//             image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?q=80&w=2070&auto=format&fit=crop",
//             previewUrl: "#",
//             curriculum: [
//                 "Docker & Containerization",
//                 "Kubernetes Orchestration",
//                 "AWS Core Services",
//                 "Infrastructure as Code (Terraform)",
//                 "CI/CD with GitHub Actions",
//                 "Monitoring & Logging"
//             ]
//         }
//     }
// ];

// // Animation variants
// const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//         opacity: 1,
//         transition: {
//             staggerChildren: 0.1,
//             delayChildren: 0.2,
//         },
//     },
// };

// const itemVariants = {
//     hidden: {
//         opacity: 0,
//         // y: 20,
//         filter: 'blur(12px)',
//     },
//     visible: {
//         opacity: 1,
//         // y: 0,
//         filter: 'blur(0px)',
//         transition: {
//             duration: 0.5,
//             ease: [0.25, 0.46, 0.45, 0.94] as const,
//         },
//     },
// };

// const headerVariants = {
//     hidden: {
//         opacity: 0,
//         // y: 30,
//         filter: 'blur(12px)',
//     },
//     visible: {
//         opacity: 1,
//         // y: 0,
//         filter: 'blur(0px)',
//         transition: {
//             duration: 0.6,
//             ease: 'easeOut' as const,
//         },
//     },
// };

// const glowVariants = {
//     hidden: { opacity: 0, scale: 1 },
//     visible: {
//         opacity: 1,
//         scale: 1,
//         transition: { duration: 0.4, ease: 'easeOut' as const },
//     },
//     exit: {
//         opacity: 0,
//         scale: 1,
//         transition: { duration: 0.3, ease: 'easeIn' as const },
//     },
// };

// export default function Instructors() {
//     const [activeIndex, setActiveIndex] = useState(0);
//     const sectionRef = useRef<HTMLElement>(null);
//     const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

//     const handlePrev = () => {
//         setActiveIndex((prev) => (prev === 0 ? instructors.length - 1 : prev - 1));
//     };

//     const handleNext = () => {
//         setActiveIndex((prev) => (prev === instructors.length - 1 ? 0 : prev + 1));
//     };

//     const activeInstructor = instructors[activeIndex];

//     return (
//         <section ref={sectionRef} className="py-16 md:py-24 overflow-hidden">
//             <Container>
//                 {/* Header */}
//                 {/* <motion.div
//                     // initial="hidden"
//                     // animate={isInView ? "visible" : "hidden"}
//                     // variants={containerVariants}
//                     className="mb-8 md:mb-12"
//                 >
//                     <motion.h2
//                         variants={headerVariants}
//                         className="text-4xl md:text-6xl ltr:leading-[1.1] ltr:sm:leading-[1.05] leading-tight tracking-[-0.005em] md:tracking-[-0.01em] mb-4 text-balance"
//                     >
//                         <span className="effect-font-hero effect-font-gradient effect-font-styling">Learn from</span>
//                         <br />
//                         <span className="text-text-secondary">industry experts.</span>
//                     </motion.h2>
//                     <motion.p
//                         variants={{
//                             ...headerVariants,
//                             visible: {
//                                 ...headerVariants.visible,
//                                 transition: { duration: 0.6, ease: 'easeOut', delay: 0.1 },
//                             },
//                         }}
//                         className="text-text-secondary text-lg max-w-2xl"
//                     >
//                         Our instructors are senior engineers from top tech companies, bringing real-world experience to every lesson.
//                     </motion.p>
//                 </motion.div> */}
//                 <motion.div
//                     // initial="hidden"
//                     // animate={isInView ? "visible" : "hidden"}
//                     // variants={containerVariants}
//                     className="mb-8 md:mb-12 grid items-end gap-4 md:grid-cols-2 md:gap-12"
//                 >
//                     <motion.h2
//                         variants={headerVariants}
//                         className="text-4xl md:text-6xl ltr:leading-[1.1] ltr:sm:leading-[1.05] leading-tight tracking-[-0.005em] md:tracking-[-0.01em] text-balance"
//                     >
//                         <span className="effect-font-hero effect-font-gradient effect-font-styling">Learn from</span>
//                         <br />
//                         <span className="text-text-secondary">industry experts.</span>
//                     </motion.h2>
//                     <motion.p
//                         variants={{
//                             ...headerVariants,
//                             visible: {
//                                 ...headerVariants.visible,
//                                 transition: { duration: 0.6, ease: 'easeOut', delay: 0.1 },
//                             },
//                         }}
//                         className="text-text-secondary text-lg max-w-2xl text-balance"
//                     >
//                         Our instructors are senior engineers from top tech companies, bringing real-world experience to every lesson.
//                     </motion.p>
//                 </motion.div>

//                 <motion.div
//                     // initial="hidden"
//                     // animate={isInView ? "visible" : "hidden"}
//                     // variants={containerVariants}
//                     className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8"
//                 >
//                     {/* Left: Instructor Selection */}
//                     <motion.div variants={itemVariants} className="lg:col-span-4 space-y-3">
//                         {instructors.map((instructor, index) => (
//                             <InstructorCard
//                                 key={instructor.id}
//                                 instructor={instructor}
//                                 isActive={activeIndex === index}
//                                 onClick={() => setActiveIndex(index)}
//                             />
//                         ))}

//                         {/* Navigation for mobile */}
//                         {/* <div className="flex items-center justify-between pt-4 lg:hidden">
//                             <div className="flex items-center gap-2">
//                                 {instructors.map((_, index) => (
//                                     <button
//                                         key={index}
//                                         onClick={() => setActiveIndex(index)}
//                                         className={cn(
//                                             "w-2 h-2 rounded-full transition-all duration-300",
//                                             activeIndex === index
//                                                 ? "bg-white w-6"
//                                                 : "bg-neutral-700 hover:bg-neutral-600"
//                                         )}
//                                     />
//                                 ))}
//                             </div>

//                             <div className="flex items-center gap-2">
//                                 <button
//                                     onClick={handlePrev}
//                                     className="p-2 rounded-full bg-neutral-900 border border-white/10 hover:border-white/20 transition-colors"
//                                 >
//                                     <ChevronLeft className="w-5 h-5" />
//                                 </button>
//                                 <button
//                                     onClick={handleNext}
//                                     className="p-2 rounded-full bg-neutral-900 border border-white/10 hover:border-white/20 transition-colors"
//                                 >
//                                     <ChevronRight className="w-5 h-5" />
//                                 </button>
//                             </div>
//                         </div> */}
//                     </motion.div>

//                     {/* Right: Course Details */}
//                     <motion.div variants={itemVariants} className="lg:col-span-8">
//                         <AnimatePresence mode="wait">
//                             <CourseDetails
//                                 key={activeInstructor.id}
//                                 instructor={activeInstructor}
//                             />
//                         </AnimatePresence>

//                         {/* Navigation for desktop */}
//                         {/* <div className="hidden lg:flex items-center justify-between mt-6">
//                             <div className="flex items-center gap-2">
//                                 {instructors.map((_, index) => (
//                                     <button
//                                         key={index}
//                                         onClick={() => setActiveIndex(index)}
//                                         className={cn(
//                                             "w-2 h-2 rounded-full transition-all duration-300",
//                                             activeIndex === index
//                                                 ? "bg-white w-6"
//                                                 : "bg-neutral-700 hover:bg-neutral-600"
//                                         )}
//                                     />
//                                 ))}
//                             </div>

//                             <div className="flex items-center gap-2">
//                                 <button
//                                     onClick={handlePrev}
//                                     className="p-2 rounded-full bg-neutral-900 border border-white/10 hover:border-white/20 transition-colors"
//                                 >
//                                     <ChevronLeft className="w-5 h-5" />
//                                 </button>
//                                 <button
//                                     onClick={handleNext}
//                                     className="p-2 rounded-full bg-neutral-900 border border-white/10 hover:border-white/20 transition-colors"
//                                 >
//                                     <ChevronRight className="w-5 h-5" />
//                                 </button>
//                             </div>
//                         </div> */}
//                     </motion.div>
//                 </motion.div>
//             </Container>
//         </section>
//     );
// }

// interface InstructorCardProps {
//     instructor: typeof instructors[0];
//     isActive: boolean;
//     onClick: () => void;
// }

// function InstructorCard({ instructor, isActive, onClick }: InstructorCardProps) {
//     return (
//         <div
//             onClick={onClick}
//             className="relative bg-background shadow-xs rounded-3xl px-4 overflow-hidden cursor-pointer"
//             style={{
//                 background: `
//                     linear-gradient(rgb(0, 0, 0), rgb(0, 0, 0)) padding-box,
//                     linear-gradient(0deg, rgb(0, 0, 0) 25%, rgba(255, 255, 255, 0.15)) border-box
//                 `,
//                 border: "2px solid transparent",
//             }}
//         >
//             {/* Glow effect */}
//             <AnimatePresence>
//                 {isActive && (
//                     <motion.div
//                         variants={glowVariants}
//                         initial="hidden"
//                         animate="visible"
//                         exit="exit"
//                         className="absolute left-1/2 top-0 z-0 h-[200px] w-[80%] -translate-x-1/2 pointer-events-none"
//                         style={{
//                             background: `radial-gradient(50% 100% at 50% 0%, rgba(34, 197, 94, 0.15) 0%, rgba(0,0,0,0) 100%)`,
//                         }}
//                     />
//                 )}
//             </AnimatePresence>

//             <div className="py-4 relative z-10">
//                 <div className="flex items-center gap-4">
//                     <img
//                         src={instructor.avatar}
//                         alt={instructor.name}
//                         className={cn(
//                             "size-12 rounded-full object-cover transition-all duration-300",
//                             // isActive ? "ring-green-500/50" : "ring-neutral-800"
//                         )}
//                     />
//                     <div className="flex-1 min-w-0">
//                         <h3 className={cn(
//                             "text-base font-medium transition-colors truncate",
//                             isActive ? "text-white" : "text-neutral-400"
//                         )}>
//                             {instructor.name}
//                         </h3>
//                         <p className="text-sm text-text-secondary truncate">{instructor.role}</p>
//                     </div>
//                     {/* <span className={cn(
//                         "hidden sm:inline-flex px-3 py-1 text-xs rounded-full transition-colors whitespace-nowrap",
//                         isActive
//                             ? "bg-green-500/20 text-green-400"
//                             : "bg-neutral-800 text-text-secondary"
//                     )}>
//                         {instructor.track}
//                     </span> */}
//                 </div>

//                 {/* Expanded content when active */}
//                 <AnimatePresence>
//                     {isActive && (
//                         <motion.div
//                             initial={{ height: 0, opacity: 0 }}
//                             animate={{ height: "auto", opacity: 1 }}
//                             exit={{ height: 0, opacity: 0 }}
//                             transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
//                             className="overflow-hidden"
//                         >
//                             <p className="text-sm text-text-secondary mt-3 leading-relaxed">
//                                 {instructor.bio}
//                             </p>
//                             <div className="flex items-center gap-4 mt-3 text-xs text-text-secondary">
//                                 <span className="flex items-center gap-1">
//                                     <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
//                                     {instructor.course.rating} rating
//                                 </span>
//                                 <span>+ {instructor.course.students.toLocaleString()} students</span>
//                             </div>
//                         </motion.div>
//                     )}
//                 </AnimatePresence>
//             </div>
//         </div>
//     );
// }

// interface CourseDetailsProps {
//     instructor: typeof instructors[0];
// }

// function CourseDetails({ instructor }: CourseDetailsProps) {
//     const { course } = instructor;

//     return (
//         <motion.div
//             initial={{ opacity: 0, filter: 'blur(10x)' }}
//             animate={{ opacity: 1, filter: 'blur(0px)' }}
//             exit={{ opacity: 0, filter: 'blur(10x)' }}
//             transition={{
//                 duration: 0.4,
//                 ease: [0.22, 1, 0.36, 1]
//             }}
//             className="relative bg-background shadow-xs rounded-3xl overflow-hidden"
//             style={{
//                 background: `
//                     linear-gradient(rgb(0, 0, 0), rgb(0, 0, 0)) padding-box,
//                     linear-gradient(180deg, rgba(255, 255, 255, 0.1) 0%, rgb(0, 0, 0) 50%) border-box
//                 `,
//                 border: "2px solid transparent",
//             }}
//         >
//             {/* Top glow */}
//             <div
//                 className="absolute left-1/2 top-0 z-0 h-[300px] w-[60%] -translate-x-1/2 pointer-events-none"
//                 style={{
//                     background: `radial-gradient(50% 100% at 50% 0%, rgba(34, 197, 94, 0.08) 0%, rgba(0,0,0,0) 100%)`,
//                 }}
//             />

//             <div className="relative z-10">

//                 {/* Course Image with Play Button */}
//                 <div className="relative aspect-video">
//                     {/* Video with mask gradient - no overlay blocking clicks */}
//                     <div className="mask-b-from-50% relative w-full h-full">
//                         <HeroVideoDialog
//                         imageRounded='rounded-[20px]'
//                             className="block w-full h-full"
//                             animationStyle="from-center"
//                             videoSrc="https://www.youtube.com/embed/Fvl1WWec5nY?si=XbiPYIhpIRBdapcK"
//                             thumbnailSrc="https://i.ytimg.com/vi/Fvl1WWec5nY/sd2.jpg?sqp=-oaymwEoCIAFEOAD8quKqQMcGADwAQH4AbYIgAKAD4oCDAgAEAEYGiBlKF4wDw==&rs=AOn4CLBdClHCaaDFkIikPehFcItw_DEBjw"
//                             thumbnailAlt={course.title}
                            
//                         />
//                         {/* Play Demo Button */}
//                         {/* <button className="absolute inset-0 flex items-center justify-center group">
//                         <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300 ring-1 ring-white/20">
//                             <Play className="w-6 h-6 md:w-8 md:h-8 text-white fill-white ml-1" />
//                         </div>
//                     </button> */}

//                         {/* Level Badge */}
//                         {/* <div className="absolute top-4 left-4">
//                         <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-black/50 backdrop-blur-sm text-white border border-white/10">
//                             {course.level}
//                         </span>
//                     </div> */}
//                     </div>

//                     {/* Course Stats Overlay - pointer-events-none so it doesn't block clicks */}
//                     <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-3 md:gap-4 pointer-events-none">
//                         <div className="flex items-center gap-1.5 text-sm text-white/90">
//                             <Clock className="w-4 h-4" />
//                             <span>{course.duration}</span>
//                         </div>
//                         <div className="flex items-center gap-1.5 text-sm text-white/90">
//                             <BookOpen className="w-4 h-4" />
//                             <span>{course.lessons} lessons</span>
//                         </div>
//                         <div className="flex items-center gap-1.5 text-sm text-white/90">
//                             <Users className="w-4 h-4" />
//                             <span>+{course.students.toLocaleString()}</span>
//                         </div>
//                         <div className="flex items-center gap-1.5 text-sm ml-auto">
//                             <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
//                             <span className="text-white font-medium">{course.rating}</span>
//                             <span className="text-white/60">({course.reviews})</span>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Course Info */}
//                 <div className="p-5 md:p-6 space-y-5">
//                     {/* Title & Description */}
//                     <div className="space-y-3">
//                         <h3 className="text-xl md:text-2xl font-semibold text-white leading-tight">
//                             {course.title}
//                         </h3>
//                         <p className="text-text-secondary leading-relaxed">
//                             {course.description}
//                         </p>
//                     </div>

//                     {/* Instructor Mini Card */}
//                     <div
//                         className="flex items-center gap-3 p-3 rounded-xl overflow-hidden"
//                         style={{
//                             background: `
//                                 linear-gradient(rgb(23, 23, 23), rgb(23, 23, 23)) padding-box,
//                                 linear-gradient(0deg, rgb(23, 23, 23) 25%, rgba(255, 255, 255, 0.1)) border-box
//                             `,
//                             border: "1px solid transparent",
//                         }}
//                     >
//                         <img
//                             src={instructor.avatar}
//                             alt={instructor.name}
//                             className="size-10 rounded-full object-cover"
//                         />
//                         <div className="flex-1 min-w-0">
//                             <p className="text-sm font-medium text-white truncate">{instructor.name}</p>
//                             <p className="text-xs text-text-secondary truncate">{instructor.role}</p>
//                         </div>
//                         <span className="px-2.5 py-1 text-xs rounded-full bg-green-500/20 text-green-400">
//                             Instructor
//                         </span>
//                     </div>

//                     {/* Curriculum */}
//                     <div className="space-y-3">
//                         <h4 className="text-sm font-medium text-neutral-400 uppercase tracking-wider">
//                             What you'll learn
//                         </h4>
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
//                             {course.curriculum.map((item, index) => (
//                                 <div
//                                     key={index}
//                                     className="flex items-start gap-2.5 text-sm text-text-secondary"
//                                 >
//                                     <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
//                                     <span className="leading-relaxed">{item}</span>
//                                 </div>
//                             ))}
//                               <div
//                                     className="flex items-start gap-2.5 text-sm text-text-secondary"
//                                 >
//                                     {/* <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" /> */}
//                                     <span className="leading-relaxed">and more...</span>
//                                 </div>
//                         </div>
//                     </div>

//                     {/* CTA */}
//                     <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
//                         <Button size={'lg'} className="flex-1 btn-primary cursor-pointer">
//                             Enroll Now
//                         </Button>
//                         <Button size={'lg'} variant={'outline'} className="px-15 bg-transparent cursor-pointer hover:bg-input/50!">Veiw Details</Button>
//                         {/* <button className="py-3 px-6 rounded-xl border border-white/10 text-white font-medium hover:border-white/20 hover:bg-white/5 transition-colors flex items-center justify-center gap-2">
//                             <Play className="w-4 h-4" />
//                             Watch Preview
//                         </button> */}
//                     </div>
//                 </div>
//             </div>
//         </motion.div>
//     );
// }

'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Play, Clock, BookOpen, Users, ChevronLeft, ChevronRight, Star, CheckCircle2 } from 'lucide-react';
import Container from '@/components/layout/Container';
import { cn } from '@/lib/utils';
import { HeroVideoDialog } from '@/components/ui/hero-video-dialog';
import { Button } from '@/components/ui/button';
import { useTranslations } from "next-intl";

// Keep the original instructors data for now - will add translations via helper functions
// Optimized image URLs for better performance
const instructors = [
    {
        id: 1,
        name: "Ahmed Hassan",
        role: "Senior Frontend Engineer",
        bio: "10+ years building scalable web applications at Google and Meta.",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        track: "Frontend Development",
        course: {
            title: "Complete React & Next.js Mastery",
            description: "Master modern React patterns, Server Components, and build production-ready applications with Next.js 14. This comprehensive course takes you from intermediate to advanced level.",
            duration: "42 hours",
            lessons: 128,
            students: 2840,
            rating: 4.9,
            reviews: 486,
            level: "Intermediate",
            image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=60&w=800&auto=format&fit=crop",
            previewUrl: "#",
            curriculum: [
                "React Fundamentals & Hooks Deep Dive",
                "State Management with Zustand & Redux",
                "Next.js App Router & Server Actions",
                "Authentication & Authorization",
                "Database Integration with Prisma",
                "Deployment & Performance Optimization"
            ]
        }
    },
    {
        id: 2,
        name: "Sarah Mitchell",
        role: "Backend Architect",
        bio: "Former Amazon engineer specializing in distributed systems.",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
        track: "Backend Development",
        course: {
            title: "Node.js & Express Masterclass",
            description: "Build scalable REST APIs and microservices with Node.js, Express, and modern backend practices. Learn industry-standard patterns used by top companies.",
            duration: "38 hours",
            lessons: 96,
            students: 1920,
            rating: 4.8,
            reviews: 324,
            level: "Intermediate",
            image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?q=60&w=800&auto=format&fit=crop",
            previewUrl: "#",
            curriculum: [
                "Node.js Core Concepts & Event Loop",
                "Express.js & RESTful API Design",
                "MongoDB & PostgreSQL Integration",
                "Authentication with JWT & OAuth",
                "Microservices Architecture",
                "Testing & CI/CD Pipelines"
            ]
        }
    },
    {
        id: 3,
        name: "Mohamed Ali",
        role: "Full Stack Developer",
        bio: "Built and scaled 3 successful startups from zero to millions of users.",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        track: "Full Stack",
        course: {
            title: "Full Stack Development Bootcamp",
            description: "From zero to full-stack hero. Learn to build complete web applications from frontend to backend. Perfect for beginners who want to become job-ready developers.",
            duration: "64 hours",
            lessons: 180,
            students: 3200,
            rating: 4.9,
            reviews: 567,
            level: "Beginner",
            image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=60&w=800&auto=format&fit=crop",
            previewUrl: "#",
            curriculum: [
                "HTML, CSS & JavaScript Fundamentals",
                "React & Component Architecture",
                "Node.js & Database Design",
                "API Development & Integration",
                "DevOps & Cloud Deployment",
                "Capstone Project: SaaS Application"
            ]
        }
    },
    {
        id: 4,
        name: "Lina Khaled",
        role: "DevOps Engineer",
        bio: "Leading infrastructure teams at Netflix for 5+ years.",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        track: "DevOps & Cloud",
        course: {
            title: "DevOps & Cloud Engineering",
            description: "Master Docker, Kubernetes, AWS, and modern DevOps practices for scalable infrastructure. Deploy applications like a senior DevOps engineer.",
            duration: "48 hours",
            lessons: 112,
            students: 1560,
            rating: 4.7,
            reviews: 289,
            level: "Advanced",
            image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?q=60&w=800&auto=format&fit=crop",
            previewUrl: "#",
            curriculum: [
                "Docker & Containerization",
                "Kubernetes Orchestration",
                "AWS Core Services",
                "Infrastructure as Code (Terraform)",
                "CI/CD with GitHub Actions",
                "Monitoring & Logging"
            ]
        }
    }
];

// Animation variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
        },
    },
};

const itemVariants = {
    hidden: {
        opacity: 0,
        // y: 20,
        filter: 'blur(12px)',
    },
    visible: {
        opacity: 1,
        // y: 0,
        filter: 'blur(0px)',
        transition: {
            duration: 0.5,
            ease: [0.25, 0.46, 0.45, 0.94] as const,
        },
    },
};

const headerVariants = {
    hidden: {
        opacity: 0,
        // y: 30,
        filter: 'blur(12px)',
    },
    visible: {
        opacity: 1,
        // y: 0,
        filter: 'blur(0px)',
        transition: {
            duration: 0.6,
            ease: 'easeOut' as const,
        },
    },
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

export default function Instructors() {
    const t = useTranslations("instructors");
    const [activeIndex, setActiveIndex] = useState(0);
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

    const handlePrev = () => {
        setActiveIndex((prev) => (prev === 0 ? instructors.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev === instructors.length - 1 ? 0 : prev + 1));
    };

    const activeInstructor = instructors[activeIndex];

    return (
        <section ref={sectionRef} className="py-16 md:py-24 overflow-hidden">
            <Container>
                {/* Header */}
                {/* <motion.div
                    // initial="hidden"
                    // animate={isInView ? "visible" : "hidden"}
                    // variants={containerVariants}
                    className="mb-8 md:mb-12"
                >
                    <motion.h2
                        variants={headerVariants}
                        className="text-4xl md:text-6xl ltr:leading-[1.1] ltr:sm:leading-[1.05] leading-tight tracking-[-0.005em] md:tracking-[-0.01em] mb-4 text-balance"
                    >
                        <span className="effect-font-hero effect-font-gradient effect-font-styling">Learn from</span>
                        <br />
                        <span className="text-text-secondary">industry experts.</span>
                    </motion.h2>
                    <motion.p
                        variants={{
                            ...headerVariants,
                            visible: {
                                ...headerVariants.visible,
                                transition: { duration: 0.6, ease: 'easeOut', delay: 0.1 },
                            },
                        }}
                        className="text-text-secondary text-lg max-w-2xl"
                    >
                        Our instructors are senior engineers from top tech companies, bringing real-world experience to every lesson.
                    </motion.p>
                </motion.div> */}
                <motion.div
                    // initial="hidden"
                    // animate={isInView ? "visible" : "hidden"}
                    // variants={containerVariants}
                    className="mb-8 md:mb-12 grid items-end gap-4 md:grid-cols-2 md:gap-12"
                >
                    <motion.h2
                        variants={headerVariants}
                        className="text-4xl md:text-6xl ltr:leading-[1.1] ltr:sm:leading-[1.05] leading-tight tracking-[-0.005em] md:tracking-[-0.01em] text-balance"
                    >
                        <span className="effect-font-hero effect-font-gradient effect-font-styling">{t("title")}</span>
                        <br />
                        <span className="text-text-secondary">{t("subtitle")}</span>
                    </motion.h2>
                    <motion.p
                        variants={{
                            ...headerVariants,
                            visible: {
                                ...headerVariants.visible,
                                transition: { duration: 0.6, ease: 'easeOut', delay: 0.1 },
                            },
                        }}
                        className="text-text-secondary text-lg max-w-2xl text-balance"
                    >
                        {t("description")}
                    </motion.p>
                </motion.div>

                <motion.div
                    // initial="hidden"
                    // animate={isInView ? "visible" : "hidden"}
                    // variants={containerVariants}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8"
                >
                    {/* Left: Instructor Selection */}
                    <motion.div variants={itemVariants} className="lg:col-span-4 space-y-3">
                        {instructors.map((instructor, index) => (
                            <InstructorCard
                                key={instructor.id}
                                instructor={instructor}
                                isActive={activeIndex === index}
                                onClick={() => setActiveIndex(index)}
                            />
                        ))}

                        {/* Navigation for mobile */}
                        {/* <div className="flex items-center justify-between pt-4 lg:hidden">
                            <div className="flex items-center gap-2">
                                {instructors.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setActiveIndex(index)}
                                        className={cn(
                                            "w-2 h-2 rounded-full transition-all duration-300",
                                            activeIndex === index
                                                ? "bg-white w-6"
                                                : "bg-neutral-700 hover:bg-neutral-600"
                                        )}
                                    />
                                ))}
                            </div>

                            <div className="flex items-center gap-2">
                                <button
                                    onClick={handlePrev}
                                    className="p-2 rounded-full bg-neutral-900 border border-white/10 hover:border-white/20 transition-colors"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={handleNext}
                                    className="p-2 rounded-full bg-neutral-900 border border-white/10 hover:border-white/20 transition-colors"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        </div> */}
                    </motion.div>

                    {/* Right: Course Details - Desktop Only */}
                    <motion.div variants={itemVariants} className="hidden lg:block lg:col-span-8">
                        <AnimatePresence mode="wait">
                            <CourseDetails
                                key={activeInstructor.id}
                                instructor={activeInstructor}
                            />
                        </AnimatePresence>

                        {/* Navigation for desktop */}
                        {/* <div className="hidden lg:flex items-center justify-between mt-6">
                            <div className="flex items-center gap-2">
                                {instructors.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setActiveIndex(index)}
                                        className={cn(
                                            "w-2 h-2 rounded-full transition-all duration-300",
                                            activeIndex === index
                                                ? "bg-white w-6"
                                                : "bg-neutral-700 hover:bg-neutral-600"
                                        )}
                                    />
                                ))}
                            </div>

                            <div className="flex items-center gap-2">
                                <button
                                    onClick={handlePrev}
                                    className="p-2 rounded-full bg-neutral-900 border border-white/10 hover:border-white/20 transition-colors"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={handleNext}
                                    className="p-2 rounded-full bg-neutral-900 border border-white/10 hover:border-white/20 transition-colors"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        </div> */}
                    </motion.div>
                </motion.div>
            </Container>
        </section>
    );
}

interface InstructorCardProps {
    instructor: typeof instructors[0];
    isActive: boolean;
    onClick: () => void;
}

const InstructorCard = React.memo(function InstructorCard({ instructor, isActive, onClick }: InstructorCardProps) {
    const { course } = instructor;
    const t = useTranslations("instructors");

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
            {/* Glow effect */}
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

            <div className="py-4 relative z-10">
                <div className="flex items-center gap-4">
                    <img
                        src={instructor.avatar}
                        alt={instructor.name}
                        loading="lazy"
                        decoding="async"
                        className={cn(
                            "size-12 rounded-full object-cover transition-all duration-300",
                            // isActive ? "ring-green-500/50" : "ring-neutral-800"
                        )}
                    />
                    <div className="flex-1 min-w-0">
                        <h3 className={cn(
                            "text-base font-medium transition-colors truncate",
                            isActive ? "text-white" : "text-neutral-400"
                        )}>
                            {instructor.name}
                        </h3>
                        <p className="text-sm text-text-secondary truncate">{instructor.role}</p>
                    </div>
                    {/* <span className={cn(
                        "hidden sm:inline-flex px-3 py-1 text-xs rounded-full transition-colors whitespace-nowrap",
                        isActive
                            ? "bg-green-500/20 text-green-400"
                            : "bg-neutral-800 text-text-secondary"
                    )}>
                        {instructor.track}
                    </span> */}
                </div>

                {/* Expanded content when active */}
                <AnimatePresence>
                    {isActive && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                        >
                            {/* Desktop: Just bio and stats */}
                            <div className="hidden lg:block">
                                <p className="text-sm text-text-secondary mt-3 leading-relaxed">
                                    {instructor.bio}
                                </p>
                                <div className="flex items-center gap-4 mt-3 text-xs text-text-secondary">
                                    <span className="flex items-center gap-1">
                                        <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                                        {course.rating} rating
                                    </span>
                                    <span>+ {course.students.toLocaleString()} students</span>
                                </div>
                            </div>

                            {/* Mobile: Full course content inside accordion */}
                            <div className="lg:hidden mt-4 space-y-4">
                                {/* Bio and stats */}
                                <div>
                                    <p className="text-sm text-text-secondary leading-relaxed">
                                        {instructor.bio}
                                    </p>
                                    <div className="flex items-center gap-4 mt-3 text-xs text-text-secondary">
                                        <span className="flex items-center gap-1">
                                            <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                                            {course.rating} rating
                                        </span>
                                        <span>+ {course.students.toLocaleString()} students</span>
                                    </div>
                                </div>

                                {/* Mobile Video Preview */}
                                <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10">
                                    <div className="mask-b-from-50% relative w-full h-full">
                                        <HeroVideoDialog
                                            imageRounded='rounded-xl'
                                            className="block w-full h-full"
                                            animationStyle="from-center"
                                            videoSrc="https://www.youtube.com/embed/Fvl1WWec5nY?si=XbiPYIhpIRBdapcK"
                                            thumbnailSrc="https://i.ytimg.com/vi/Fvl1WWec5nY/sd2.jpg?sqp=-oaymwEoCIAFEOAD8quKqQMcGADwAQH4AbYIgAKAD4oCDAgAEAEYGiBlKF4wDw==&rs=AOn4CLBdClHCaaDFkIikPehFcItw_DEBjw"
                                            thumbnailAlt={course.title}
                                        />
                                        {/* Play Demo Button */}
                                        {/* <button className="absolute inset-0 flex items-center justify-center group">
                                            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300 ring-1 ring-white/20">
                                                <Play className="w-6 h-6 md:w-8 md:h-8 text-white fill-white ml-1" />
                                            </div>
                                        </button> */}

                                        {/* Level Badge */}
                                        {/* <div className="absolute top-4 left-4">
                                            <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-black/50 backdrop-blur-sm text-white border border-white/10">
                                                {course.level}
                                            </span>
                                        </div> */}
                                    </div>

                                    {/* Course Stats Overlay */}
                                    <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-2 pointer-events-none">
                                        <div className="flex items-center gap-1 text-xs text-white/90">
                                            <Clock className="w-3.5 h-3.5" />
                                            <span>{course.duration}</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-xs text-white/90">
                                            <BookOpen className="w-3.5 h-3.5" />
                                            <span>{course.lessons} lessons</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Course Title & Description */}
                                <div className="space-y-2">
                                    <h4 className="text-lg font-semibold text-white leading-tight">
                                        {course.title}
                                    </h4>
                                    <p className="text-sm text-text-secondary leading-relaxed">
                                        {course.description}
                                    </p>
                                </div>

                                {/* Curriculum */}
                                <div className="space-y-2">
                                    <h5 className="text-xs font-medium text-neutral-400 uppercase tracking-wider">
                                        {t("whatYoullLearn")}
                                    </h5>
                                    <div className="grid grid-cols-1 gap-2">
                                        {course.curriculum.slice(0, 4).map((item, index) => (
                                            <div
                                                key={index}
                                                className="flex items-start gap-2 text-sm text-text-secondary"
                                            >
                                                <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                                                <span className="leading-relaxed">{item}</span>
                                            </div>
                                        ))}
                                        <div className="flex items-start gap-2 text-sm text-text-secondary">
                                            {/* <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" /> */}
                                            <span className="leading-relaxed">{t("andMore")}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* CTA Buttons */}
                                <div className="flex flex-col gap-2 pt-2">
                                    <Button size={'lg'} className="w-full btn-primary cursor-pointer">
                                        {t("enroll")}
                                    </Button>
                                    <Button size={'lg'} variant={'outline'} className="w-full bg-transparent cursor-pointer hover:bg-input/50!">
                                        {t("viewDetails")}
                                    </Button>
                                    {/* <button className="py-3 px-6 rounded-xl border border-white/10 text-white font-medium hover:border-white/20 hover:bg-white/5 transition-colors flex items-center justify-center gap-2">
                                        <Play className="w-4 h-4" />
                                        Watch Preview
                                    </button> */}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
});

InstructorCard.displayName = 'InstructorCard';

interface CourseDetailsProps {
    instructor: typeof instructors[0];
}

const CourseDetails = React.memo(function CourseDetails({ instructor }: CourseDetailsProps) {
    const t = useTranslations("instructors");
    const { course } = instructor;

    return (
        <motion.div
            initial={{ opacity: 0, filter: 'blur(10x)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(10x)' }}
            transition={{
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1]
            }}
            className="relative bg-background shadow-xs rounded-3xl overflow-hidden"
            style={{
                background: `
                    linear-gradient(rgb(0, 0, 0), rgb(0, 0, 0)) padding-box,
                    linear-gradient(180deg, rgba(255, 255, 255, 0.1) 0%, rgb(0, 0, 0) 50%) border-box
                `,
                border: "2px solid transparent",
            }}
        >
            {/* Top glow */}
            <div
                className="absolute left-1/2 top-0 z-0 h-[300px] w-[60%] -translate-x-1/2 pointer-events-none"
                style={{
                    background: `radial-gradient(50% 100% at 50% 0%, rgba(34, 197, 94, 0.08) 0%, rgba(0,0,0,0) 100%)`,
                }}
            />

            <div className="relative z-10">

                {/* Course Image with Play Button */}
                <div className="relative aspect-video">
                    {/* Video with mask gradient - no overlay blocking clicks */}
                    <div className="mask-b-from-50% relative w-full h-full">
                        <HeroVideoDialog
                            imageRounded='rounded-[20px]'
                            className="block w-full h-full"
                            animationStyle="from-center"
                            videoSrc="https://www.youtube.com/embed/Fvl1WWec5nY?si=XbiPYIhpIRBdapcK"
                            thumbnailSrc="https://i.ytimg.com/vi/Fvl1WWec5nY/sd2.jpg?sqp=-oaymwEoCIAFEOAD8quKqQMcGADwAQH4AbYIgAKAD4oCDAgAEAEYGiBlKF4wDw==&rs=AOn4CLBdClHCaaDFkIikPehFcItw_DEBjw"
                            thumbnailAlt={course.title}

                        />
                        {/* Play Demo Button */}
                        {/* <button className="absolute inset-0 flex items-center justify-center group">
                        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300 ring-1 ring-white/20">
                            <Play className="w-6 h-6 md:w-8 md:h-8 text-white fill-white ml-1" />
                        </div>
                    </button> */}

                        {/* Level Badge */}
                        {/* <div className="absolute top-4 left-4">
                        <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-black/50 backdrop-blur-sm text-white border border-white/10">
                            {course.level}
                        </span>
                    </div> */}
                    </div>

                    {/* Course Stats Overlay - pointer-events-none so it doesn't block clicks */}
                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-3 md:gap-4 pointer-events-none">
                        <div className="flex items-center gap-1.5 text-sm text-white/90">
                            <Clock className="w-4 h-4" />
                            <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-sm text-white/90">
                            <BookOpen className="w-4 h-4" />
                            <span>{course.lessons} lessons</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-sm text-white/90">
                            <Users className="w-4 h-4" />
                            <span>+{course.students.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-sm ml-auto">
                            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                            <span className="text-white font-medium">{course.rating}</span>
                            <span className="text-white/60">({course.reviews})</span>
                        </div>
                    </div>
                </div>

                {/* Course Info */}
                <div className="p-5 md:p-6 space-y-5">
                    {/* Title & Description */}
                    <div className="space-y-3">
                        <h3 className="text-xl md:text-2xl font-semibold text-white leading-tight">
                            {course.title}
                        </h3>
                        <p className="text-text-secondary leading-relaxed">
                            {course.description}
                        </p>
                    </div>

                    {/* Instructor Mini Card */}
                    <div
                        className="flex items-center gap-3 p-3 rounded-xl overflow-hidden"
                        style={{
                            background: `
                                linear-gradient(rgb(23, 23, 23), rgb(23, 23, 23)) padding-box,
                                linear-gradient(0deg, rgb(23, 23, 23) 25%, rgba(255, 255, 255, 0.1)) border-box
                            `,
                            border: "1px solid transparent",
                        }}
                    >
                        <img
                            src={instructor.avatar}
                            alt={instructor.name}
                            loading="lazy"
                            decoding="async"
                            className="size-10 rounded-full object-cover"
                        />
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">{instructor.name}</p>
                            <p className="text-xs text-text-secondary truncate">{instructor.role}</p>
                        </div>
                        <span className="px-2.5 py-1 text-xs rounded-full bg-green-500/20 text-green-400">
                            {t("instructor")}
                        </span>
                    </div>

                    {/* Curriculum */}
                    <div className="space-y-3">
                        <h4 className="text-sm font-medium text-neutral-400 uppercase tracking-wider">
                            {t("whatYoullLearn")}
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                            {course.curriculum.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex items-start gap-2.5 text-sm text-text-secondary"
                                >
                                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                                    <span className="leading-relaxed">{item}</span>
                                </div>
                            ))}
                            <div
                                className="flex items-start gap-2.5 text-sm text-text-secondary"
                            >
                                {/* <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" /> */}
                                <span className="leading-relaxed">{t("andMore")}</span>
                            </div>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                        <Button size={'lg'} className="flex-1 btn-primary cursor-pointer">
                            {t("enroll")}
                        </Button>
                        <Button size={'lg'} variant={'outline'} className="px-15 bg-transparent cursor-pointer hover:bg-input/50!">{t("viewDetails")}</Button>
                        {/* <button className="py-3 px-6 rounded-xl border border-white/10 text-white font-medium hover:border-white/20 hover:bg-white/5 transition-colors flex items-center justify-center gap-2">
                            <Play className="w-4 h-4" />
                            Watch Preview
                        </button> */}
                    </div>
                </div>
            </div>
        </motion.div>
    );
});

CourseDetails.displayName = 'CourseDetails';