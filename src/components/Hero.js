import React from 'react';

const Hero = () => (
  <section id="hero" className="h-screen flex flex-col justify-center items-center bg-gradient-to-b from-blue-100 to-white text-center">
    <h1 className="text-5xl font-bold mb-4">Hi, I'm Sneha Patel</h1>
    <p className="text-xl mb-6">Junior Software Developer | React & Node.js Enthusiast</p>
    <div className="space-x-4">
      <a href="mailto:p.sneha2198@gmail.com" className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Email Me</a>
      <a href="https://www.linkedin.com/in/sneha-patel-ab4573295" target="_blank" rel="noopener noreferrer" className="px-6 py-2 bg-gray-200 rounded hover:bg-gray-300">LinkedIn</a>
      <a href="https://github.com/psneha2198-cloud" target="_blank" rel="noopener noreferrer" className="px-6 py-2 bg-gray-200 rounded hover:bg-gray-300">GitHub</a>
    </div>
  </section>
);

export default Hero;
