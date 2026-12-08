import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpLeft } from 'lucide-react';
import { BrandLogo } from './BrandMark';

const NAV_LINKS = [
  { label: 'إشراقة', href: '#ishraqa' },
  { label: 'من نحن', href: '#about' },
  { label: 'إنجازاتنا', href: '#milestones' },
  { label: 'إطارات العمل', href: '#frameworks' },
  { label: 'مشاريعنا', href: '#projects' },
  { label: 'الشراكات', href: '#partnerships' },
  { label: 'تواصل معنا', href: '#contact' },
];

interface NavbarProps {
  onSelectRegister: (type: 'interested' | 'initiative_owner') => void;
}

export function Navbar({ onSelectRegister }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleRegisterClick = () => {
    setMobileOpen(false);
    onSelectRegister('interested');
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#2C0610]/95 backdrop-blur-md border-b border-[#FCF8F2]/10 py-3 shadow-lg shadow-black/15'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        <a href="#top" className="focus:outline-none">
          <BrandLogo variant="light" size="sm" />
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="التنقل الرئيسي">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#FCF8F2]/80 hover:text-[#FCF8F2] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={handleRegisterClick}
            className="inline-flex items-center gap-2 rounded-full bg-[#FCF8F2] text-[#380915] hover:bg-[#F3E7D3] px-5 py-2.5 text-sm font-semibold transition-all shadow-sm cursor-pointer"
          >
            <span>سجّل معنا</span>
            <ArrowUpLeft className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#FCF8F2]/20 text-[#FCF8F2] hover:bg-[#FCF8F2]/10 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#2C0610] border-t border-[#FCF8F2]/10 px-6 py-5 shadow-2xl">
          <nav className="flex flex-col gap-3" aria-label="قائمة الجوال">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-base font-medium text-[#FCF8F2]/90 hover:text-[#D7B478] border-b border-[#FCF8F2]/8 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleRegisterClick}
              className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FCF8F2] text-[#380915] py-3 text-sm font-semibold cursor-pointer"
            >
              <span>سجّل في البيت الثقافي</span>
              <ArrowUpLeft className="w-4 h-4" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
