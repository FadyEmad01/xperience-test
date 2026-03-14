// components/course/CourseModal.tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, FileEdit, ArrowLeft, X, Clock, Award } from 'lucide-react';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

import { ApplicationForm } from './ApplicationForm';
import { Course } from '@/types/course';
import { fa } from 'zod/v4/locales';

interface CourseModalProps {
  course: Course;
  isOpen: boolean;
  onClose: () => void;
}

type ModalView = 'options' | 'application';

export function CourseModal({ course, isOpen, onClose }: CourseModalProps) {
  const [currentView, setCurrentView] = useState<ModalView>('options');

  const handleWhatsAppContact = () => {
    const message = encodeURIComponent(
      `Hello! I'm interested in the "${course.title}" course. Can you provide more information?`
    );
    const whatsappNumber = '201234567890'; // Replace with your WhatsApp number
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  const handleClose = () => {
    onClose();
    // Reset view after animation completes
    setTimeout(() => setCurrentView('options'), 300);
  };

  const handleApplicationSuccess = () => {
    setTimeout(() => {
      handleClose();
    }, 500);
  };

  return (
    <Dialog
      open={isOpen} onOpenChange={handleClose}>
      <DialogContent
        data-lenis-prevent
        showCloseButton={false}
        className="sm:max-w-md p-0 gap-0 overflow-hidden border-0 rounded-3xl shadow-2xl"
        style={{
          background: `
                        linear-gradient(rgb(0, 0, 0), rgb(0, 0, 0)) padding-box,
                        linear-gradient(180deg, rgba(255, 255, 255, 0.15) 0%, rgb(0, 0, 0) 50%) border-box
                    `,
          border: "2px solid transparent",
        }}
      >
        {/* Top Glow */}
        <div
          className="absolute left-1/2 top-0 z-0 h-[200px] w-[80%] -translate-x-1/2 pointer-events-none"
          style={{
            background: `radial-gradient(50% 100% at 50% 0%, rgba(34, 197, 94, 0.15) 0%, rgba(0,0,0,0) 100%)`,
          }}
        />

        {/* Custom Header */}
        <div className="relative z-10">
          <DialogHeader className="relative p-6 pb-4">
            <div className="flex items-center justify-between">
              <AnimatePresence mode="wait">
                {currentView === 'application' && (
                  <motion.button
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    onClick={() => setCurrentView('options')}
                    className="p-2 -ml-2 rounded-full hover:bg-white/10 transition-colors"
                  >
                    <ArrowLeft className="h-5 w-5 text-neutral-400" />
                  </motion.button>
                )}
              </AnimatePresence>
              <button
                onClick={handleClose}
                className="p-2 -mr-2 rounded-full hover:bg-white/10 transition-colors ml-auto"
              >
                <X className="h-5 w-5 text-neutral-400" />
              </button>
            </div>
            <DialogTitle className="text-center mt-2">
              <AnimatePresence mode="wait">
                {currentView === 'options' ? (
                  <motion.div
                    key="options-title"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <span className="text-xl md:text-2xl font-bold effect-font-hero effect-font-gradient effect-font-styling">
                      {course.title}
                    </span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="application-title"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <span className="text-xl font-bold text-white">
                      Submit Application
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </DialogTitle>
          </DialogHeader>
        </div>

        {/* Content */}
        <div className="relative z-10 px-6 pb-6">
          <AnimatePresence mode="wait">
            {currentView === 'options' ? (
              <motion.div
                key="options"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
                className="space-y-3"
              >
                {/* WhatsApp Button */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    onClick={handleWhatsAppContact}
                    className="w-full h-14 rounded-xl bg-green-600 hover:bg-green-700 text-white font-medium text-base shadow-lg shadow-green-500/25 transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Contact Sales on WhatsApp
                  </Button>
                </motion.div>

                {/* Divider */}
                <div className="relative py-2">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/10" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-black px-3 text-neutral-500">
                      or
                    </span>
                  </div>
                </div>

                {/* Application Button */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    onClick={() => setCurrentView('application')}
                    variant="outline"
                    className="w-full h-14 rounded-xl border-2 border-white/10 hover:border-green-500/50 bg-transparent hover:bg-green-500/10 text-white font-medium text-base transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer"
                  >
                    <FileEdit className="h-5 w-5" />
                    Submit an Application
                  </Button>
                </motion.div>

                {/* Course Info */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="mt-6 p-4 rounded-xl"
                  style={{
                    background: `
                                            linear-gradient(rgb(23, 23, 23), rgb(23, 23, 23)) padding-box,
                                            linear-gradient(0deg, rgb(23, 23, 23) 25%, rgba(255, 255, 255, 0.08)) border-box
                                        `,
                    border: "1px solid transparent",
                  }}
                >
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      Duration
                    </span>
                    <span className="font-medium text-white">
                      {course.totalHours} hours
                    </span>
                  </div>
                  {course.hasInternship && (
                    <div className="flex items-center justify-between text-sm mt-3 pt-3 border-t border-white/5">
                      <span className="text-text-secondary flex items-center gap-2">
                        <Award className="w-4 h-4" />
                        Internship
                      </span>
                      <span className="font-medium text-green-400">
                        ✓ Included
                      </span>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="application"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
              >
                <ApplicationForm
                  courseTitle={course.title}
                  onSuccess={handleApplicationSuccess}
                  onBack={() => setCurrentView('options')}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}