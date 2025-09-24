import React from "react";

function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "QuickBooks Desktop",
    "Content Creation",
    "Henna Design",
  ];

  const hobbies = [
    { title: "Typing", desc: "Improving speed and accuracy in digital communication." },
    { title: "Drawing Henna", desc: "Creative and cultural designs for clients." },
    { title: "Reading", desc: "Exploring books and articles to expand knowledge." },
    { title: "Exploring Ideas", desc: "Researching and experimenting with new technologies." },
  ];

  return (
    <section
      id="skills-hobbies"
      className="bg-gradient-to-br from-teal-900 via-gray-900 to-indigo-900 py-20 px-6 md:px-20 text-white"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-12 text-center">
          Skills & Hobbies
        </h2>

        {/* Skills */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-6 text-teal-300">
            Professional Skills
          </h3>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="px-5 py-2 bg-teal-700 hover:bg-teal-600 text-sm font-medium rounded-full shadow-md transition"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Hobbies */}
        <div>
          <h3 className="text-2xl font-semibold mb-6 text-indigo-300">
            Personal Hobbies
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {hobbies.map((hobby, index) => (
              <div
                key={index}
                className="bg-gray-800/70 rounded-xl p-6 shadow-md border border-gray-700 hover:shadow-lg transition"
              >
                <h4 className="text-lg font-semibold mb-2 text-white">
                  {hobby.title}
                </h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {hobby.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
