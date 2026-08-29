import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About me', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Portfolio', href: '#projects' },
  { name: 'Contact me', href: '#contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-md py-4 shadow-xl' : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#" className="text-2xl font-bold tracking-widest text-primary">
          LOGO
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-10 flex-1 justify-center">
          <ul className="flex space-x-8 text-sm font-medium">
            {navLinks.map((link, i) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={`transition-colors ${i === 0 ? 'text-primary' : 'text-text-muted hover:text-white'}`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        
        <div className="hidden md:block">
          <Button size="sm" className="px-6 rounded font-semibold" onClick={() => document.getElementById('contact')?.scrollIntoView()}>
            Hire Me
          </Button>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden text-text-main"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-card absolute top-full left-0 w-full flex flex-col py-4 px-6 space-y-4 shadow-xl border-t border-border">
          {navLinks.map((link, i) => (
            <a
              key={link.name}
              href={link.href}
              className={`font-medium py-2 border-b border-border/50 ${i === 0 ? 'text-primary' : 'text-text-main hover:text-primary'}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <Button size="sm" className="w-full mt-4" onClick={() => {
            setIsMobileMenuOpen(false);
            document.getElementById('contact')?.scrollIntoView();
          }}>
            Hire Me
          </Button>
        </div>
      )}
    </header>
  );
}
