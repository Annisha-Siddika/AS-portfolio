'use client';
import { motion } from 'framer-motion';
import { 
  FaReact, 
  FaNodeJs, 
  FaJs, 
  FaDatabase 
} from 'react-icons/fa';
import { 
  SiNextdotjs, 
  SiTypescript, 
  SiRedux, 
  SiExpress,
  SiMongodb,
  SiTailwindcss
} from 'react-icons/si';

const skills = [
  { name: 'React', icon: FaReact, level: 90, category: 'frontend' },
  { name: 'Next.js', icon: SiNextdotjs, level: 85, category: 'frontend' },
  { name: 'JavaScript', icon: FaJs, level: 95, category: 'frontend' },
  { name: 'TypeScript', icon: SiTypescript, level: 80, category: 'frontend' },
  { name: 'Redux', icon: SiRedux, level: 85, category: 'frontend' },
  { name: 'Tailwind', icon: SiTailwindcss, level: 90, category: 'frontend' },
  { name: 'Node.js', icon: FaNodeJs, level: 88, category: 'backend' },
  { name: 'Express.js', icon: SiExpress, level: 85, category: 'backend' },
  { name: 'MongoDB', icon: SiMongodb, level: 75, category: 'backend' },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 text-gradient">Skills & Technologies</h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            Technologies I work with to bring ideas to life. Continuously learning and adapting to new tools and frameworks.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -5, scale: 1.05 }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 300
              }}
              className="card p-6 text-center group"
            >
              <div className="relative mb-4">
                <skill.icon className="text-4xl text-accent mx-auto group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-accent/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-300 -z-10"></div>
              </div>
              
              <h3 className="text-lg font-semibold mb-3 group-hover:text-accent transition-colors duration-300">
                {skill.name}
              </h3>
              
              <div className="skill-bar">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ 
                    duration: 1.5, 
                    delay: index * 0.1,
                    ease: "easeOut"
                  }}
                  className="skill-progress"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
              
              <span className="text-sm text-gray-400 mt-2 block group-hover:text-white transition-colors duration-300">
                {skill.level}%
              </span>
            </motion.div>
          ))}
        </div>

        {/* Additional skills summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="bg-glass rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">My Development Stack</h3>
            <p className="text-gray-300 mb-6">
              I specialize in the MERN stack (MongoDB, Express.js, React, Node.js) and modern web technologies, 
              with experience in both frontend and backend development, database design, and cloud deployment.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {['Responsive Design', 'REST APIs', 'Authentication', 'State Management', 'Performance Optimization', 'CI/CD'].map((item) => (
                <span key={item} className="bg-slate-700/50 px-4 py-2 rounded-full text-sm border border-slate-600">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}