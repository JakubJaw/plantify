"use client";

export const dynamic = "force-dynamic";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Leaf, Trash, ArrowRight } from "@phosphor-icons/react";
import BottomNav from "@/components/BottomNav";

type UserPlant = {
  id: string;
  trefle_id: number;
  name: string;
  image_url: string | null;
  date_added: string;
  watering_days: number;
  last_watered: string | null;
};

function daysSince(dateStr: string | null) {
  if (!dateStr) return null;
  const diff = Date.now() - new Date(dateStr).getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export default function MyPlantsPage() {
  const [plants, setPlants] = useState<UserPlant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/user/plants")
      .then(r => r.json())
      .then(data => { setPlants(Array.isArray(data) ? data : []); setLoading(false); });
  }, []);

  async function removePlant(id: string) {
    await fetch(`/api/user/plants/${id}`, { method: "DELETE" });
    setPlants(prev => prev.filter(p => p.id !== id));
  }

  async function markWatered(plant: UserPlant) {
    const now = new Date().toISOString();
    await fetch(`/api/user/plants/${plant.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ last_watered: now }),
    });
    setPlants(prev => prev.map(p => p.id === plant.id ? { ...p, last_watered: now } : p));
  }

  return (
    <div className="min-h-screen bg-[#e8f0e8] px-4 pt-8 pb-32">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-black text-gray-900">
          My Plants ({plants.length})
        </h1>
        <Link href="/knowledge">
          <div className="w-12 h-12 rounded-full bg-[#3a8a3a] flex items-center justify-center text-white shadow-md">
            <Plus size={22} weight="bold" />
          </div>
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-white rounded-3xl h-48 animate-pulse" />
          ))}
        </div>
      ) : plants.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-16">
          <div className="w-20 h-20 rounded-full bg-[#3a8a3a]/10 flex items-center justify-center">
            <Leaf size={40} className="text-[#3a8a3a] opacity-50" />
          </div>
          <p className="font-bold text-gray-700 text-lg">No plants yet</p>
          <p className="text-sm text-gray-400 text-center max-w-xs">
            Browse the Knowledge Hub and add your first plant to your collection.
          </p>
          <Link
            href="/knowledge"
            className="bg-[#3a8a3a] text-white rounded-full px-6 py-3 font-bold flex items-center gap-2"
          >
            Browse plants
            <ArrowRight size={18} weight="bold" />
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {plants.map(plant => {
            const since = daysSince(plant.date_added);
            const lastW = daysSince(plant.last_watered);
            const needsWater = lastW === null || lastW >= plant.watering_days;

            return (
              <div
                key={plant.id}
                className="bg-white rounded-3xl p-4 flex items-center gap-4 shadow-sm"
              >
                <Link href={`/plants/${plant.trefle_id}`} className="shrink-0">
                  {plant.image_url ? (
                    <Image
                      src={plant.image_url}
                      alt={plant.name}
                      width={72}
                      height={72}
                      className="object-contain drop-shadow-sm"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-[#e8f0e8] flex items-center justify-center">
                      <Leaf size={28} className="text-[#3a8a3a] opacity-40" />
                    </div>
                  )}
                </Link>

                <div className="flex-1 min-w-0">
                  <Link href={`/plants/${plant.trefle_id}`}>
                    <p className="font-bold text-gray-900 truncate">{plant.name}</p>
                  </Link>
                  <p className="text-xs text-gray-400">
                    Added {since}d ago · Water every {plant.watering_days}d
                  </p>
                  {needsWater && (
                    <span className="inline-block mt-1 text-xs bg-blue-50 text-blue-500 rounded-full px-2 py-0.5 font-medium">
                      Needs watering
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-2 shrink-0">
                  <button
                    onClick={() => markWatered(plant)}
                    className="w-9 h-9 rounded-full bg-[#3a8a3a]/10 flex items-center justify-center"
                    title="Mark as watered"
                  >
                    <span className="text-sm">💧</span>
                  </button>
                  <button
                    onClick={() => removePlant(plant.id)}
                    className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center"
                    title="Remove plant"
                  >
                    <Trash size={16} className="text-red-400" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <BottomNav />
    </div>
  );
}
