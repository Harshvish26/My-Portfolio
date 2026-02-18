
'use client';

import { useState, useEffect } from 'react';

export default function Skills() {
  const [animatedSkills, setAnimatedSkills] = useState<string[]>([]);
  const [hoveredSkill, setHoveredSkill] = useState<string>('');

  const technicalSkills = [
    { name: 'Java', level: 90, icon: 'ri-code-s-slash-fill', color: 'bg-red-500', description: 'Object-oriented programming, Spring Boot, Data Structures' },
    { name: 'JavaScript', level: 85, icon: 'ri-javascript-fill', color: 'bg-yellow-500', description: 'ES6+, Async/Await, DOM manipulation' },
    { name: 'React.js', level: 85, icon: 'ri-reactjs-fill', color: 'bg-cyan-500', description: 'Hooks, Context API, Component lifecycle' },
    { name: 'Node.js', level: 80, icon: 'ri-nodejs-fill', color: 'bg-green-500', description: 'Server-side JavaScript, NPM, Express.js' },
    { name: 'Express.js', level: 80, icon: 'ri-server-fill', color: 'bg-gray-600', description: 'RESTful APIs, Middleware, Routing' },
    { name: 'MySQL', level: 75, icon: 'ri-database-fill', color: 'bg-blue-600', description: 'Database design, Complex queries, Optimization' },
    { name: 'MongoDB', level: 75, icon: 'ri-database-fill', color: 'bg-green-600', description: 'NoSQL, Aggregation, Indexing' },
    { name: 'HTML/CSS', level: 90, icon: 'ri-html5-fill', color: 'bg-orange-500', description: 'Responsive design, Flexbox, Grid, Animations' }
  ];

  const softSkills = [
    { name: 'Problem Solving', level: 90, icon: 'ri-lightbulb-line', color: 'bg-yellow-600', description: 'Analytical thinking, debugging, optimization' },
    { name: 'Teamwork', level: 85, icon: 'ri-team-line', color: 'bg-blue-500', description: 'Collaboration, agile methodology, communication' },
    { name: 'Communication', level: 80, icon: 'ri-chat-3-line', color: 'bg-green-500', description: 'Technical writing, presentation, documentation' },
    { name: 'Design Thinking', level: 75, icon: 'ri-palette-line', color: 'bg-purple-500', description: 'User experience, prototyping, creativity' }
  ];

  const achievements = [
    { icon: 'ri-trophy-line', title: 'Projects Completed', count: '5+', color: 'text-yellow-600' },
    { icon: 'ri-code-line', title: 'Lines of Code', count: '10K+', color: 'text-blue-600' },
    { icon: 'ri-git-branch-line', title: 'GitHub Commits', count: '200+', color: 'text-green-600' },
    { icon: 'ri-lightbulb-line', title: 'Problems Solved', count: '100+', color: 'text-purple-600' }
  ];

  useEffect(() => {
    // Trigger animation for all skills after component mounts
    const timer = setTimeout(() => {
      const allSkillNames = [...technicalSkills, ...softSkills].map(skill => skill.name);
      setAnimatedSkills(allSkillNames);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const SkillCard = ({ skill, index }: { skill: any, index: number }) => (
    <div 
      className="skill-bar relative group" 
      data-skill={skill.name}
      onMouseEnter={() => setHoveredSkill(skill.name)}
      onMouseLeave={() => setHoveredSkill('')}
    >
      <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`w-12 h-12 flex items-center justify-center rounded-xl ${skill.color} text-white shadow-lg`}>
              <i className={`${skill.icon} text-xl`}></i>
            </div>
            <div>
              <span className="text-lg font-bold text-gray-800">{skill.name} ({skill.level}%)</span>
            </div>
          </div>
          <div className="text-right">
            <div className={`text-2xl font-bold ${skill.color.replace('bg-', 'text-')}`}>
              {animatedSkills.includes(skill.name) ? skill.level : 0}%
            </div>
          </div>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-3 mb-4 overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all duration-2000 ease-out ${skill.color}`}
            style={{ 
              width: animatedSkills.includes(skill.name) ? `${skill.level}%` : '0%',
              transitionDelay: `${index * 200}ms`
            }}
          ></div>
        </div>
        
        <p className="text-sm text-gray-600 leading-relaxed">
          {skill.description}
        </p>
        
        {hoveredSkill === skill.name && (
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl border-2 border-blue-200 transition-all duration-300"></div>
        )}
      </div>
    </div>
  );

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Skills & <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Expertise</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Technical skills and tools I use to build modern, scalable applications
          </p>
        </div>

        {/* Achievements Section */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {achievements.map((achievement, index) => (
            <div key={index} className="text-center bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className={`w-16 h-16 flex items-center justify-center bg-gray-100 rounded-full mx-auto mb-4 ${achievement.color}`}>
                <i className={`${achievement.icon} text-2xl`}></i>
              </div>
              <div className="text-2xl font-bold text-gray-800 mb-2">{achievement.count}</div>
              <div className="text-sm text-gray-600">{achievement.title}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
              <i className="ri-code-box-line text-blue-600 mr-3"></i>
              Technical Skills
            </h3>
            <div className="grid gap-6">
              {technicalSkills.map((skill, index) => (
                <SkillCard key={skill.name} skill={skill} index={index} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
              <i className="ri-user-heart-line text-purple-600 mr-3"></i>
              Soft Skills
            </h3>
            <div className="grid gap-6">
              {softSkills.map((skill, index) => (
                <SkillCard key={skill.name} skill={skill} index={index} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center justify-center">
            <i className="ri-tools-line text-green-600 mr-3"></i>
            Tools & Technologies
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'RESTful APIs', 'PostgreSQL', 'GitHub', 'Jira', 'Postman', 'Docker', 
              'Maven', 'Gradle', 'Microservices', 'CI/CD', 'JWT', 'JUnit'
            ].map((tech) => (
              <span 
                key={tech}
                className="px-6 py-3 bg-white text-gray-700 rounded-full text-sm font-medium hover:bg-blue-50 hover:text-blue-700 transition-all duration-200 shadow-md hover:shadow-lg cursor-pointer"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
