import { useState } from 'react'
import { RiCloseFill, RiMenu3Line } from "react-icons/ri";
import Logo from "../assets/portfolio.png"

const LINKS = [
  { href: "#Home", label: "Home" },
  { href: "#Aboutme", label: "About Me" },
  { href: "#Skills", label: "Skills" },
  { href: "#Experience", label: "Experience" },
  { href: "#Projects", label: "Projects" },
  { href: "#Contact", label: "Contact Me" },
]

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <nav className='relative bg-blue-950 text-white border-b border-blue-900'>
      <div className='max-w-screen-xl m-auto h-16 px-5 sm:px-10 flex justify-between items-center'>
        <a href="#Home" onClick={closeMenu}>
          <img src={Logo} width="40" height="40" className='w-10 h-10' alt="Shubham, home" />
        </a>
        <ul className='hidden md:flex gap-8'>
          {LINKS.map(({ href, label }) => (
            <li key={href}><a href={href} className='menu-item'>{label}</a></li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className='md:hidden bg-blue-800/30 p-3 rounded-md text-xl'
        >
          {isMenuOpen ? <RiCloseFill /> : <RiMenu3Line />}
        </button>
      </div>
      {isMenuOpen && (
        <>
          <div className='md:hidden absolute top-full left-0 w-full h-screen bg-slate-950/70' onClick={closeMenu} />
          <ul id="mobile-menu" className='md:hidden absolute top-full left-0 w-full bg-blue-950 border-b border-blue-900 px-5 py-2'>
            {LINKS.map(({ href, label }) => (
              <li key={href}><a href={href} onClick={closeMenu} className='block py-3 text-lg'>{label}</a></li>
            ))}
          </ul>
        </>
      )}
    </nav>
  )
}

export default Navbar
