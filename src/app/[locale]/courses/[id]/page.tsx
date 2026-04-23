'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { 
    Clock, BookOpen, Users, Star, CheckCircle2, 
    Award, Globe, PlayCircle, LucideIcon 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HeroVideoDialog } from '@/components/ui/hero-video-dialog';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { courses } from '@/constants/courses';

export default function CourseDetailPage() {
    const { id } = useParams();
    
    // Find course by ID or Slug
    const course = courses.find(c => c.id === id || c.slug === id);

    if (!course) return <div className="text-white p-20 text-center">Course not found</div>;

    return (
        <div className="min-h-screen bg-black text-white pb-20">
            {/* --- Hero Section --- */}
            <section className="relative pt-12 pb-20 overflow-hidden">
                {/* Background Glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] opacity-20 pointer-events-none"
                    style={{ background: 'radial-gradient(circle at 50% 0%, #22c55e 0%, transparent 70%)' }} />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        
                        {/* Left: Info */}
                        <div className="lg:col-span-7 space-y-6">
                            <div className="flex flex-wrap gap-3">
                                <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-bold uppercase tracking-widest border border-green-500/20">
                                    {course.category}
                                </span>
                                <span className="px-3 py-1 rounded-full bg-white/5 text-white/70 text-xs border border-white/10">
                                    {course.level.toUpperCase()}
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-5xl font-bold leading-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
                                {course.title}
                            </h1>
                            
                            <p className="text-xl text-neutral-400 leading-relaxed">
                                {course.subtitle}
                            </p>

                            <div className="flex flex-wrap items-center gap-6 text-sm text-neutral-300">
                                <div className="flex items-center gap-1.5">
                                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                    <span className="font-bold text-white">{course.rating}</span>
                                    <span className="text-neutral-500">({course.reviews} reviews)</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <Users className="w-4 h-4 text-neutral-500" />
                                    <span>{course.students.toLocaleString()} students</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <Globe className="w-4 h-4 text-neutral-500" />
                                    <span>{course.language}</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 pt-4">
                                <img src={course.instructor.avatar} alt={course.instructor.name} className="w-12 h-12 rounded-full border border-white/10" />
                                <div>
                                    <p className="text-sm text-neutral-400">Created by</p>
                                    <p className="text-white font-medium hover:text-green-400 transition-colors cursor-pointer">{course.instructor.name}</p>
                                </div>
                            </div>
                        </div>

                        {/* Right: Sidebar Container */}
                        <div className="lg:col-span-5">
                            <div className="sticky top-24 p-1 rounded-[32px] border border-white/10 bg-[#0A0A0A]">
                                <div className="aspect-video relative group overflow-hidden rounded-[28px]">
                                    <HeroVideoDialog
                                        videoSrc={course.previewVideo || ""}
                                        thumbnailSrc={course.image}
                                        thumbnailAlt={course.title}
                                        animationStyle="from-center"
                                    />
                                </div>
                                <div className="p-6 space-y-6">
                                    <div className="flex items-baseline gap-3">
                                        <span className="text-3xl font-bold">${course.price.current}</span>
                                        <span className="text-xl text-neutral-500 line-through">${course.price.original}</span>
                                    </div>
                                    
                                    <div className="flex flex-col gap-3">
                                        <Button className="w-full py-6 text-lg font-bold bg-green-500 hover:bg-green-600 text-black rounded-xl">
                                            Enroll Now
                                        </Button>
                                    </div>

                                    <div className="space-y-4 pt-4 border-t border-white/5">
                                        <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">This course includes:</p>
                                        <div className="grid grid-cols-1 gap-3">
                                            {/* Note how we pass the component name (Clock) not the element (<Clock />) */}
                                            <FeatureItem icon={Clock} text={`${course.totalHours} hours on-demand video`} />
                                            <FeatureItem icon={BookOpen} text={`${course.totalLessons} Lessons`} />
                                            {course.hasCertificate && <FeatureItem icon={Award} text="Certificate of completion" />}
                                            <FeatureItem icon={Globe} text="Full lifetime access" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- Main Content --- */}
            <main className="container mx-auto px-4 mt-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-7 space-y-16">
                        
                        {/* What you'll learn */}
                        <section className="p-8 rounded-3xl border border-white/10 bg-white/[0.02]">
                            <h2 className="text-2xl font-bold mb-6">What you'll learn</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {course.whatYouWillLearn.map((item, i) => (
                                    <div key={i} className="flex gap-3 text-neutral-300">
                                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                                        <span className="text-sm leading-relaxed">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Curriculum */}
                        <section>
                            <h2 className="text-2xl font-bold mb-6">Course Content</h2>
                            <Accordion type="single" collapsible className="space-y-3">
                                {course.curriculum.map((module, idx) => (
                                    <AccordionItem key={module.id} value={module.id} className="border border-white/10 bg-white/[0.02] rounded-2xl px-4">
                                        <AccordionTrigger className="hover:no-underline">
                                            <div className="flex flex-col items-start text-left">
                                                <span className="text-green-500 text-xs font-mono">Module {idx + 1}</span>
                                                <span className="text-lg font-semibold">{module.title}</span>
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent className="space-y-2">
                                            {module.lessons.map((lesson) => (
                                                <div key={lesson.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 group">
                                                    <div className="flex items-center gap-3">
                                                        <PlayCircle className="w-4 h-4 text-neutral-500 group-hover:text-green-500" />
                                                        <span className="text-sm text-neutral-300">{lesson.title}</span>
                                                    </div>
                                                    <span className="text-xs text-neutral-500 font-mono">{lesson.duration}</span>
                                                </div>
                                            ))}
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </section>

                        {/* Instructor */}
                        <section className="space-y-6">
                            <h2 className="text-2xl font-bold">Your Instructor</h2>
                            <div className="p-8 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent">
                                <div className="flex flex-col md:flex-row gap-8">
                                    <img src={course.instructor.avatar} className="w-32 h-32 rounded-2xl object-cover border border-white/10" alt="" />
                                    <div className="space-y-4">
                                        <div>
                                            <h3 className="text-xl font-bold">{course.instructor.name}</h3>
                                            <p className="text-green-400 text-sm">{course.instructor.role}</p>
                                        </div>
                                        <div className="flex gap-6">
                                            <InstructorStat icon={Star} value={course.instructor.rating} label="Rating" />
                                            <InstructorStat icon={Users} value={course.instructor.students.toLocaleString()} label="Students" />
                                            <InstructorStat icon={BookOpen} value={course.instructor.courses} label="Courses" />
                                        </div>
                                        <p className="text-neutral-400 text-sm leading-relaxed">{course.instructor.bio}</p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
}

// --- Helper Components (Simplified) ---

interface IconProps {
    icon: LucideIcon;
    text?: string;
    value?: string | number;
    label?: string;
}

function FeatureItem({ icon: Icon, text }: { icon: LucideIcon; text: string }) {
    return (
        <div className="flex items-center gap-3 text-neutral-400 text-sm">
            <Icon className="w-4 h-4 text-neutral-500" />
            <span>{text}</span>
        </div>
    );
}

function InstructorStat({ icon: Icon, value, label }: { icon: LucideIcon; value: string | number; label: string }) {
    return (
        <div className="flex items-center gap-2">
            <Icon className="w-4 h-4 text-neutral-500" />
            <div>
                <p className="text-sm font-bold leading-none">{value}</p>
                <p className="text-[10px] uppercase text-neutral-500 font-bold tracking-tighter">{label}</p>
            </div>
        </div>
    );
}