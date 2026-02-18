
'use client';

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://readdy.ai/api/search-image?query=Modern%20development%20workspace%20with%20multiple%20monitors%20showing%20code%2C%20Java%20IDE%2C%20React%20components%2C%20database%20schemas%2C%20MERN%20stack%20development%20environment%2C%20clean%20desk%20setup%2C%20programming%20workspace%2C%20tech%20gadgets%2C%20professional%20coding%20setup%2C%20contemporary%20office&width=600&height=400&seq=about-workspace&orientation=landscape"
              alt="Development workspace"
              className="w-full h-80 object-cover rounded-lg shadow-lg object-top"
            />
          </div>
          
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-800">Full-Stack Developer & Problem Solver</h3>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              I'm a Full-Stack Developer skilled in the MERN stack, Java, and MySQL. I've interned at 
              Prodigy InfoTech and CollegeTips, building scalable projects with real-world applications. 
              I'm passionate about clean code, secure APIs, and modern UI/UX.
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              My expertise spans both frontend and backend development, with a strong foundation in 
              data structures and algorithms. I enjoy creating efficient solutions that solve real problems 
              and deliver exceptional user experiences.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="text-center p-4 bg-white rounded-lg shadow-md">
                <div className="text-3xl font-bold text-blue-600 mb-2">15+</div>
                <div className="text-gray-600">Projects Completed</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-md">
                <div className="text-3xl font-bold text-blue-600 mb-2">2+</div>
                <div className="text-gray-600">Internships</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
