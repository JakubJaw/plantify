import Image from "next/image";
import SearchBar from "@/components/SearchBar";
import BottomNav from "@/components/BottomNav";
import { Bell } from "@phosphor-icons/react/dist/ssr";

const categories = [
  {
    id: "succulents",
    name: "Succulents",
    imageUrl: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=800&q=80",
  },
  {
    id: "leafy",
    name: "Leafy plants",
    imageUrl: "https://images.unsplash.com/photo-1586336153858-45d0bb6c6285?w=800&q=80",
  },
  {
    id: "flowering",
    name: "Flowering plants",
    imageUrl: "https://images.unsplash.com/photo-1490750967868-88df5691cc42?w=800&q=80",
  },
  {
    id: "cacti",
    name: "Cacti",
    imageUrl: "https://images.unsplash.com/photo-1542601906897-ecd85e2d7d5f?w=800&q=80",
  },
];

export default function KnowledgePage() {
  return (
    <div className="min-h-screen bg-[#e8f0e8] px-4 pt-8 pb-32">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gray-900" />
          <p className="font-bold text-gray-900 text-sm">Jan Przykładowski</p>
        </div>
        <button className="w-12 h-12 rounded-full bg-[#3a8a3a] flex items-center justify-center text-white shadow-md">
          <Bell size={22} weight="fill" />
        </button>
      </div>

      {/* Search */}
      <div className="mb-5">
        <SearchBar />
      </div>

      {/* Title */}
      <h1 className="text-4xl font-black text-gray-900 mb-5">Knowledge hub</h1>

      {/* Categories */}
      <div className="flex flex-col gap-4">
        {categories.map(({ id, name, imageUrl }) => (
          <div key={id} className="rounded-2xl overflow-hidden shadow-sm">
            <div className="relative w-full h-44">
              <Image
                src={imageUrl}
                alt={name}
                fill
                className="object-cover"
              />
            </div>
            <p className="font-bold text-gray-900 text-base mt-2 px-1">{name}</p>
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
