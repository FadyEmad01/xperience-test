'use client'

import Container from '@/components/layout/Container';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
    motion,
    useInView,
    AnimatePresence,
} from "motion/react";
import Link from 'next/link'
import { useRef, useState } from 'react';

export default function FAQs() {
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: false, amount: 0.2 });
    const [openItem, setOpenItem] = useState<string>("");

    const faqItems = [
        {
            id: 'item-1',
            question: 'How long does shipping take?',
            answer: 'Standard shipping takes 3-5 business days, depending on your location. Express shipping options are available at checkout for 1-2 business day delivery.',
        },
        {
            id: 'item-2',
            question: 'What payment methods do you accept?',
            answer: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, and Google Pay. For enterprise customers, we also offer invoicing options.',
        },
        {
            id: 'item-3',
            question: 'Can I change or cancel my order?',
            answer: 'You can modify or cancel your order within 1 hour of placing it. After this window, please contact our customer support team who will assist you with any changes.',
        },
        {
            id: 'item-4',
            question: 'Do you ship internationally?',
            answer: "Yes, we ship to over 50 countries worldwide. International shipping typically takes 7-14 business days. Additional customs fees may apply depending on your country's import regulations.",
        },
        {
            id: 'item-5',
            question: 'What is your return policy?',
            answer: 'We offer a 30-day return policy for most items. Products must be in original condition with tags attached. Some specialty items may have different return terms, which will be noted on the product page.',
        },
    ]

    // Container variants for stagger effect
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
    }

    // Item variants with blur effect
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
    }

    // Header variants with blur
    const headerVariants = {
        hidden: {
            opacity: 0,
            y: 30,
            filter: 'blur(12px)',
        },
        visible: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: {
                duration: 0.6,
                ease: 'easeOut' as const,
            },
        },
    }

    // Glow effect variants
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
    }

    return (
        <section
            ref={sectionRef}
            className="py-16 md:py-24"
        >
            <Container>
                {/* Header with blur animation */}
                <motion.div
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={containerVariants}
                    className="mx-auto max-w-xl text-center"
                >
                    <motion.h2
                        variants={headerVariants}
                        className="text-4xl md:text-6xl ltr:leading-[1.1] ltr:sm:leading-[1.05] leading-tight tracking-[-0.005em] md:tracking-[-0.01em] mb-3 text-balance effect-font-hero effect-font-gradient effect-font-styling"
                    >
                        Frequently Asked Questions
                    </motion.h2>
                    <motion.p
                        variants={{
                            ...headerVariants,
                            visible: {
                                ...headerVariants.visible,
                                transition: {
                                    duration: 0.6,
                                    ease: 'easeOut',
                                    delay: 0.1,
                                },
                            },
                        }}
                        className="text-text-secondary mt-4 text-balance"
                    >
                        Discover quick and comprehensive answers to common questions about our platform, services, and features.
                    </motion.p>
                </motion.div>

                <div className="mx-auto mt-12 max-w-xl">
                    {/* Accordion container with stagger */}
                    <motion.div
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        variants={containerVariants}
                    >
                        <Accordion
                            type="single"
                            collapsible
                            value={openItem}
                            onValueChange={(value) => setOpenItem(value)}
                            className="w-full space-y-3 border-none"
                        >
                            {faqItems.map((item, index) => (
                                <motion.div
                                    key={item.id}
                                    variants={itemVariants}
                                    custom={index}
                                >
                                    <AccordionItem
                                        value={item.id}
                                        className="relative bg-background shadow-xs rounded-xl border px-4 overflow-hidden"
                                        style={{
                                            background: `
                                                linear-gradient(rgb(0, 0, 0), rgb(0, 0, 0)) padding-box,
                                                linear-gradient(0deg, rgb(0, 0, 0) 25%, rgba(255, 255, 255, 0.15)) border-box
                                            `,
                                            border: "2px solid transparent",
                                        }}
                                    >
                                        {/* Animated glow effect - only visible when open */}
                                        <AnimatePresence>
                                            {openItem === item.id && (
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

                                        <AccordionTrigger className="cursor-pointer items-center py-5 hover:no-underline relative z-10">
                                            <div className="flex items-center gap-3">
                                                <span className="text-base">{item.question}</span>
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent className="pb-5 relative z-10">
                                            <p className="text-base text-text-secondary">{item.answer}</p>
                                        </AccordionContent>
                                    </AccordionItem>
                                </motion.div>
                            ))}
                        </Accordion>
                    </motion.div>

                    {/* Footer link with blur animation */}
                    <motion.p
                        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                        animate={isInView ? {
                            opacity: 1,
                            y: 0,
                            filter: 'blur(0px)',
                        } : {
                            opacity: 0,
                            y: 20,
                            filter: 'blur(10px)',
                        }}
                        transition={{
                            duration: 0.5,
                            delay: 0.7,
                            ease: 'easeOut',
                        }}
                        className="text-text-secondary mt-6 px-8"
                    >
                        Can't find what you're looking for? Contact our{' '}
                        <Link
                            href="#"
                            className="text-primary font-medium hover:underline ltr:leading-[1.1] ltr:sm:leading-[1.05] leading-tight tracking-[-0.005em] md:tracking-[-0.01em] mb-3 text-balance effect-font-hero effect-font-gradient effect-font-styling"
                        >
                            customer support team
                        </Link>
                    </motion.p>
                </div>
            </Container>
        </section>
    )
}