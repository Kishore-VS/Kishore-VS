export interface NavItem {
  id: string;
  label: string;
  shortCode: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", shortCode: "00", href: "/#home" },
  { id: "about", label: "About", shortCode: "01", href: "/#about" },
  { id: "expertise", label: "Expertise", shortCode: "02", href: "/#expertise" },
  { id: "projects", label: "Projects", shortCode: "03", href: "/#projects" },
  { id: "experience", label: "Experience", shortCode: "04", href: "/#experience" },
  { id: "achievements", label: "Achievements", shortCode: "05", href: "/#achievements" },
  { id: "research", label: "Research", shortCode: "06", href: "/#research" },
  { id: "creative", label: "Creative Portfolio", shortCode: "07", href: "/#creative" },
  { id: "contact", label: "Contact", shortCode: "08", href: "/#contact" },
];
