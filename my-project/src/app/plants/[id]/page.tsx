import Image from "next/image";
import GoBackButton from "@/components/GoBackButton";
import BottomNav from "@/components/BottomNav";
import { Heart } from "@phosphor-icons/react/dist/ssr";

const plantData: Record<string, { name: string; imageUrl: string; description: string }> = {
  ficus: {
    name: "Ficus Plant",
    imageUrl: "https://images.unsplash.com/photo-1637967886160-fd78dc3ce3f5?w=600&q=80",
    description:
      "The Ficus is a popular houseplant known for its elegant, glossy leaves and impressive stature. It thrives in bright, indirect light and prefers consistent watering. Avoid moving it too frequently as it can drop leaves when stressed by environmental changes.",
  },
  monstera: {
    name: "Monstera Plant",
    imageUrl: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&q=80",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
  "monkey-mask": {
    name: "Monkey Mask",
    imageUrl: "https://images.unsplash.com/photo-1620127682229-33388276e540?w=600&q=80",
    description:
      "The Monkey Mask Monstera (Monstera adansonii) is a fast-growing trailing plant with distinctive oval-shaped leaves full of natural holes. It loves humidity and indirect bright light, making it a perfect bathroom or kitchen plant.",
  },
  zamioculcas: {
    name: "Zamioculcas Plant",
    imageUrl: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=600&q=80",
    description:
      "Zamioculcas zamiifolia, commonly known as the ZZ plant, is one of the most resilient houseplants available. It tolerates low light conditions and irregular watering, making it ideal for beginners or busy plant owners.",
  },
};

export default async function PlantDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const plant = plantData[id] ?? {
    name: "Unknown Plant",
    imageUrl: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=600&q=80",
    description: "Plant information not available.",
  };

  return (
    <div className="min-h-screen bg-[#e8f0e8] flex flex-col">
      {/* Hero area */}
      <div className="relative flex-1 flex flex-col bg-[#dde9dd]">
        <div className="px-4 pt-8 pb-4">
          <GoBackButton />
        </div>
        <div className="relative flex-1 min-h-72 flex items-end justify-center pb-0">
          <Image
            src={plant.imageUrl}
            alt={plant.name}
            width={320}
            height={320}
            className="object-contain drop-shadow-xl"
          />
        </div>
      </div>

      {/* Info card */}
      <div className="bg-white rounded-t-3xl px-6 pt-6 pb-32 -mt-4 shadow-lg">
        <div className="flex items-start justify-between mb-3">
          <h1 className="text-2xl font-black text-gray-900">{plant.name}</h1>
          <button className="ml-3 shrink-0">
            <Heart size={28} weight="fill" className="text-red-500" />
          </button>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed text-justify">
          {plant.description}
        </p>
      </div>

      <BottomNav />
    </div>
  );
}
