import { Target, Eye, Award } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To empower businesses with innovative technology solutions that drive growth and digital transformation.'
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'To be the leading technology partner recognized globally for excellence, innovation, and client success.'
    },
    {
      icon: Award,
      title: 'Our Values',
      description: 'Excellence, integrity, innovation, and client-centric approach guide everything we do.'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#00D2FF]/10 text-[#00D2FF] rounded-full text-sm font-semibold mb-4">
            About Artemis
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#3A0CA3] mb-6">
            Building Tomorrow's Technology Today
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Artemis is a premier technology company specializing in cutting-edge software development,
            cloud solutions, and AI-powered applications. With a team of world-class engineers and designers,
            we deliver solutions that exceed expectations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {values.map(({ icon: Icon, title, description }, idx) => (
            <div
              key={idx}
              className="group p-8 rounded-2xl bg-gradient-to-br from-white to-sky-50/50 border border-gray-200 hover:border-[#00D2FF]/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#00D2FF] to-[#3A0CA3] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-[#00D2FF]/30">
                <Icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#3A0CA3] mb-3">{title}</h3>
              <p className="text-gray-600 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
