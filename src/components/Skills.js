import React from 'react';

const skills = [
  "JavaScript (ES6+)", "React.js", "HTML5", "CSS3", "Tailwind CSS",
  "Node.js", "Express.js", "MongoDB", "Mongoose", "REST APIs",
  "Git/GitHub", "npm"
];

const Skills = () => (
  <section id="skills" className="py-20 px-8 bg-gradient-to-b from-blue-100 to-white">
    <h2 className="text-3xl font-bold text-center mb-12">Skills</h2>
    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
      {skills.map((skill, index) => (
        <div key={index} className="p-4 bg-gray-40 rounded shadow text-center font-medium">{skill}</div>
      ))}
    </div>
  </section>
);

export default Skills;
