export default function Header() {
    return (
      <header className="gradient-bg text-white shadow-lg">
        <div className="w-full px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Roy Cruz</h1>
            <nav className="hidden md:flex space-x-8">
              <a href="#about" className="nav-link text-lg font-medium hover:text-gray-200">About</a>
              <a href="#skills" className="nav-link text-lg font-medium hover:text-gray-200">Skills</a>
              <a href="#projects" className="nav-link text-lg font-medium hover:text-gray-200">Projects</a>
              <a href="#contact" className="nav-link text-lg font-medium hover:text-gray-200">Contact</a>
            </nav>
            <button id="mobile-menu-btn" className="md:hidden text-white focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>
          <nav id="mobile-menu" className="hidden md:hidden mt-4 pb-4">
            <a href="#about" className="block py-2 text-lg font-medium hover:text-gray-200">About</a>
            <a href="#skills" className="block py-2 text-lg font-medium hover:text-gray-200">Skills</a>
            <a href="#projects" className="block py-2 text-lg font-medium hover:text-gray-200">Projects</a>
            <a href="#contact" className="block py-2 text-lg font-medium hover:text-gray-200">Contact</a>
          </nav>
        </div>
      </header>
    )
  }
  
  
  