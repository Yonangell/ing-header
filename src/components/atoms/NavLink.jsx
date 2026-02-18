import Link from "next/link";

export function NavLink({ href, children }) {
  return (
    <Link href={href} className="text-gray-700 hover:text-blue-500 transition-colors duration-300">
      {children}
    </Link>
  );
}
