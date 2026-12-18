import React from "react";
import {
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";
import { NavLink, Link } from "react-router-dom";

const pageLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

const socialLinks = [
  {
    name: "Facebook",
    url: "#",
    icon: FaFacebook,
  },
  {
    name: "Instagram",
    url: "#",
    icon: FaInstagram,
  },
  {
    name: "LinkedIn",
    url: "#",
    icon: FaLinkedin,
  },
  {
    name: "GitHub",
    url: "https://github.com/lenso85",
    icon: FaGithub,
  },
];

const Footer = () => {
  return (
    <footer className="bg-zinc-100 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 mt-16">

      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand and Description */}
          <div>
            <NavLink
              to="/"
              end
              className="text-3xl font-bold text-zinc-900 dark:text-white"
            >
              Le<span className="text-red-600 uppercase">N</span>se
            </NavLink>

            <p className="text-zinc-600 dark:text-zinc-400 mt-6 leading-relaxed">
              I'm a Software Engineering student and aspiring Full Stack
              Developer passionate about building modern, responsive,
              and user-friendly digital solutions using React, JavaScript,
              Node.js, Python, and AI technologies.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 mt-6 text-red-600 font-semibold hover:text-red-700 transition"
            >
              Let's work together
              <span>→</span>
            </Link>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-zinc-900 dark:text-white text-xl font-bold mb-6">
              Quick Links
            </h5>

            <ul className="space-y-4">
              {pageLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    className="text-zinc-600 dark:text-zinc-400 font-medium hover:text-red-600 transition"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h5 className="text-zinc-900 dark:text-white text-xl font-bold mb-6">
              Contact Information
            </h5>

            <ul className="space-y-5">

              <li className="flex items-start gap-3">
                <FaEnvelope className="text-red-600 mt-1" />

                <a
                  href="mailto:lensegudisa094@gmail.com"
                  className="text-zinc-600 dark:text-zinc-400 hover:text-red-600 transition break-all"
                >
                  lensegudisa094@gmail.com
                </a>
              </li>

              <li>
                <p className="text-zinc-600 dark:text-zinc-400">
                  Jimma, Oromia, Ethiopia
                </p>
              </li>

              <li>
                <a
                  href="tel:+251922978586"
                  className="text-zinc-600 dark:text-zinc-400 hover:text-red-600 transition"
                >
                  +251 922 978 586
                </a>
              </li>

            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h5 className="text-zinc-900 dark:text-white text-xl font-bold mb-6">
              Connect With Me
            </h5>

            <p className="text-zinc-600 dark:text-zinc-400 mb-6">
              Follow my journey, explore my projects, and connect with me
              professionally.
            </p>

            <div className="flex flex-wrap gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    className="w-11 h-11 rounded-full flex items-center justify-center bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-red-600 hover:text-white transition duration-300 shadow-sm"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-zinc-200 dark:border-zinc-800 mt-14 pt-7 flex flex-col sm:flex-row items-center justify-between gap-5">

          <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center">
            © {new Date().getFullYear()} Lense Gudisa. All rights reserved.
          </p>

          <a
            href="#"
            aria-label="Back to top"
            className="flex items-center gap-2 text-sm font-semibold text-zinc-600 dark:text-zinc-300 hover:text-red-600 transition"
          >
            Back to top
            <FaArrowUp />
          </a>

        </div>

      </div>
    </footer>
  );
};

export default Footer;