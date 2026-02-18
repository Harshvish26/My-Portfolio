
'use client';

export default function Projects() {
  const projects = [
    {
      title: 'Resume Analyzer',
      description: 'AI-based tool to evaluate resumes using OpenAI API. Built with React frontend and Node.js backend, featuring resume parsing, skill extraction, and detailed feedback generation.',
      image: 'https://readdy.ai/api/search-image?query=Resume%20analysis%20application%20interface%20with%20AI%20evaluation%2C%20document%20scanning%2C%20skills%20assessment%2C%20modern%20web%20application%2C%20professional%20dashboard%2C%20clean%20interface%20design%2C%20resume%20review%20system&width=600&height=400&seq=resume-analyzer&orientation=landscape',
      technologies: ['React', 'Node.js', 'OpenAI API', 'Express.js'],
      githubLink: '#',
      demoLink: '#'
    },
    {
      title: 'College Mart',
      description: 'MERN-based campus marketplace platform with user authentication, product listings, search functionality, and user profiles. Students can buy and sell items within their college community.',
      image: 'https://readdy.ai/api/search-image?query=College%20marketplace%20platform%20interface%2C%20student%20trading%20app%2C%20campus%20e-commerce%2C%20product%20listings%2C%20user%20profiles%2C%20modern%20web%20application%2C%20university%20marketplace%2C%20clean%20design&width=600&height=400&seq=college-mart&orientation=landscape',
      technologies: ['MongoDB', 'Express.js', 'React', 'Node.js'],
      githubLink: '#',
      demoLink: '#'
    },
    {
      title: 'AI ChatBot',
      description: 'Intelligent conversational chatbot built with React and Node.js, featuring natural language processing, contextual responses, and real-time messaging. Integrated with OpenAI API for advanced AI capabilities.',
      image: 'https://readdy.ai/api/search-image?query=Modern%20AI%20chatbot%20interface%2C%20conversational%20AI%20application%2C%20chat%20interface%20with%20bubbles%2C%20messaging%20system%2C%20artificial%20intelligence%2C%20clean%20modern%20design%2C%20real-time%20communication%2C%20professional%20chat%20app&width=600&height=400&seq=ai-chatbot&orientation=landscape',
      technologies: ['React', 'Node.js', 'OpenAI API', 'WebSocket'],
      githubLink: '#',
      demoLink: '#'
    },
    {
      title: 'Weather App',
      description: 'Real-time weather forecast application using OpenWeather API. Features current weather, 5-day forecast, location-based weather, and responsive design with beautiful UI.',
      image: 'https://readdy.ai/api/search-image?query=Weather%20application%20interface%20showing%20forecast%2C%20temperature%20displays%2C%20weather%20icons%2C%20modern%20weather%20app%2C%20meteorological%20data%2C%20clean%20web%20interface%2C%20real-time%20weather%20display&width=600&height=400&seq=weather-app&orientation=landscape',
      technologies: ['JavaScript', 'OpenWeather API', 'HTML5', 'CSS3'],
      githubLink: '#',
      demoLink: '#'
    },
    {
      title: 'Image Uploader',
      description: 'Secure image upload and preview application using Express.js and Multer. Features drag-and-drop upload, image preview, file validation, and secure storage with proper error handling.',
      image: 'https://readdy.ai/api/search-image?query=Image%20upload%20interface%2C%20file%20upload%20application%2C%20drag%20and%20drop%20functionality%2C%20image%20preview%2C%20modern%20web%20app%2C%20file%20management%20system%2C%20clean%20professional%20design&width=600&height=400&seq=image-uploader&orientation=landscape',
      technologies: ['Express.js', 'Multer', 'Node.js', 'JavaScript'],
      githubLink: '#',
      demoLink: '#'
    },
    {
      title: 'URL Shortener',
      description: 'Simple and efficient URL shortening service built with Node.js and MongoDB. Features custom short URLs, click tracking, URL validation, and analytics dashboard.',
      image: 'https://readdy.ai/api/search-image?query=URL%20shortener%20application%20interface%2C%20link%20management%20system%2C%20analytics%20dashboard%2C%20modern%20web%20application%2C%20URL%20conversion%20tool%2C%20clean%20minimal%20design%2C%20short%20link%20generator&width=600&height=400&seq=url-shortener&orientation=landscape',
      technologies: ['Node.js', 'MongoDB', 'Express.js', 'JavaScript'],
      githubLink: '#',
      demoLink: '#'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Featured <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Here are some of my recent projects that demonstrate my technical skills and problem-solving abilities
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group transform hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300 object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <i className="ri-eye-line text-gray-700"></i>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span 
                      key={tech}
                      className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex space-x-4">
                  <a 
                    href={project.githubLink}
                    className="flex items-center text-gray-600 hover:text-gray-800 transition-colors duration-200 cursor-pointer group"
                  >
                    <div className="w-5 h-5 flex items-center justify-center mr-2 group-hover:scale-110 transition-transform duration-200">
                      <i className="ri-github-fill"></i>
                    </div>
                    GitHub
                  </a>
                  <a 
                    href={project.demoLink}
                    className="flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-200 cursor-pointer group"
                  >
                    <div className="w-5 h-5 flex items-center justify-center mr-2 group-hover:scale-110 transition-transform duration-200">
                      <i className="ri-external-link-line"></i>
                    </div>
                    Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
