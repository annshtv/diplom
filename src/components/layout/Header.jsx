import { Heart, Bell, User } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-black/30 backdrop-blur-md border-b border-gray-700/50 px-8 py-4 flex justify-between items-center z-10">
      <h1 className="text-2xl font-bold tracking-tight">GoRoute</h1>
      <div className="flex items-center gap-4">
        <Icon icon={<Heart />} />
        <Icon icon={<Bell />} />
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
          <User className="w-5 h-5" />
        </div>
      </div>
    </header>
  );
}

function Icon({ icon }) {
  return (
    <button className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition">
      {icon}
    </button>
  );
}
