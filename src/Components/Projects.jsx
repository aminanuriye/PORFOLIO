import React from "react";
import { FaGithub } from "react-icons/fa";

function Projects() {
  const projects = [
    {
      title: "Electronic Shop",
      desc: "A modern e-commerce platform for managing and selling electronic products.",
      link: "https://github.com/aminanuriye/Nurie-s-Empire", 
    },
    {
      title: "Rental Office System",
      desc: "A web application for managing rental offices, tenants, and payments.",
      link: "https://github.com/aminanuriye/rental-office",
    },
    {
      title: "Restaurant Website",
      desc: "An interactive restaurant website showcasing menu, reservations, and orders.",
      link: "https://github.com/aminanuriye/myFirstWebsite", 
    },
  ];

  return (
    <section
      id="projects"
      className="bg-gradient-to-br from-gray-900 via-teal-900 to-indigo-900 py-20 px-6 md:px-20 text-white"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-12 text-center">Projects</h2>

        {/* Project Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-800/70 rounded-xl p-6 shadow-md border border-gray-700 hover:shadow-lg transition flex flex-col justify-between"
            >
              <div>
                <h3 className="text-2xl font-semibold mb-3 text-teal-300">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  {project.desc}
                </p>
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2 bg-teal-700 hover:bg-teal-600 text-white font-medium rounded-lg transition mt-4"
              >
                <FaGithub />
                <span>View on GitHub</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
