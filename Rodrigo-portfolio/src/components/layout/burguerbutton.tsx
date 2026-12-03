type BurgerButtonProps = {
  isOpen: boolean;
  onClick: () => void;
};

export default function BurgerButton({
  isOpen,
  onClick,
}: BurgerButtonProps) {
  return (
    <button
      type="button"
      aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
      aria-expanded={isOpen}
      aria-controls="mobile-navigation"
      onClick={onClick}
      className="
        flex
        size-11
        flex-col
        items-center
        justify-center
        gap-1.5
        rounded-md
        transition-colors
        hover:bg-gray-100
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-cyan-600
      "
    >
      <span
        aria-hidden="true"
        className={`
          h-0.5
          w-5
          origin-center
          bg-gray-900
          transition-transform
          duration-200
          ${isOpen ? "translate-y-2 rotate-45" : ""}
        `}
      />

      <span
        aria-hidden="true"
        className={`
          h-0.5
          w-5
          bg-gray-900
          transition-opacity
          duration-200
          ${isOpen ? "opacity-0" : ""}
        `}
      />

      <span
        aria-hidden="true"
        className={`
          h-0.5
          w-5
          origin-center
          bg-gray-900
          transition-transform
          duration-200
          ${isOpen ? "-translate-y-2 -rotate-45" : ""}
        `}
      />
    </button>
  );
}
