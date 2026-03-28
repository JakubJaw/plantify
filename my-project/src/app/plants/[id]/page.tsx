"use client";

export const dynamic = "force-dynamic";

import { useState, useEffect } from "react";
import Image from "next/image";
import { use } from "react";
import { Heart, Drop, Plant, Flower, Plus, Check, ArrowLeft } from "@phosphor-icons/react";
import BottomNav from "@/components/BottomNav";
import { useRouter } from "next/navigation";

type TreflePlant = {
  id: number;
  common_name: string | null;
  scientific_name: string;
  image_url: string | null;
  family_common_name: string | null;
  genus: string;
  observations: string | null;
  main_species?: {
    growth?: {
      description: string | null;
      sowing: string | null;
    };
    specifications?: {
      average_height?: { cm: number | null };
    };
  };
};

type UserPlant = {
  id: string;
  trefle_id: number;
};

export default function PlantDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [plant, setPlant] = useState<TreflePlant | null>(null);
  const [loading, setLoading] = useState(true);
  const [inCollection, setInCollection] = useState(false);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    async function load() {
      const [plantRes, plantsRes] = await Promise.all([
        fetch(`/api/trefle/plants/${id}`),
        fetch("/api/user/plants"),
      ]);

      if (plantRes.ok) {
        const data = await plantRes.json();
        setPlant(data.data ?? null);
      }
      if (plantsRes.ok) {
        const userPlants: UserPlant[] = await plantsRes.json();
        setInCollection(userPlants.some(p => p.trefle_id === parseInt(id)));
      }
      setLoading(false);
    }
    load();
  }, [id]);

  async function toggleCollection() {
    if (!plant) return;
    setAdding(true);

    if (inCollection) {
      // Remove — get the user_plant id first
      const res = await fetch("/api/user/plants");
      const userPlants: UserPlant[] = await res.json();
      const found = userPlants.find(p => p.trefle_id === plant.id);
      if (found) {
        await fetch(`/api/user/plants/${found.id}`, { method: "DELETE" });
      }
      setInCollection(false);
    } else {
      await fetch("/api/user/plants", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          trefle_id: plant.id,
          name: plant.common_name || plant.scientific_name,
          image_url: plant.image_url,
          watering_days: 7,
        }),
      });
      setInCollection(true);
    }
    setAdding(false);
  }

  const description =
    plant?.main_species?.growth?.description ||
    plant?.observations ||
    "No description available for this plant yet.";

  const height = plant?.main_species?.specifications?.average_height?.cm;

  return (
    <div className="min-h-screen bg-[#e8f0e8] flex flex-col">
      {/* Hero area */}
      <div className="relative flex flex-col bg-[#dde9dd]">
        <div className="px-4 pt-8 pb-4">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 rounded-full bg-[#3a8a3a] flex items-center justify-center text-white">
              <ArrowLeft size={20} weight="bold" />
            </div>
            <span className="text-sm font-medium text-gray-700 bg-white/70 rounded-full px-3 py-1">
              Go Back
            </span>
          </button>
        </div>

        <div className="relative h-72 flex items-end justify-center">
          {loading ? (
            <div className="w-64 h-64 bg-white/30 rounded-full animate-pulse" />
          ) : plant?.image_url ? (
            <Image
              src={plant.image_url}
              alt={plant.common_name || plant.scientific_name}
              width={280}
              height={280}
              className="object-contain drop-shadow-xl"
            />
          ) : (
            <div className="w-48 h-48 flex items-center justify-center">
              <Plant size={96} className="text-[#3a8a3a] opacity-30" />
            </div>
          )}
        </div>
      </div>

      {/* Info card */}
      <div className="bg-white rounded-t-3xl px-6 pt-6 pb-32 -mt-4 shadow-lg flex-1">
        {loading ? (
          <div className="space-y-3 animate-pulse">
            <div className="h-7 bg-gray-100 rounded-full w-3/4" />
            <div className="h-4 bg-gray-100 rounded-full w-full" />
            <div className="h-4 bg-gray-100 rounded-full w-5/6" />
          </div>
        ) : plant ? (
          <>
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h1 className="text-2xl font-black text-gray-900">
                  {plant.common_name || plant.scientific_name}
                </h1>
                <p className="text-sm text-gray-400 italic">{plant.scientific_name}</p>
              </div>
              <button onClick={toggleCollection} disabled={adding} className="ml-3 shrink-0">
                {inCollection ? (
                  <Heart size={28} weight="fill" className="text-red-500" />
                ) : (
                  <Heart size={28} className="text-gray-300" />
                )}
              </button>
            </div>

            {/* Quick stats */}
            <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
              {plant.family_common_name && (
                <div className="shrink-0 bg-[#e8f0e8] rounded-2xl px-3 py-2 flex items-center gap-1.5">
                  <Flower size={14} className="text-[#3a8a3a]" />
                  <span className="text-xs font-medium text-gray-700">{plant.family_common_name}</span>
                </div>
              )}
              {height && (
                <div className="shrink-0 bg-[#e8f0e8] rounded-2xl px-3 py-2 flex items-center gap-1.5">
                  <Plant size={14} className="text-[#3a8a3a]" />
                  <span className="text-xs font-medium text-gray-700">~{height} cm</span>
                </div>
              )}
              <div className="shrink-0 bg-[#e8f0e8] rounded-2xl px-3 py-2 flex items-center gap-1.5">
                <Drop size={14} className="text-blue-400" />
                <span className="text-xs font-medium text-gray-700">Water weekly</span>
              </div>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              {description}
            </p>

            {/* Add to collection button */}
            <button
              onClick={toggleCollection}
              disabled={adding}
              className={`w-full rounded-full py-4 font-bold text-base flex items-center justify-center gap-2 transition-colors ${
                inCollection
                  ? "bg-gray-100 text-gray-600"
                  : "bg-[#3a8a3a] text-white"
              }`}
            >
              {inCollection ? (
                <>
                  <Check size={20} weight="bold" />
                  In my collection
                </>
              ) : (
                <>
                  <Plus size={20} weight="bold" />
                  Add to my plants
                </>
              )}
            </button>
          </>
        ) : (
          <p className="text-gray-400 text-center py-8">Plant not found.</p>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
