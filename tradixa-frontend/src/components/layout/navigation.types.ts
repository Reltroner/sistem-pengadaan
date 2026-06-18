export type NavStatus = "active" | "soon";

export interface NavItem {
  label: string;
  href: string;
  section: string;
  status: NavStatus;
  description?: string;
}
