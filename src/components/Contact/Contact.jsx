import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
  FaMapMarkerAlt,
  FaBriefcase,
} from "react-icons/fa";

// Contact email
const EMAIL = "lensegudisa094@gmail.com";

// Backend API URL
const API_URL = import.meta.env.VITE_API_URL;

const services = [
  "Web Design",
  "Full Stack Development",
  "Backend Development",
  "AI & Machine Learning",
  "Other",
];

const budgets = [
  "Less than $100",
  "$100 - $500",
  "$500 - $1,000",
  "$1,000+",
  "Not decided yet",
];

const emptyForm = {
  name: "",
  email: "",
  company: "",
  service: "",
  budget: "",
  message: "",
};

const Contact = () => {
  const [searchParams] = useSearchParams();

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const [feedback, setFeedback] = useState({
    type: "",
    message: "",
  });

  // Get selected service from URL
  useEffect(() => {
    const service = searchParams.get("service");

    if (service) {
      setForm((current) => ({
        ...current,
        service,
        message:
          current.message ||
          `Hi Lense, I would like to discuss a project related to ${service}.`,
      }));
    }
  }, [searchParams]);

  // Update form fields
  const updateField = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: "",
    }));

    setFeedback({
      type: "",
      message: "",
    });
  };

  // Validate form
  const validate = () => {
    const next = {};

    if (form.name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }

    if (!form.service) {
      next.service = "Please select a service.";
    }

    if (form.message.trim().length < 10) {
      next.message = "Please describe your project in at least 10 characters.";
    }

    return next;
  };

  // Submit contact form
  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setFeedback({
        type: "error",
        message: "Please correct the errors in the form.",
      });
      return;
    }

    if (!API_URL) {
      setFeedback({
        type: "error",
        message: "Backend API URL is not configured.",
      });
      return;
    }

    try {
      setSubmitting(true);

      setFeedback({
        type: "",
        message: "",
      });

      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          service: form.service,
          budget: form.budget,
          message: form.message.trim(),
        }),
      });

      // Safely handle the response
      const contentType = response.headers.get("content-type");

      if (!contentType || !contentType.includes("application/json")) {
        throw new Error(
          "The server returned an invalid response. Please check your backend deployment and API URL.",
        );
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit your message.");
      }

      setFeedback({
        type: "success",
        message:
          data.message ||
          "Thank you! Your project inquiry has been submitted successfully.",
      });

      setForm(emptyForm);
      setErrors({});
    } catch (error) {
      console.error("Contact form error:", error);

      setFeedback({
        type: "error",
        message:
          error.message || "Unable to send your message. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-gray-800 dark:text-white outline-none focus:border-red-500 transition";

  return (
    <section id="contact" className="py-20 px-5 relative overflow-hidden">
      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-red-600 font-semibold tracking-widest uppercase text-sm">
            Contact Me
          </span>

          <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white mt-3">
            Let's Work Together
          </h2>

          <p className="max-w-2xl mx-auto mt-5 text-gray-600 dark:text-gray-300 leading-relaxed">
            Have a project in mind or looking for a developer to bring your
            ideas to life? I'm open to freelance opportunities, internships,
            collaborations, and exciting projects. Let's create something
            meaningful together.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1 bg-zinc-900 dark:bg-zinc-800 rounded-3xl p-8 text-white shadow-xl border border-zinc-700">
            <h3 className="text-2xl font-bold mb-4">Get in Touch</h3>

            <p className="text-zinc-300 mb-10 leading-relaxed">
              I'd love to hear about your ideas, projects, or opportunities.
              Feel free to reach out.
            </p>

            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <FaEnvelope className="text-xl mt-1 text-zinc-300" />

                <div>
                  <h4 className="font-semibold">Email</h4>

                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-zinc-300 text-sm break-all hover:text-white transition"
                  >
                    {EMAIL}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FaMapMarkerAlt className="text-xl mt-1 text-zinc-300" />

                <div>
                  <h4 className="font-semibold">Location</h4>
                  <p className="text-zinc-300 text-sm">Ethiopia</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FaBriefcase className="text-xl mt-1 text-zinc-300" />

                <div>
                  <h4 className="font-semibold">Opportunities</h4>
                  <p className="text-zinc-300 text-sm">
                    Freelance, Internship & Collaboration
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h4 className="font-semibold mb-4">Connect with me</h4>

              <div className="flex gap-4">
                <a
                  href="https://github.com/lenso85"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-white hover:text-zinc-900 flex items-center justify-center transition"
                >
                  <FaGithub size={20} />
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-white hover:text-zinc-900 flex items-center justify-center transition"
                >
                  <FaLinkedin size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Project Inquiry Form */}
          <div className="lg:col-span-2">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white dark:bg-zinc-900 p-7 sm:p-10 rounded-3xl border border-gray-200 dark:border-zinc-700 shadow-lg space-y-5"
            >
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Tell Me About Your Project
                </h3>

                <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
                  Fill out the form below and I'll get back to you.
                </p>
              </div>

              {/* Success and Error Messages */}
              {feedback.message && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl p-4 text-sm ${
                    feedback.type === "success"
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {feedback.message}
                </p>
              )}

              {/* Name and Email */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                    Full Name *
                  </label>

                  <input
                    name="name"
                    value={form.name}
                    onChange={updateField}
                    placeholder="Enter your name"
                    className={inputClass}
                  />

                  {errors.name && (
                    <p className="text-red-600 text-sm mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                    Email Address *
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={updateField}
                    placeholder="example@email.com"
                    className={inputClass}
                  />

                  {errors.email && (
                    <p className="text-red-600 text-sm mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Company */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                  Company / Organization (Optional)
                </label>

                <input
                  name="company"
                  value={form.company}
                  onChange={updateField}
                  placeholder="Your company name"
                  className={inputClass}
                />
              </div>

              {/* Service and Budget */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                    Service Needed *
                  </label>

                  <select
                    name="service"
                    value={form.service}
                    onChange={updateField}
                    className={inputClass}
                  >
                    <option value="">Select a service</option>

                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>

                  {errors.service && (
                    <p className="text-red-600 text-sm mt-1">
                      {errors.service}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                    Project Budget (Optional)
                  </label>

                  <select
                    name="budget"
                    value={form.budget}
                    onChange={updateField}
                    className={inputClass}
                  >
                    <option value="">Select your budget</option>

                    {budgets.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Project Description */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                  Project Details *
                </label>

                <textarea
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={updateField}
                  placeholder="Tell me about your project, goals, and requirements..."
                  className={`${inputClass} resize-none`}
                />

                {errors.message && (
                  <p className="text-red-600 text-sm mt-1">{errors.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 disabled:bg-red-400 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition duration-300"
              >
                <FaPaperPlane />

                {submitting ? "Sending..." : "Send Project Inquiry"}
              </button>

              <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                Your project inquiry will be securely submitted to my portfolio
                database.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
