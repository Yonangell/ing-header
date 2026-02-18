"use client";
import { useState } from "react";
import { Logo } from "../atoms/Logo";
import { NavigationMenu } from "../molecules/NavigationMenu";
import { HeaderActions } from "../molecules/HeaderActions";
import { MenuBotton } from "../atoms/MenuBotton";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative">
      <div className="flex justify-between items-center px-8 py-4 shadow bg-neutral-200">
        <Logo />

        <div className="hidden md:flex">
          <NavigationMenu />
        </div>

        <HeaderActions />

        <MenuBotton onClick={() => setOpen((o) => !o)} open={open} />
      </div>

      {open && (
        <nav className="md:hidden bg-neutral-100 px-4 py-3 shadow">
          <NavigationMenu mobile />
        </nav>
      )}
    </header>
  );
}
