import PlantCard from "@/components/PlantCard";
import BottomNav from "@/components/BottomNav";
import { Plus } from "@phosphor-icons/react/dist/ssr";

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

export default function MyPlantsPage() {
  return (
    <div className="min-h-screen bg-[#e8f0e8] px-4 pt-8 pb-32">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-black text-gray-900">My Plants</h1>
        <button className="w-12 h-12 rounded-full bg-[#3a8a3a] flex items-center justify-center text-white shadow-md">
          <Plus size={22} weight="bold" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {plants.map((plant) => (
          <PlantCard key={plant.id} {...plant} />
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
