import { MagnifyingGlass, Funnel } from "@phosphor-icons/react/dist/ssr";

export default function SearchBar() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 flex items-center gap-2 bg-white rounded-full px-4 py-3 shadow-sm">
        <MagnifyingGlass size={18} className="text-gray-400" />
        <input
          type="text"
          placeholder="Search"
          className="flex-1 bg-transparent text-sm outline-none text-gray-700 placeholder:text-gray-400"
        />
      </div>
      <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">
        <Funnel size={20} className="text-gray-500" />
      </button>
    </div>
  );
}
