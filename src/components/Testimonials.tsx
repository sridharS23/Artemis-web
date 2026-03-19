import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CTO, TechVision Inc',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
      content: 'Artemis transformed our entire infrastructure. Their expertise in cloud solutions and dedication to quality is unmatched. Our deployment time decreased by 70%.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'CEO, FinanceFlow',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
      content: 'Working with Artemis was a game-changer. They delivered our fintech platform ahead of schedule with exceptional quality and attention to security.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Product Lead, HealthCare+',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
      content: 'The team at Artemis is incredibly talented and professional. They understood our vision and brought it to life with innovative solutions that exceeded expectations.',
      rating: 5
    },
    {
      name: 'David Park',
      role: 'Founder, RetailHub',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
      content: 'Outstanding work! Artemis built our e-commerce platform with scalability in mind. We have handled 10x growth without any issues.',
      rating: 5
    },
    {
      name: 'Lisa Anderson',
      role: 'VP Engineering, DataFlow',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
      content: 'Their AI and ML expertise helped us build predictive models that transformed our business operations. Truly exceptional technical capabilities.',
      rating: 5
    },
    {
      name: 'James Wilson',
      role: 'Director, LogiTech Solutions',
      image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=200',
      content: 'Artemis delivered a complex logistics platform on time and within budget. Their communication and project management were flawless.',
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#00D2FF]/10 text-[#00D2FF] rounded-full text-sm font-semibold mb-4">
            Testimonials
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#3A0CA3] mb-6">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Hear from the industry leaders who trust Artemis with their most critical projects.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="group relative p-8 rounded-2xl bg-white border border-gray-200 hover:border-[#00D2FF]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-[#00D2FF]/20" />

              <div className="flex items-center gap-4 mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#00D2FF]/20"
                />
                <div>
                  <h4 className="font-bold text-[#3A0CA3]">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#00D2FF] text-[#00D2FF]" />
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed italic">"{testimonial.content}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
