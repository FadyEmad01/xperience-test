// app/courses/page.tsx
import { CourseGrid } from '@/components/courses/CourseGrid';
import HeroCoursesSection from '@/components/courses/Hero';
import Container from '@/components/layout/Container';
import { courses } from '@/constants/courses';
import { Course } from '@/types/course';

// const courses: Course[] = [
//     {
//         id: '1',
//         title: 'Advanced Web Development with React & Next.js',
//         description:
//             'Master modern web development with React 18, Next.js 14, TypeScript, and industry best practices. Build production-ready applications from scratch.',
//         image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop',
//         totalHours: 48,
//         totalLessons: 128,
//         hasInternship: true,
//         category: 'Development',
//         level: 'advanced',
//         rating: 4.9,
//         reviews: 486,
//         students: 2840,
//         instructor: {
//             name: 'Ahmed Hassan',
//             role: 'Senior Frontend Engineer',
//             avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
//         },
//         curriculum: [
//             'React Fundamentals & Hooks Deep Dive',
//             'State Management with Zustand & Redux',
//             'Next.js App Router & Server Actions',
//             'Authentication & Authorization',
//             'Database Integration with Prisma',
//             'Deployment & Performance Optimization',
//         ],
//         previewVideo: 'https://www.youtube.com/embed/Fvl1WWec5nY?si=XbiPYIhpIRBdapcK',
//     },
//     {
//         id: '2',
//         title: 'UI/UX Design Fundamentals',
//         description:
//             'Learn the principles of user interface and user experience design. Create beautiful, functional designs using Figma and modern design systems.',
//         image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
//         totalHours: 36,
//         totalLessons: 84,
//         hasInternship: false,
//         category: 'Design',
//         level: 'beginner',
//         rating: 4.8,
//         reviews: 324,
//         students: 1920,
//         instructor: {
//             name: 'Sarah Mitchell',
//             role: 'Product Designer',
//             avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
//         },
//         curriculum: [
//             'Design Thinking & User Research',
//             'Wireframing & Prototyping',
//             'Figma Mastery',
//             'Design Systems & Components',
//             'Accessibility & Inclusive Design',
//         ],
//     },
//     {
//         id: '3',
//         title: 'Data Science & Machine Learning',
//         description:
//             'Dive into data science with Python, pandas, and scikit-learn. Build predictive models and gain insights from complex datasets.',
//         image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
//         totalHours: 60,
//         totalLessons: 156,
//         hasInternship: true,
//         category: 'Data Science',
//         level: 'intermediate',
//         rating: 4.9,
//         reviews: 567,
//         students: 3200,
//         instructor: {
//             name: 'Mohamed Ali',
//             role: 'Data Scientist',
//             avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
//         },
//         curriculum: [
//             'Python for Data Science',
//             'Data Analysis with Pandas',
//             'Machine Learning Fundamentals',
//             'Deep Learning with TensorFlow',
//             'Model Deployment & MLOps',
//         ],
//     },
//     {
//         id: '4',
//         title: 'Mobile App Development with Flutter',
//         description:
//             'Build cross-platform mobile applications using Flutter and Dart. Create beautiful, natively compiled apps for iOS and Android.',
//         image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop',
//         totalHours: 42,
//         totalLessons: 112,
//         hasInternship: true,
//         category: 'Mobile',
//         level: 'intermediate',
//         rating: 4.7,
//         reviews: 289,
//         students: 1560,
//         instructor: {
//             name: 'Lina Khaled',
//             role: 'Mobile Developer',
//             avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
//         },
//         curriculum: [
//             'Dart Programming Language',
//             'Flutter Widgets & Layouts',
//             'State Management',
//             'Firebase Integration',
//             'App Store Deployment',
//         ],
//     },
//     {
//         id: '5',
//         title: 'Cloud Architecture & DevOps',
//         description:
//             'Master cloud services with AWS and Azure. Learn CI/CD pipelines, containerization with Docker, and Kubernetes orchestration.',
//         image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop',
//         totalHours: 54,
//         totalLessons: 140,
//         hasInternship: true,
//         category: 'DevOps',
//         level: 'advanced',
//         rating: 4.8,
//         reviews: 412,
//         students: 2100,
//         instructor: {
//             name: 'Omar Youssef',
//             role: 'DevOps Engineer',
//             avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
//         },
//         curriculum: [
//             'Docker & Containerization',
//             'Kubernetes Orchestration',
//             'AWS Core Services',
//             'Infrastructure as Code',
//             'CI/CD Pipelines',
//         ],
//     },
//     {
//         id: '6',
//         title: 'Digital Marketing Masterclass',
//         description:
//             'Learn SEO, social media marketing, content strategy, and paid advertising. Develop skills to grow any business online.',
//         image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
//         totalHours: 30,
//         totalLessons: 72,
//         hasInternship: false,
//         category: 'Marketing',
//         level: 'beginner',
//         rating: 4.6,
//         reviews: 198,
//         students: 980,
//         instructor: {
//             name: 'Nour Ahmed',
//             role: 'Marketing Strategist',
//             avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
//         },
//         curriculum: [
//             'SEO Fundamentals',
//             'Social Media Marketing',
//             'Content Strategy',
//             'Google Ads & PPC',
//             'Analytics & Reporting',
//         ],
//     },
// ];

export default function CoursesPage() {
    return (
        <>
            <HeroCoursesSection />
            {/* Courses Section */}
            <section className="relative pb-20 lg:pb-32 -mt-8">
                <Container>
                    <CourseGrid courses={courses} />
                </Container>
            </section>
        </>
    );
}