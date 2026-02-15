"use client";

import courseData from "../data/music_courses.json";
import { BackgroundGradient } from "./ui/background-gradient";
import Link from "next/link";

const FeaturedCourses = () => {
  interface Course {
    id: number;
    title: string;
    slug: string;
    description: string;
    price: number;
    instructor: string;
    isFeatured: boolean;
    image: string;
  }

  const featuredCourses = courseData.courses.filter(
    (courses: Course) => courses.isFeatured,
  );

  return (
    <div className="py-12 bg-gray-900">
      <div className="flex flex-col text-center">
        <h2 className="text-teal-600 font-semibold">FEATURED COURSES</h2>
        <p className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-white">
          Learn With the Best
        </p>
      </div>
      <div className="mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {featuredCourses.map((course: Course) => (
            <div key={course.id} className="flex justify-center">
              <BackgroundGradient className="flex flex-col rounded-[22px] bg-white dark:bg-zinc-900 overflow-hidden h-full max-w-sm">
                <div className="flex items-center text-center flex-grow p-4 sm:p-6 flex-col">
                  <p className="text-lg sm:text-xl mt-4 text-black mb-2 dark:text-neutral-200">{course.title}</p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 flex-grow">{course.description}</p>
                  <Link href={"/courses"}>{course.slug} Learn more</Link>
                </div>
              </BackgroundGradient>
            </div>
          ))}
        </div>
      </div>
      <div></div>
    </div>
  );
};

export default FeaturedCourses;
