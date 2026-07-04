import {
  LayoutDashboard,
  Notebook,
  CheckSquare,
  Calendar,
  Bot,
  Settings,
} from "lucide-react";

const links = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Notes", icon: Notebook },
  { name: "Tasks", icon: CheckSquare },
  { name: "Calendar", icon: Calendar },
  { name: "AI Assistant", icon: Bot },
  { name: "Settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="w-64 border-r bg-white h-screen flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold">
          StudentOS
        </h1>
      </div>

      <nav className="flex-1 px-3">
        {links.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className="flex items-center gap-3 w-full rounded-xl px-4 py-3 mb-2 hover:bg-gray-100 transition"
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t">
        <div className="rounded-xl bg-gray-100 p-3">
          <p className="font-semibold">Ree</p>
          <p className="text-sm text-gray-500">
            Computer Science
          </p>
        </div>
      </div>
    </aside>
  );
}