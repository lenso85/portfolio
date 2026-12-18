
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaPalette,
  FaCode,
  FaBrain,
} from "react-icons/fa";

const services = [
  {
    title: "Web Design",
    icon: FaPalette,
    description:
      "Creating clean, modern, and responsive website designs with attractive layouts, intuitive navigation, and user-friendly interfaces.",
    details:
      "I focus on visual consistency, accessibility, responsive layouts, and engaging user experiences using HTML, CSS, Tailwind CSS, and modern frontend tools.",
  },
  {
    title: "Full Stack Development",
    icon: FaCode,
    description:
      "Building functional and responsive web applications with modern frontend and backend technologies.",
    details:
      "I develop interactive interfaces using React and JavaScript, build server-side applications using Node.js and Express.js, and manage application data using PostgreSQL and MongoDB.",
  },
  {
    title: "AI & Machine Learning",
    icon: FaBrain,
    description:
      "Exploring intelligent software solutions through machine learning, data processing, and image classification.",
    details:
      "My interests include Python, machine learning algorithms, deep learning, convolutional neural networks, and practical AI projects.",
  },
];

const Services = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section
      id="services"
      className="max-w-[1200px] mx-auto px-6 py-16 overflow-hidden"
    >
      {/* Heading */}
      <div className="text-center mb-14">
        <span className="inline-block px-4 py-1.5 rounded-full bg-red-500/10 text-red-600 text-xs font-semibold mb-5">
          WHAT I OFFER
        </span>

        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
          My <span className="text-red-600">Services</span>
        </h2>

        <p className="mt-5 text-zinc-600 dark:text-zinc-300 text-base sm:text-lg max-w-2xl mx-auto">
          I create practical digital solutions through modern web
          development, creative design, and emerging AI technologies.
        </p>
      </div>

      {/* Service Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
        {services.map((service, index) => {
          const open = openIndex === index;
          const Icon = service.icon;

          return (
            <div
              key={service.title}
              className="bg-red-50 dark:bg-zinc-900 rounded-2xl p-7 flex flex-col shadow-sm border border-red-100 dark:border-zinc-800 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-red-100 dark:bg-red-500/10 flex items-center justify-center mb-6">
                <Icon className="text-2xl text-red-600" />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mt-5 text-base leading-7 text-zinc-700 dark:text-zinc-300">
                {service.description}
              </p>

              {/* Additional Details */}
              {open && (
                <p className="mt-4 text-sm leading-7 text-zinc-600 dark:text-zinc-400 border-t border-red-200 dark:border-zinc-700 pt-4">
                  {service.details}
                </p>
              )}

              {/* Buttons */}
              <div className="mt-auto pt-8 flex flex-col items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(open ? null : index)
                  }
                  aria-expanded={open}
                  className="px-7 py-3 rounded-full border-2 border-red-600 font-semibold text-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 hover:scale-105"
                >
                  {open ? "Show Less" : "Read More"}
                </button>

                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-red-600 transition-colors"
                >
                  Discuss a Project →
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Services;
