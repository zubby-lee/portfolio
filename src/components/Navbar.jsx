import { useState } from 'react'

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/nzubechukwu-egwu',
    icon: 'fa-brands fa-linkedin',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/nzubechukwu-egwu',
    icon: 'fa-brands fa-github',
  },
]

const navLinkClass =
  'text-body/80 no-underline transition-colors duration-300 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'

export default function Navbar() {
  // Replaces the hamburger click listener + classList.toggle from the vanilla JS.
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-1000 bg-navbg">
      <nav
        aria-label="Primary navigation"
        className="flex items-center justify-between px-[3%] py-3"
      >
        <a href="#hero" className="font-heading text-body/80" aria-label="Zubby home">
          <span className="text-accent">&lt; / </span> Nzubechukwu{' '}
          <span className="text-accent"> &gt;</span>
        </a>

        <ul
          id="navMenu"
          className={`absolute top-full flex w-full list-none flex-col gap-6 bg-navbg py-4.5 text-center transition-all duration-300 md:static md:w-auto md:flex-row md:bg-transparent md:py-0 md:text-left ${
            isOpen ? 'left-0' : 'left-full'
          }`}
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={navLinkClass} onClick={() => setIsOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4 text-xl" aria-label="Social links">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="text-white transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <i className={social.icon} aria-hidden="true"></i>
            </a>
          ))}
        </div>

        <button
          type="button"
          className="text-3xl text-white md:hidden"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-controls="navMenu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          <i className="fa-solid fa-bars" aria-hidden="true"></i>
        </button>
      </nav>
    </header>
  )
}
