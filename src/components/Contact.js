import React from 'react';

const Contact = () => (
  <section id="contact" className="h-screen flex flex-col justify-center items-center bg-gradient-to-b from-white to-blue-100 text-center">
    <h2 className="text-3xl font-bold text-center mb-12">Contact</h2>
    <div className="max-w-2xl mx-auto text-center space-y-4">
      <p>Email: <a href="mailto:p.sneha2198@gmail.com" className="text-blue-500 hover:underline">p.sneha2198@gmail.com</a></p>
      <p>LinkedIn: <a href="https://www.linkedin.com/in/sneha-patel-ab4573295" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">View Profile</a></p>
      <p>GitHub: <a href="https://github.com/psneha2198-cloud" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">View Projects</a></p>
    </div>
  </section>
);

export default Contact;
