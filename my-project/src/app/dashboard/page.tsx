import Image from "next/image";
import SearchBar from "@/components/SearchBar";
import PlantCard from "@/components/PlantCard";
import { Bell, Thermometer, SunDim } from "@phosphor-icons/react/dist/ssr";

const plants = [
  {
    id: "ficus",
    name: "Ficus",
    imageUrl: "https://images.unsplash.com/photo-1637967886160-fd78dc3ce3f5?w=300&q=80",
  },
  {
    id: "monstera",
    name: "Monstera",
    imageUrl: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=300&q=80",
  },
  {
    id: "monkey-mask",
    name: "Monkey Mask",
    imageUrl: "https://images.unsplash.com/photo-1620127682229-33388276e540?w=300&q=80",
  },
  {
    id: "zamioculcas",
    name: "Zamioculcas",
    imageUrl: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=300&q=80",
  },
];

export default function DashboardPage() {
  return (
    <div className="px-4 pt-8 pb-32">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gray-900" />
          <div>
            <p className="text-xs text-gray-500">Welcome Back,</p>
            <p className="font-bold text-gray-900 text-sm">Jan Przykładowski</p>
          </div>
        </div>
        <button className="w-12 h-12 rounded-full bg-[#3a8a3a] flex items-center justify-center text-white shadow-md">
          <Bell size={22} weight="fill" />
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <SearchBar />
      </div>

      {/* Featured plant card */}
      <div className="bg-[#dde9dd] rounded-3xl p-4 flex items-center gap-4 mb-6">
        <div className="w-32 h-28 relative shrink-0">
          <Image
            src="https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?w=300&q=80"
            alt="Succulent"
            fill
            className="object-contain drop-shadow-md"
          />
        </div>
        <div className="flex-1 flex flex-col gap-2">
          <div>
            <p className="font-bold text-gray-900 text-base">Succulent</p>
            <p className="text-xs text-gray-500">Planted: 12 days ago</p>
          </div>
          <div className="bg-white rounded-xl px-3 py-2 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#3a8a3a] flex items-center justify-center">
              <Thermometer size={16} weight="fill" className="text-white" />
            </div>
            <div>
              <p className="text-xs text-gray-500 leading-none">Room temp</p>
              <p className="text-sm font-bold text-[#3a8a3a]">24C</p>
            </div>
          </div>
          <div className="bg-white rounded-xl px-3 py-2 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
              <SunDim size={16} className="text-gray-500" />
            </div>
            <div>
              <p className="text-xs text-gray-500 leading-none">Room light</p>
              <p className="text-sm font-bold text-gray-800">17%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Your plants */}
      <h2 className="font-bold text-gray-900 text-lg mb-3">Your plants</h2>
      <div className="grid grid-cols-2 gap-3">
        {plants.map((plant) => (
          <PlantCard key={plant.id} {...plant} />
        ))}
      </div>
    </div>
  );
}
