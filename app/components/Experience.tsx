
'use client';

export default function Experience() {
  const experiences = [
    {
      title: 'Cloud & AI Intern',
      company: 'SkillsBuild - IBM By Edunet Foundation',
      period: 'September 2024 - Present',
      description: 'Working on cloud computing and artificial intelligence projects, learning IBM Cloud services, Watson AI, and developing cloud-native applications with modern AI integration.',
      responsibilities: [
        'Developing cloud-native applications using IBM Cloud services',
        'Implementing AI solutions with Watson APIs and machine learning models',
        'Building scalable microservices architecture on cloud platforms',
        'Collaborating on enterprise-level AI and cloud projects'
      ],
      technologies: ['IBM Cloud', 'Watson AI', 'Python', 'Docker', 'Kubernetes'],
      type: 'internship'
    },
    {
      title: 'Generative AI Intern',
      company: 'AI Wallah',
      period: 'August 2024 - Present',
      description: 'Specialized in generative artificial intelligence, working with large language models, AI content generation, and developing innovative AI-powered applications.',
      responsibilities: [
        'Developing generative AI applications using OpenAI and other LLMs',
        'Creating AI-powered content generation tools and chatbots',
        'Implementing prompt engineering and fine-tuning techniques',
        'Building user interfaces for AI applications with React and Node.js'
      ],
      technologies: ['OpenAI API', 'Python', 'React', 'Node.js', 'TensorFlow'],
      type: 'internship'
    },
    {
      title: 'Software Development Intern',
      company: 'Prodigy InfoTech',
      period: 'June 2024 - August 2024',
      description: 'Developed web applications using MERN stack, collaborated with senior developers on client projects, and implemented RESTful APIs for data management.',
      responsibilities: [
        'Built responsive web applications using React.js and Node.js',
        'Collaborated with cross-functional teams on project deliverables',
        'Implemented secure authentication and authorization systems',
        'Optimized application performance and user experience'
      ],
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'JavaScript'],
      type: 'internship'
    },
    {
      title: 'Full Stack Developer Intern',
      company: 'CollegeTips',
      period: 'March 2024 - May 2024',
      description: 'Contributed to the development of educational platform features, worked on both frontend and backend components, and assisted in database design and optimization.',
      responsibilities: [
        'Developed user-friendly interfaces with modern UI frameworks',
        'Created and maintained database schemas and queries',
        'Integrated third-party APIs and services',
        'Participated in code reviews and testing processes'
      ],
      technologies: ['React', 'Node.js', 'MySQL', 'RESTful APIs', 'Git'],
      type: 'internship'
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Professional <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            My professional journey and internship experiences in software development and AI
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="relative">
              <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{exp.title}</h3>
                    <div className="flex items-center text-blue-600 mb-2">
                      <div className="w-6 h-6 flex items-center justify-center mr-2">
                        <i className="ri-building-line"></i>
                      </div>
                      <span className="text-lg font-medium">{exp.company}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <div className="w-6 h-6 flex items-center justify-center mr-2">
                        <i className="ri-calendar-line"></i>
                      </div>
                      <span>{exp.period}</span>
                    </div>
                  </div>
                  <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-500 rounded-full shadow-lg">
                    <i className="ri-briefcase-line text-white text-xl"></i>
                  </div>
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed">{exp.description}</p>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                    <i className="ri-task-line text-blue-600 mr-2"></i>
                    Key Responsibilities:
                  </h4>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((responsibility, idx) => (
                      <li key={idx} className="flex items-start">
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-700">{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                    <i className="ri-code-box-line text-purple-600 mr-2"></i>
                    Technologies Used:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span 
                        key={tech}
                        className="px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 rounded-full text-sm font-medium hover:from-blue-200 hover:to-purple-200 transition-all duration-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              {index < experiences.length - 1 && (
                <div className="flex justify-center py-4">
                  <div className="w-px h-8 bg-gradient-to-b from-blue-300 to-purple-300"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-8">Professional Growth</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-green-400 to-blue-500 rounded-full mx-auto mb-4">
                <i className="ri-trophy-line text-white text-xl"></i>
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Real-World Projects</h4>
              <p className="text-gray-600 text-sm">Worked on live projects with actual business requirements and user impact</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-4">
                <i className="ri-team-line text-white text-xl"></i>
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Team Collaboration</h4>
              <p className="text-gray-600 text-sm">Gained experience working in agile development environments</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-purple-400 to-pink-500 rounded-full mx-auto mb-4">
                <i className="ri-rocket-line text-white text-xl"></i>
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Technical Skills</h4>
              <p className="text-gray-600 text-sm">Enhanced proficiency in modern web development technologies</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
