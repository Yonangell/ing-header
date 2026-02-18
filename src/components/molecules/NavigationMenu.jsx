import { NavLink } from "../atoms/NavLink";

export function NavigationMenu({ mobile = false }) {
  return (
    <div className={mobile ? "flex flex-col gap-3" : "flex gap-6"}>
      <NavLink href="/">Inicio</NavLink>
      <NavLink href="/about">About</NavLink>
      <NavLink href="/projects">Projects</NavLink>
      <NavLink href="/contact">Contact</NavLink>
      <NavLink href="/service">Service</NavLink>
    </div>
  );
}
