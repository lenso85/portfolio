import React, { useEffect, useState } from "react";
import { FaJs, FaNodeJs, FaPython, FaReact } from "react-icons/fa";

const skills = [
  { name: "React", percentage: 90, color: "#61DAFB", icon: FaReact },
  { name: "Node.js", percentage: 82, color: "#339933", icon: FaNodeJs },
  { name: "JavaScript", percentage: 92, color: "#F7DF1E", icon: FaJs },
  { name: "Python", percentage: 80, color: "#3776AB", icon: FaPython },
];

const categories = [
  {
    title: "Frontend",
    technologies: [
      "React",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend",
    technologies: ["Node.js", "Express.js", "REST APIs", "Prisma"],
  },
  {
    title: "Databases",
    technologies: ["PostgreSQL", "MongoDB", "MySQL", "SQLite"],
  },
  {
    title: "AI & Tools",
    technologies: ["Python", "Machine Learning", "Git", "GitHub", "VS Code"],
  },
];

const Skills = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section
      id="skills"
      className="min-h-screen py-16 px-5 sm:px-8 overflow-hidden relative"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-40 left-0 w-72 h-72 bg-red-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-0 w-72 h-72 bg-red-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-red-500/10 text-red-600 text-xs font-semibold mb-5">
            MY EXPERTISE
          </span>

          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            My <span className="text-red-600">Skills</span>
          </h1>

          <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            Technologies and tools I use to build modern web applications and
            explore Artificial Intelligence.
          </p>
        </div>

        {/* Circular Skills */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-20">
          {skills.map((skill) => {
            const radius = 60;
            const circumference = 2 * Math.PI * radius;
            const shown = visible ? skill.percentage : 0;
            const offset = circumference - (shown / 100) * circumference;
            const Icon = skill.icon;
            const size = 150;

            return (
              <div key={skill.name} className="flex flex-col items-center">
                <div className="relative" style={{ width: size, height: size }}>
                  <svg width={size} height={size} className="-rotate-90">
                    <circle
                      cx={size / 2}
                      cy={size / 2}
                      r={radius}
                      fill="none"
                      stroke="#e5e5e5"
                      strokeWidth="10"
                      className="dark:stroke-gray-700"
                    />

                    <circle
                      cx={size / 2}
                      cy={size / 2}
                      r={radius}
                      fill="none"
                      stroke={skill.color}
                      strokeWidth="10"
                      strokeDasharray={circumference}
                      strokeDashoffset={offset}
                      strokeLinecap="round"
                      className="transition-all duration-1000 ease-out"
                    />
                  </svg>

                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
                    <Icon style={{ color: skill.color }} className="text-2xl" />
                    <span className="text-xl font-bold text-gray-900 dark:text-white">
                      {shown}%
                    </span>
                  </div>
                </div>

                <h3 className="mt-4 font-semibold text-gray-700 dark:text-gray-200">
                  {skill.name}
                </h3>
              </div>
            );
          })}
        </div>

        {/* Technology Categories */}
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-8">
            Technologies I <span className="text-red-600">Work With</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {categories.map((category) => (
              <div
                key={category.title}
                className="bg-white dark:bg-zinc-900 rounded-xl p-5 border border-gray-100 dark:border-zinc-800 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <h3 className="text-lg font-bold text-zinc-800 mb-4">
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {category.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-2 rounded-lg text-sm bg-red-50 dark:bg-zinc-800 text-gray-700 dark:text-gray-200 hover:bg-red-600 hover:text-white transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
