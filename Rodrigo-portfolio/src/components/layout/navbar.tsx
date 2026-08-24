import Container from "./container";
import { useState } from "react";
import BurgerButton from "./burguerbutton";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full">
      <div className="border-b border-gray-200 bg-white/70 backdrop-blur-md">
        <Container>
          <div className="relative flex h-16 items-center justify-between">

            <span className="text-sm font-medium tracking-wide">
              Portfolio
            </span>

            {/* Desktop navigation */}
            <nav
  aria-label="Mobile navigation"
  className={`
    absolute top-16 left-0 w-full
    border-b border-gray-200
    bg-white/95 backdrop-blur-md
    transition-all duration-300 ease-out
    md:hidden
    ${
      isMenuOpen
        ? "visible translate-y-0 opacity-100"
        : "invisible -translate-y-2 opacity-0"
    }
  `}
>
  <div className="flex flex-col px-6 py-4 text-sm text-gray-600">
    <a
      href="#about"
      onClick={closeMenu}
      className="py-3 transition-colors duration-200 hover:text-black"
    >
      Sobre mí
    </a>

    <a
      href="#experience"
      onClick={closeMenu}
      className="py-3 transition-colors duration-200 hover:text-black"
    >
      Experiencia
    </a>

    <a
      href="#projects"
      onClick={closeMenu}
      className="py-3 transition-colors duration-200 hover:text-black"
    >
      Proyectos
    </a>

    <a
      href="mailto:ralonzo1337@gmail.com"
      onClick={closeMenu}
      className="py-3 transition-colors duration-200 hover:text-black"
    >
      Contacto
    </a>
  </div>
</nav>

            {/* Mobile button */}
            <BurgerButton
              isOpen={isMenuOpen}
              onClick={() => setIsMenuOpen((previous) => !previous)}
            />

            {/* Mobile navigation */}
            {isMenuOpen && (
              <nav
                aria-label="Mobile navigation"
                className="absolute top-16 left-0 w-full border-b border-gray-200 bg-white/95 backdrop-blur-md md:hidden"
              >
                <div className="flex flex-col px-6 py-4 text-sm text-gray-600">
                  <a
                    href="#about"
                    onClick={closeMenu}
                    className="py-3 transition hover:text-black"
                  >
                    Sobre mí
                  </a>

                  <a
                    href="#experience"
                    onClick={closeMenu}
                    className="py-3 transition hover:text-black"
                  >
                    Experiencia
                  </a>

                  <a
                    href="#projects"
                    onClick={closeMenu}
                    className="py-3 transition hover:text-black"
                  >
                    Proyectos
                  </a>

                  <a
                    href="mailto:ralonzo1337@gmail.com"
                    onClick={closeMenu}
                    className="py-3 transition hover:text-black"
                  >
                    Contacto
                  </a>
                </div>
              </nav>
            )}
          </div>
        </Container>
      </div>
    </header>
  );
}