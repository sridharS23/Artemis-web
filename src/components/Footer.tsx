import Logo from './Logo';

export default function Footer() {
  const footerLinks = {
    Company: ['About', 'Careers', 'Blog', 'Press'],
    Services: ['Web Development', 'Cloud Solutions', 'AI & ML', 'Mobile Apps'],
    Resources: ['Documentation', 'Case Studies', 'Support', 'API'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'License']
  };

  return (
    <footer className="bg-[#3A0CA3] text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-12">
          <div className="lg:col-span-2">
            <Logo variant="light" size="md" />
            <p className="text-white/70 mt-4 leading-relaxed">
              Engineering innovative technology solutions that transform businesses and drive digital excellence.
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-bold text-white mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-white/70 hover:text-[#00D2FF] transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/70 text-sm">
              © 2024 Artemis. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-white/70 hover:text-[#00D2FF] transition-colors">
                Privacy
              </a>
              <a href="#" className="text-white/70 hover:text-[#00D2FF] transition-colors">
                Terms
              </a>
              <a href="#" className="text-white/70 hover:text-[#00D2FF] transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
