import { useState, useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';

interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
}

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedProject]);

  const projects = [
    {
      title: 'FinTech Platform',
      category: 'Financial Services',
      description: 'Next-generation banking platform with AI-powered insights and real-time analytics.',
      image: 'https://images.pexels.com/photos/6771900/pexels-photo-6771900.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['React', 'Node.js', 'AI']
    },
    {
      title: 'Healthcare Dashboard',
      category: 'Healthcare',
      description: 'Comprehensive patient management system with telemedicine capabilities.',
      image: 'https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Vue.js', 'Python', 'Cloud']
    },
    {
      title: 'E-Commerce Platform',
      category: 'Retail',
      description: 'Scalable e-commerce solution with advanced inventory and analytics.',
      image: 'https://images.pexels.com/photos/3944405/pexels-photo-3944405.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Next.js', 'Stripe', 'AWS']
    },
    {
      title: 'Smart City IoT',
      category: 'IoT',
      description: 'IoT platform for smart city infrastructure monitoring and management.',
      image: 'https://images.pexels.com/photos/3862634/pexels-photo-3862634.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['IoT', 'Azure', 'Real-time']
    },
    {
      title: 'AI Content Studio',
      category: 'Media & Entertainment',
      description: 'AI-powered content creation and management platform for creators.',
      image: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['AI', 'ML', 'React']
    },
    {
      title: 'Logistics Optimizer',
      category: 'Supply Chain',
      description: 'Machine learning-based logistics optimization and route planning system.',
      image: 'https://images.pexels.com/photos/4246209/pexels-photo-4246209.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['ML', 'Python', 'APIs']
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#00D2FF]/10 text-[#00D2FF] rounded-full text-sm font-semibold mb-4">
            Portfolio
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#3A0CA3] mb-6">
            Our Recent Work
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore our portfolio of successful projects across various industries and technologies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
            className="group relative rounded-2xl overflow-hidden bg-white border border-gray-200 hover:border-[#00D2FF]/30 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
            onClick={() => setSelectedProject(project)}
            >
              <div className="relative h-64 overflow-hidden bg-gradient-to-br from-[#00D2FF]/10 to-transparent">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3A0CA3]/80 to-transparent opacity-60"></div>
                <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer hover:bg-white/30">
                  <ExternalLink className="w-5 h-5 text-white" />
                </div>
              </div>

              <div className="p-6">
                <div className="text-sm text-[#00D2FF] font-semibold mb-2">{project.category}</div>
                <h3 className="text-xl font-bold text-[#3A0CA3] mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Overlay */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div
            className="absolute inset-0 bg-[#3A0CA3]/80 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedProject(null)}
          ></div>
          
          <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col md:flex-row transform transition-all">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/10 hover:bg-black/20 text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-md"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-full md:w-1/2 h-64 md:h-auto relative">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>

            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center overflow-y-auto">
              <div className="text-sm text-[#00D2FF] font-semibold mb-3">{selectedProject.category}</div>
              <h3 className="text-3xl font-bold text-[#3A0CA3] mb-4">{selectedProject.title}</h3>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg">{selectedProject.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {selectedProject.tags.map((tag, i) => (
                  <span key={i} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium">
                    {tag}
                  </span>
                ))}
              </div>

              <button className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-[#00D2FF] text-white rounded-xl font-semibold hover:bg-[#00B8E6] transition-all duration-300 shadow-lg shadow-[#00D2FF]/30">
                View Live Project
                <ExternalLink className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
