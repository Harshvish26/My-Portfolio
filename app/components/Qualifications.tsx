
'use client';

export default function Qualifications() {
  const qualifications = [
    {
      title: 'B.Tech Computer Science Engineering',
      institution: 'RGPV, VNS College, Bhopal',
      period: '2022 - 2026',
      grade: 'CGPA: 7.82',
      description: 'Specializing in software development, data structures, algorithms, and modern programming practices.',
      type: 'education'
    },
    {
      title: '12th Grade - Science Stream',
      institution: 'MP Board',
      period: '2022',
      grade: '87%',
      description: 'Mathematics, Physics, Chemistry with strong foundation in analytical thinking.',
      type: 'education'
    },
    {
      title: '10th Grade',
      institution: 'MP Board',
      period: '2020',
      grade: '86%',
      description: 'Strong academic foundation with excellent performance in core subjects.',
      type: 'education'
    }
  ];

  return (
    <section id="qualifications" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">Qualifications</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            My educational journey and academic achievements
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-200"></div>
            
            <div className="space-y-12">
              {qualifications.map((item, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-blue-600">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center">
                          <div className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 mr-3">
                            <i className="ri-graduation-cap-fill text-blue-600"></i>
                          </div>
                          <span className="text-sm text-blue-600 font-medium">{item.period}</span>
                        </div>
                        <span className="text-sm text-green-600 font-bold">{item.grade}</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                      <p className="text-gray-600 font-medium mb-2">{item.institution}</p>
                      <p className="text-gray-500 text-sm">{item.description}</p>
                    </div>
                  </div>
                  
                  <div className="w-2/12 flex justify-center">
                    <div className="w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                  </div>
                  
                  <div className="w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-8">Key Strengths</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="w-12 h-12 flex items-center justify-center bg-blue-100 rounded-full mx-auto mb-4">
                <i className="ri-code-s-slash-line text-blue-600 text-xl"></i>
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Technical Excellence</h4>
              <p className="text-gray-600 text-sm">Strong foundation in programming languages and development frameworks</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="w-12 h-12 flex items-center justify-center bg-green-100 rounded-full mx-auto mb-4">
                <i className="ri-lightbulb-line text-green-600 text-xl"></i>
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Problem Solving</h4>
              <p className="text-gray-600 text-sm">Analytical thinking and systematic approach to complex challenges</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="w-12 h-12 flex items-center justify-center bg-purple-100 rounded-full mx-auto mb-4">
                <i className="ri-book-open-line text-purple-600 text-xl"></i>
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Continuous Learning</h4>
              <p className="text-gray-600 text-sm">Committed to staying updated with latest technologies and industry trends</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
