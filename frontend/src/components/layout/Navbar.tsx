import { Bell, Search } from "lucide-react";

export default function Navbar() {
  return (
    <header className="h-16 border-b bg-white flex items-center justify-between px-8">
      <div className="relative w-96">
        <Search
          className="absolute left-3 top-3 text-gray-400"
          size={18}
        />

        <input
          placeholder="Search..."
          className="w-full rounded-xl border bg-gray-50 py-2 pl-10 pr-4 outline-none focus:ring-2 focus:ring-black"
        />
      </div>

      <button className="rounded-xl p-2 hover:bg-gray-100">
        <Bell />
      </button>
    </header>
  );
}