// src/types/course.ts
export interface Course {
    id: string;
    title: string;
    description: string;
    image: string;
    totalHours: number;
    totalLessons?: number;
    hasInternship: boolean;
    category: string;
    level: 'beginner' | 'intermediate' | 'advanced';
    rating?: number;
    reviews?: number;
    students?: number;
    instructor?: {
        name: string;
        role: string;
        avatar: string;
    };
    curriculum?: string[];
    previewVideo?: string;
}

export interface ApplicationFormData {
  fullName: string;
  mobileNumber: string;
  additionalDetails?: string;
}