"use client";

import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import courseData from "@/data/music_courses.json";

const page = () => {
  return (
    <div className="min-h-screen bg-black py-12">
      <h1 className="text-lg md:text-7xl mt-36 text-center font-sans font-bold mb-8  text-white">
        All Courses ({courseData.courses.length})
      </h1>
      <div
        className="flex flex-wrap justify-center 
            grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 border border-blue-400 dark:border-yellow-300"
      >
        {courseData.courses.map((courses) => (
          <CardContainer key={courses.id} className="inter-var mt-4">
            <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:bg-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6">
              <CardItem
                className="text-xl font-bold text-neutral-600 dark:text-white"
                translateZ={"50"}
              >
                {courses.title}{" "}
              </CardItem>

              <CardItem
                as="p"
                className="text-sm max-w-sm mt-2 text-neutral-500 dark:text-neutral-300"
                translateZ={"60"}
              >
                {courses.description}
              </CardItem>

              <CardItem className="w-full mt-4" translateZ={"100"}>
                <img
                  src={courses.image}
                  height={1000}
                  width={1000}
                  className="h-48 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                  alt="thumbnail"
                />
              </CardItem>

              <div className="flex w-full justify-between items-center mt-20">
                <CardItem
                  className="text-xs font-normal px-4 py-2 dark:text-white"
                  translateZ={"20"}
                  as="button"
                >
                  Try now --
                </CardItem>

                <CardItem
                  className="text-xs rounded-xl px-4 py-2 font-bold dark:bg-white text-white dark:text-black"
                  translateZ={"20"}
                  as="button"
                >
                  Sign Up
                </CardItem>
              </div>
            </CardBody>
          </CardContainer>
        ))}
      </div>
    </div>
  );
};

export default page;
