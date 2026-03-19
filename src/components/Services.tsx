import { Code2, Cloud, Cpu, Smartphone, Database, Lock } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Code2,
      title: 'Web Development',
      description: 'Modern, responsive websites and web applications built with cutting-edge technologies.',
      features: ['React & Next.js', 'TypeScript', 'Tailwind CSS']
    },
    {
      icon: Cloud,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and migration services for optimal performance.',
      features: ['AWS & Azure', 'DevOps', 'CI/CD Pipelines']
    },
    {
      icon: Cpu,
      title: 'AI & Machine Learning',
      description: 'Intelligent solutions powered by artificial intelligence and machine learning.',
      features: ['NLP', 'Computer Vision', 'Predictive Analytics']
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile applications for iOS and Android.',
      features: ['React Native', 'Flutter', 'SwiftUI']
    },
    {
      icon: Database,
      title: 'Data Engineering',
      description: 'Robust data pipelines and analytics solutions for informed decision-making.',
      features: ['Big Data', 'ETL Pipelines', 'Data Warehousing']
    },
    {
      icon: Lock,
      title: 'Cybersecurity',
      description: 'Comprehensive security solutions to protect your digital assets.',
      features: ['Penetration Testing', 'Security Audits', 'Compliance']
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#00D2FF]/10 text-[#00D2FF] rounded-full text-sm font-semibold mb-4">
            Our Services
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#3A0CA3] mb-6">
            Comprehensive Technology Solutions
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From concept to deployment, we provide end-to-end services tailored to your business needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(({ icon: Icon, title, description, features }, idx) => (
            <div
              key={idx}
              className="group relative p-8 rounded-2xl bg-white border border-gray-200 hover:border-[#00D2FF]/30 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#00D2FF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-[#00D2FF] to-[#3A0CA3] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-[#00D2FF]/30">
                  <Icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl font-bold text-[#3A0CA3] mb-3">{title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>

                <div className="flex flex-wrap gap-2">
                  {features.map((feature, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-[#00D2FF]/10 text-[#00D2FF] text-sm rounded-full font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
