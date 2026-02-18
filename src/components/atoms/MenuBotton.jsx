// components/atoms/MenuBotton.jsx
import "@/globals.css";

export function MenuBotton({ onClick, open = false }) {
  return (
    <button
      onClick={onClick}
      aria-expanded={open}
      aria-label="Toggle menu"
      className="md:hidden p-2 text-gray-800"
    >
      {!open ? (
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 6h18" />
          <path d="M3 12h18" />
          <path d="M3 18h18" />
        </svg>
      ) : (
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 6l12 12" />
          <path d="M18 6L6 18" />
        </svg>
      )}
    </button>
  );
}
