import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
}

export interface TrustItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ServiceHighlight {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface FooterLinkGroup {
  title: string;
  links: NavItem[];
}
