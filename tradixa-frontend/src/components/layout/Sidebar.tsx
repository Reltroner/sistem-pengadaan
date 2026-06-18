import Link from "next/link";

export default function Sidebar() {
  const menuItems = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "SPK Input", href: "/spk/create" },
    { label: "SPK List", href: "/spk/list" },
    { label: "Procurement Overview", href: "/procurement/overview" },
    { label: "Procurement Pipeline", href: "/procurement/pipeline" },
    { label: "Negotiation", href: "#", disabled: true },
    { label: "Approval", href: "#", disabled: true },
    { label: "PO Vendor", href: "#", disabled: true },
    { label: "Delivery", href: "#", disabled: true },
    { label: "BAST", href: "#", disabled: true },
    { label: "Invoice/FP", href: "#", disabled: true },
    { label: "AR/SP2D", href: "#", disabled: true },
    { label: "Reports", href: "#", disabled: true },
    { label: "Settings", href: "#", disabled: true },
    { label: "Role Switcher", href: "/prototype-role-switcher" },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
      <div className="h-16 flex items-center px-6 border-b border-gray-200">
        <span className="text-xl font-bold text-blue-600">Tradixa</span>
      </div>
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-3">
          {menuItems.map((item) => (
            <li key={item.label}>
              {item.disabled ? (
                <span className="flex items-center px-3 py-2 text-sm font-medium rounded-md text-gray-400 cursor-not-allowed">
                  {item.label}
                  <span className="ml-auto text-xs bg-gray-100 px-1.5 py-0.5 rounded text-gray-500">Soon</span>
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="flex items-center px-3 py-2 text-sm font-medium rounded-md text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
