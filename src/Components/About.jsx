import React from "react";

function About() {
  return (
    <section
      id="about"
      className="bg-gradient-to-br from-slate-900 via-gray-800 to-teal-700 py-20 px-6 md:px-20 text-white"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        
        {/* Left Column - Bio */}
        <div>
          <h2 className="text-4xl font-bold mb-6">
            About Me
          </h2>
          <p className="text-lg leading-relaxed mb-6 text-gray-200">
            I am <span className="font-semibold text-white">Amina Abdi Nuriye</span>, 
            a multidisciplinary professional with expertise in 
            <span className="text-teal-300"> supply chain management, finance, and full-stack software development</span>.  
            My career journey integrates business operations with technology, enabling me to deliver 
            <span className="font-medium text-white"> efficient, innovative, and results-driven solutions</span>.  
            With strong analytical and creative skills, I am committed to building systems that empower businesses 
            and create seamless user experiences.
          </p>
        </div>

        {/* Right Column - Education */}
        <div>
          <h3 className="text-2xl font-semibold mb-8 border-b-2 border-teal-400 pb-2">
            Education & Training
          </h3>
          <div className="space-y-6 relative">
            <div className="absolute left-3 top-0 w-1 h-full bg-teal-400 rounded"></div>

            <div className="relative pl-10">
              <span className="absolute left-0 top-1.5 w-4 h-4 bg-teal-400 rounded-full"></span>
              <h4 className="font-semibold">Certificate in Artisan Salesmanship</h4>
              <p className="text-gray-300 text-sm">
                Ghanana Institute of Medical Science and Technology  
                <span className="block">Jan 2018 - Jul 2018</span>
              </p>
            </div>

            <div className="relative pl-10">
              <span className="absolute left-0 top-1.5 w-4 h-4 bg-teal-400 rounded-full"></span>
              <h4 className="font-semibold">Certificate in Supply Chain Management</h4>
              <p className="text-gray-300 text-sm">
                Ghanana Institute of Medical Science and Technology  
                <span className="block">Sep 2018 - Jul 2019</span>
              </p>
            </div>

            <div className="relative pl-10">
              <span className="absolute left-0 top-1.5 w-4 h-4 bg-teal-400 rounded-full"></span>
              <h4 className="font-semibold">Diploma in Supply Chain Management</h4>
              <p className="text-gray-300 text-sm">
                Ghanana Institute of Medical Science and Technology  
                <span className="block">Sep 2019 - Jul 2021</span>
              </p>
            </div>

            <div className="relative pl-10">
              <span className="absolute left-0 top-1.5 w-4 h-4 bg-teal-400 rounded-full"></span>
              <h4 className="font-semibold">Software Development (Full-Stack)</h4>
              <p className="text-gray-300 text-sm">
                Empower with IT  
                <span className="block">2025 - Present</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
