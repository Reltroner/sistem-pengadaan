import { NavItem } from "./navigation.types";

export const NAVIGATION_CONFIG: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", section: "Main", status: "active" },
  { label: "SPK Input", href: "/spk/create", section: "SPK", status: "active" },
  { label: "SPK List", href: "/spk/list", section: "SPK", status: "active" },
  { label: "Procurement Overview", href: "/procurement/overview", section: "Procurement", status: "active" },
  { label: "Procurement Pipeline", href: "/procurement/pipeline", section: "Procurement", status: "active" },
  { label: "Negotiation", href: "/negotiation", section: "Procurement", status: "soon" },
  { label: "Approval", href: "/approval", section: "Workflow", status: "soon" },
  { label: "PO Vendor", href: "/po-vendor", section: "Execution", status: "soon" },
  { label: "Delivery", href: "/delivery", section: "Execution", status: "soon" },
  { label: "BAST", href: "/bast", section: "Execution", status: "soon" },
  { label: "Invoice/FP", href: "/invoice", section: "Finance", status: "soon" },
  { label: "AR/SP2D", href: "/ar-sp2d", section: "Finance", status: "soon" },
  { label: "Reports", href: "/reports", section: "System", status: "soon" },
  { label: "Settings", href: "/settings", section: "System", status: "soon" },
  { label: "Role Switcher", href: "/prototype-role-switcher", section: "System", status: "active" },
];
