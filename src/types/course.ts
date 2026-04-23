// // src/types/course.ts
// export interface Course {
//     id: string;
//     title: string;
//     description: string;
//     image: string;
//     totalHours: number;
//     totalLessons?: number;
//     hasInternship: boolean;
//     category: string;
//     level: 'beginner' | 'intermediate' | 'advanced';
//     rating?: number;
//     reviews?: number;
//     students?: number;
//     instructor?: {
//         name: string;
//         role: string;
//         avatar: string;
//     };
//     curriculum?: string[];
//     previewVideo?: string;
// }

// export interface ApplicationFormData {
//   fullName: string;
//   mobileNumber: string;
//   additionalDetails?: string;
// }


export interface Instructor {
    id: string;
    name: string;
    role: string;
    avatar: string;
    bio: string;
    students: number;
    courses: number;
    rating: number;
    socialLinks?: {
        twitter?: string;
        linkedin?: string;
        github?: string;
        website?: string;
    };
}

export interface Lesson {
    id: string;
    title: string;
    duration: string;
    isPreview: boolean;
    type: 'video' | 'quiz' | 'exercise' | 'article';
}

export interface Module {
    id: string;
    title: string;
    description?: string;
    lessons: Lesson[];
}

export interface Review {
    id: string;
    userName: string;
    userAvatar: string;
    rating: number;
    date: string;
    comment: string;
    helpful: number;
}

export interface FAQ {
    id: string;
    question: string;
    answer: string;
}

export interface Course {
    id: string;
    slug: string;
    title: string;
    subtitle: string;
    description: string;
    longDescription: string;
    image: string;
    previewVideo?: string;
    gallery?: string[];
    totalHours: number;
    totalLessons: number;
    totalModules: number;
    hasInternship: boolean;
    hasCertificate: boolean;
    category: string;
    tags: string[];
    level: 'beginner' | 'intermediate' | 'advanced';
    language: string;
    lastUpdated: string;
    rating: number;
    reviews: number;
    students: number;
    price: {
        current: number;
        original: number;
        currency: string;
    };
    instructor: Instructor;
    curriculum: Module[];
    whatYouWillLearn: string[];
    requirements: string[];
    targetAudience: string[];
    reviewsList: Review[];
    faqs: FAQ[];
    relatedCourses: string[];
}