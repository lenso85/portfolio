import { useState } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaCode,
  FaLaptopCode,
  FaDatabase,
  FaBrain,
} from "react-icons/fa";

const About = () => {
  const [expanded, setExpanded] = useState(false);

  const technologies = [
    "JavaScript",
    "TypeScript",
    "Python",
    "React",
    "Node.js",
    "Express.js",
    "Tailwind CSS",
    "PostgreSQL",
    "MongoDB",
    "MySQL",
    "Git & GitHub",
  ];

  const projects = [
    {
      title: "Project Management System",
      description:
        "A full-stack application for managing projects, tasks, and team collaboration.",
    },
    {
      title: "JIT-IMS",
      description:
        "An internship management system designed to support student internship activities and coordination.",
    },
    {
      title: "Grocify",
      description:
        "An online grocery shopping application built with modern web technologies.",
    },
    {
      title: "Plant Disease Classification",
      description:
        "An AI-based image classification project using Convolutional Neural Networks to identify plant diseases.",
    },
  ];

  return (
    <section
      id="about"
      className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 overflow-hidden"
    >
      <div className="bg-red-50 dark:bg-zinc-900 rounded-3xl px-6 sm:px-10 lg:px-14 py-12 shadow-sm">
        {/* SECTION TITLE */}
        <div className="text-center mb-12">
          <p className="text-red-600 font-semibold tracking-widest uppercase text-sm mb-3">
            Get To Know Me
          </p>

          <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 dark:text-white">
            About <span className="text-red-600">Me</span>
          </h1>

          <div className="w-20 h-1 bg-red-600 mx-auto mt-5 rounded-full"></div>
        </div>

        {/* INTRODUCTION */}
        <div className="mb-12">
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white mb-5">
            Turning Ideas Into{" "}
            <span className="text-red-600">Digital Solutions</span>
          </h2>

          <p className="text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-8">
            Hello! I'm{" "}
            <span className="text-red-600 font-semibold">Lense Gudisa</span>, a
            Software Engineering student at Jimma University with a passion for
            Full Stack Development and Artificial Intelligence. I enjoy
            designing and developing modern, responsive, and user-friendly
            applications that solve real-world problems.
          </p>

          <p className="mt-4 text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-8">
            My development interests include building interactive web
            applications with React, developing backend services using Node.js
            and Express.js, and working with databases such as PostgreSQL and
            MongoDB. I'm also exploring Python, Machine Learning, and Deep
            Learning to expand my technical knowledge.
          </p>
        </div>

        {/* WHAT I DO */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-7">
            What I <span className="text-red-600">Do</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
              <FaCode className="text-3xl text-red-600 mb-4" />
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                Frontend Development
              </h3>
              <p className="text-zinc-600 dark:text-zinc-300 leading-7">
                Creating responsive and interactive user interfaces using React,
                JavaScript, TypeScript, and Tailwind CSS.
              </p>
            </div>

            <div className="bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
              <FaLaptopCode className="text-3xl text-red-600 mb-4" />
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                Backend Development
              </h3>
              <p className="text-zinc-600 dark:text-zinc-300 leading-7">
                Building server-side applications and APIs using Node.js and
                Express.js.
              </p>
            </div>

            <div className="bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
              <FaDatabase className="text-3xl text-red-600 mb-4" />
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                Database Management
              </h3>
              <p className="text-zinc-600 dark:text-zinc-300 leading-7">
                Working with PostgreSQL, MongoDB, MySQL, and SQLite for
                application data management.
              </p>
            </div>

            <div className="bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
              <FaBrain className="text-3xl text-red-600 mb-4" />
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                AI & Machine Learning
              </h3>
              <p className="text-zinc-600 dark:text-zinc-300 leading-7">
                Exploring machine learning algorithms, deep learning, CNNs, and
                image classification.
              </p>
            </div>
          </div>
        </div>

        {/* TECHNOLOGIES */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">
            Technologies I <span className="text-red-600">Work With</span>
          </h2>

          <div className="flex flex-wrap gap-3">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full bg-white dark:bg-zinc-800 border border-red-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 text-sm font-medium hover:bg-red-600 hover:text-white hover:border-red-600 transition-all duration-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* PROJECTS */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">
            My Recent <span className="text-red-600">Projects</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="bg-white dark:bg-zinc-800 p-6 rounded-2xl border border-red-100 dark:border-zinc-700 hover:border-red-500 hover:shadow-lg transition-all duration-300"
              >
                <span className="text-red-600 font-bold text-sm">
                  PROJECT 0{index + 1}
                </span>

                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mt-3 mb-2">
                  {project.title}
                </h3>

                <p className="text-zinc-600 dark:text-zinc-300 leading-7">
                  {project.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CAREER GOAL */}
        <div className="mb-10 p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-800">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">
            My <span className="text-red-600">Vision</span>
          </h2>

          <p className="text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-8">
            My goal is to grow as a professional Software Engineer, continuously
            improve my technical skills, collaborate with other developers,
            contribute to open-source projects, and build innovative technology
            solutions that make a positive difference.
          </p>

          {expanded && (
            <div className="mt-5">
              <p className="text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-8">
                I believe in continuous learning, practical experience, and
                solving problems through technology. I'm always interested in
                learning new tools, exploring innovative ideas, and turning
                knowledge into meaningful projects.
              </p>
            </div>
          )}
        </div>

        {/* SOCIAL LINKS */}
        <div className="text-center">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-5">
            Let's <span className="text-red-600">Connect</span>
          </h2>

          <div className="flex justify-center gap-7 text-2xl text-zinc-700 dark:text-zinc-200">
            <a
              href="https://github.com/lenso85"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-red-600 hover:-translate-y-1 transition-all"
            >
              <FaGithub />
            </a>

            <a
              href="mailto:lensegudisa094@gmail.com"
              aria-label="Email"
              className="hover:text-red-600 hover:-translate-y-1 transition-all"
            >
              <span className="text-lg font-bold">@</span>
            </a>

            {/* Add your real LinkedIn URL when available */}
          </div>

          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className="mt-8 px-9 py-3 rounded-full border-2 border-red-600 font-semibold text-red-600 dark:text-red-400 hover:bg-red-600 hover:text-white transition-all duration-300 hover:scale-105"
          >
            {expanded ? "Show Less" : "Read More"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
