import React from "react";
import { notFound } from "next/navigation";
import { courses } from "@/constants/courses";
import {
  CourseHero,
  CourseSidebar,
  CourseContent,
  CourseLearn,
  CourseRequirements,
  InstructorCard,
} from "./components";

interface CoursePageProps {
  params: Promise<{
    id: string;
    locale: string;
  }>;
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { id } = await params;

  // Find course by ID or slug
  const course = courses.find((c) => c.id === id || c.slug === id);

  if (!course) {
    notFound();
  }

  return (
    <>
      <div className="min-h-screen bg-black text-white pb-20">
        {/* Background Glow - Hero pattern */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] opacity-20 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, #47B671 0%, transparent 70%)",
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          {/* Hero Section */}
          <section className="pt-12 pb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Left: Course Info */}
              <div className="lg:col-span-7">
                <CourseHero course={course} />
              </div>

              {/* Right: Sidebar */}
              <div className="lg:col-span-5">
                <CourseSidebar course={course} />
              </div>
            </div>
          </section>

          {/* Main Content */}
          <main className="pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Left Column - Main Content */}
              <div className="lg:col-span-7 space-y-12">
                {/* What You'll Learn */}
                <CourseLearn outcomes={course.whatYouWillLearn} />

                {/* Course Content / Curriculum */}
                <CourseContent
                  modules={course.curriculum}
                  totalHours={course.totalHours}
                  totalLessons={course.totalLessons}
                />

                {/* Requirements & Target Audience */}
                <CourseRequirements
                  requirements={course.requirements}
                  targetAudience={course.targetAudience}
                />

                {/* Instructor */}
                <InstructorCard instructor={course.instructor} />
              </div>

              {/* Right Column - Empty on desktop (sidebar is sticky in hero) */}
              <div className="lg:col-span-5 hidden lg:block" />
            </div>
          </main>
        </div>
      </div>

    </>
  );
}

// Generate static params for all courses
export async function generateStaticParams() {
  return courses.map((course) => ({
    id: course.slug,
  }));
}


// {/* <div className="min-h-screen bg-black text-white pb-20">
//         {/* Background Glow - Hero pattern */}
//         <div
//           className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] opacity-20 pointer-events-none"
//           style={{
//             background:
//               "radial-gradient(circle at 50% 0%, #47B671 0%, transparent 70%)",
//           }}
//         />

//         <div className="container mx-auto px-4 relative z-10">
//           {/* Hero Section */}
//           <section className="pt-12 pb-12">
//             <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
//               {/* Left: Course Info */}
//               <div className="lg:col-span-7">
//                 <CourseHero course={course} />
//               </div>

//               {/* Right: Sidebar */}
//               <div className="lg:col-span-5">
//                 <CourseSidebar course={course} />
//               </div>
//             </div>
//           </section>

//           {/* Main Content */}
//           <main className="pb-20">
//             <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
//               {/* Left Column - Main Content */}
//               <div className="lg:col-span-7 space-y-12">
//                 {/* What You'll Learn */}
//                 <CourseLearn outcomes={course.whatYouWillLearn} />

//                 {/* Course Content / Curriculum */}
//                 <CourseContent
//                   modules={course.curriculum}
//                   totalHours={course.totalHours}
//                   totalLessons={course.totalLessons}
//                 />

//                 {/* Requirements & Target Audience */}
//                 <CourseRequirements
//                   requirements={course.requirements}
//                   targetAudience={course.targetAudience}
//                 />

//                 {/* Instructor */}
//                 <InstructorCard instructor={course.instructor} />
//               </div>

//               {/* Right Column - Empty on desktop (sidebar is sticky in hero) */}
//               <div className="lg:col-span-5 hidden lg:block" />
//             </div>
//           </main>
//         </div>
//       </div> */}