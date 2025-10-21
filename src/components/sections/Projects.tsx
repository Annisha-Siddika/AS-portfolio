'use client';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { Project } from '../../types';

const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with React, Node.js, and MongoDB. Features user authentication, payment processing, and admin dashboard.",
    technologies: ["React", "Node.js", "MongoDB", "Express", "Redux"],
    image: "/project1.jpg",
    githubUrl: "https://github.com/yourusername/ecommerce",
    liveUrl: "https://yourapp.com",
    category: "Full Stack"
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Real-time task management application with drag-and-drop functionality and team collaboration features.",
    technologies: ["Next.js", "TypeScript", "Socket.io", "PostgreSQL"],
    image: "/project2.jpg",
    githubUrl: "https://github.com/yourusername/taskapp",
    liveUrl: "https://taskapp.com",
    category: "Full Stack"
  },
  {
    id: 3,
    title: "Social Media Dashboard",
    description: "Analytics dashboard for social media management with data visualization and reporting features.",
    technologies: ["React", "Chart.js", "Node.js", "MySQL"],
    image: "/project3.jpg",
    githubUrl: "https://github.com/yourusername/dashboard",
    liveUrl: "https://dashboard.com",
    category: "Frontend"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-gray-400 text-xl">
            Some of my recent work that I&apos;m proud of
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-slate-800 rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-accent/20 transition-all duration-300"
            >
              <div className="h-48 bg-gradient-to-r from-primary to-accent relative">
                {/* Project image would go here */}
                <div className="absolute inset-0 flex items-center justify-center text-white">
                  Project Image
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-slate-700 px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex space-x-4">
                  <a
                    href={project.githubUrl}
                    className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
                  >
                    <FaGithub />
                    <span>Code</span>
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
                    >
                      <FaExternalLinkAlt />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}