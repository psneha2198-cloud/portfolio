import React from 'react';

const projects = [
  {
    title: "Movie Search App",
    tech: "React, Axios, CSS",
    description: [
      "Engineered a dynamic, responsive movie browsing platform retrieving real-time film data",
      "Designed and deployed an intuitive live search feature for instant results",
      "Integrated external APIs for detailed movie data including ratings, posters, and descriptions",
      "Crafted a clean, mobile-responsive UI to enhance user experience and accessibility"
    ],
    github: "https://github.com/yourusername/movie-search-app",
    demo: "https://6923835cbc6649b849d9f7a9--findmovieonapp.netlify.app/"
  },
  {
    title: "Weather App",
    tech: "JavaScript, OpenWeather API",
    description: [
      "Created a fast, lightweight weather application displaying temperature, humidity, and real-time weather conditions",
      "Configured API interactions with robust error handling and input validation",
      "Applied DOM manipulation techniques for dynamic data display"
    ],
    github: "https://github.com/yourusername/weather-app",
    demo: "https://your-live-demo.com"
  },
  {
    title: "To-Do App",
    tech: "React, CSS",
    description: [
      "Constructed a user-friendly task management application demonstrating CRUD operations and React fundamentals",
      "Utilized React Hooks for efficient state management and user interactions",
      "Organized a modular and maintainable component structure for scalability",
      "Delivered a clean, minimalistic UI prioritizing accessibility and user experience"
    ],
    github: "https://github.com/yourusername/todo-app",
    demo: "https://your-live-demo.com"
  }
];

const Projects = () => (
  <section id="projects" className="py-20 px-8 bg-gradient-to-b from-white to-blue-100">
    <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {projects.map((project, idx) => (
        <div key={idx} className="bg-gray-40 p-6 rounded-lg shadow hover:shadow-lg transition duration-600">
          <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
          <p className="text-gray-500 mb-2 font-medium">Tech Stack: {project.tech}</p>
          <ul className="list-disc list-inside mb-4 text-gray-600">
            {project.description.map((point, i) => <li key={i}>{point}</li>)}
          </ul>
          <div className="space-x-4">
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View Code</a>
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Live Demo</a>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;
