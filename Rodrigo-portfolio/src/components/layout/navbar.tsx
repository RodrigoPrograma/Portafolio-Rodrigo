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

                        {/* Logo */}
                        <span className="text-lg font-semibold tracking-tight">
    <span className="text-gray-900">Mi </span>
    <span className="text-orange-500">Portfolio</span>
</span>

                        {/* Desktop navigation */}
                        <nav
                            aria-label="Navegación principal"
                            className="hidden items-center gap-6 text-sm text-gray-600 lg:flex"
                        >
                            <a
                                href="#about"
                                className="transition-colors duration-200 hover:text-black"
                            >
                                Sobre mí
                            </a>

                            <a
                                href="/cv/mi-cv.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Ver CV
                            </a>

                            <a
                                href="#experience"
                                className="transition-colors duration-200 hover:text-black"
                            >
                                Experiencia
                            </a>

                            <a
                                href="#projects"
                                className="transition-colors duration-200 hover:text-black"
                            >
                                Proyectos
                            </a>

                            <a
                                href="mailto:ralonzo1337@gmail.com"
                                className="py-3 transition-colors duration-500 hover:text-white hover:bg-black rounded-xl border border-neutral-300 px-6"
                            >
                                Enviame un correo
                            </a>
                        </nav>

                        {/* Mobile button */}
                        <div className="lg:hidden">
                            <BurgerButton
                                isOpen={isMenuOpen}
                                onClick={() => setIsMenuOpen((previous) => !previous)}
                            />
                        </div>

                        {/* Mobile navigation */}
                        <nav
                            id="mobile-navigation"
                            aria-label="Navegación móvil"
                            className={`
                absolute top-16 left-0 w-full
                border-b border-gray-200
                bg-white/95 backdrop-blur-md
                transition-all duration-300 ease-out
                lg:hidden
                ${isMenuOpen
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
                                href="/cv/mi-cv.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                >
                                Ver CV
                                </a>

                                <a
                                    href="mailto:ralonzo1337@gmail.com"
                                    onClick={closeMenu}
                                    className="py-3 transition-colors duration-200 hover:text-black rounded-xl border border-neutral-300 px-6 hover:bg-neutral-100"
                                >
                                    Enviame un correo
                                </a>
                            </div>
                        </nav>

                    </div>
                </Container>
            </div>
        </header>
    );
}
