import React from "react";

const skills = [
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "TypeScript",
  "JavaScript (ES6+)",
  "React Native",
  "MongoDB",
  "Redis",
  "BullMQ",
  "RAG & Vector Databases",
  "OpenAI API",
  "REST APIs",
  "Tailwind CSS",
  "Redux",
  "JWT Authentication",
  "MySQL",
  "Git & GitHub",
  "Postman",
  "Android Studio / Xcode",
  "Figma",
  "Canva & Photoshop",
];

const SkillsExperience = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12 bg-black text-white px-4">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">TechStack &amp; Skills</h2>
      <p className="text-gray-400 text-sm md:text-base mb-10 text-center max-w-xl">
        Technologies and frameworks I utilize to engineer scalable, high-performance web applications and AI-driven systems.
      </p>

      <div className="bg-[#0E1320] border border-gray-800 rounded-2xl px-6 md:px-10 py-8 max-w-4xl flex flex-wrap justify-center gap-3.5 shadow-inner">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="bg-[#161b2c] border border-gray-700/60 text-gray-200 text-xs sm:text-sm px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:scale-105 hover:border-blue-500 hover:text-blue-400 hover:shadow-[0_0_12px_rgba(59,130,246,0.25)]"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SkillsExperience;
