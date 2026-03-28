"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bell, MagnifyingGlass, Funnel } from "@phosphor-icons/react";
import BottomNav from "@/components/BottomNav";
import { createClient } from "@/lib/supabase/client";

export const dynamic = "force-dynamic";

type TreflePlant = {
  id: number;
  common_name: string | null;
  scientific_name: string;
  image_url: string | null;
  family_common_name: string | null;
};

const CATEGORIES = [
  { label: "Succulents", query: "succulent" },
  { label: "Leafy plants", query: "monstera" },
  { label: "Flowering plants", query: "rose" },
  { label: "Cacti", query: "cactus" },
  { label: "Herbs", query: "basil" },
];

export default function KnowledgePage() {
  const [userName, setUserName] = useState("");
  const [query, setQuery] = useState("");
  const [plants, setPlants] = useState<TreflePlant[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState("succulent");
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      setUserName(
        data.user?.user_metadata?.full_name ||
        data.user?.email?.split("@")[0] ||
        "Plant Lover"
      );
    });
  }, []);

  async function fetchPlants(q: string) {
    setLoading(true);
    const res = await fetch(`/api/trefle/plants?q=${encodeURIComponent(q)}`);
    if (res.ok) {
      const data = await res.json();
      setPlants(data.data ?? []);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchPlants(activeCategory);
  }, [activeCategory]);

  function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setQuery(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (val.trim().length > 1) {
      debounceRef.current = setTimeout(() => fetchPlants(val.trim()), 500);
    } else if (val.trim().length === 0) {
      fetchPlants(activeCategory);
    }
  }

  return (
    <div className="min-h-screen bg-[#e8f0e8] px-4 pt-8 pb-32">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gray-900 flex items-center justify-center text-white font-bold text-lg">
            {userName.charAt(0).toUpperCase()}
          </div>
          <p className="font-bold text-gray-900 text-sm">{userName}</p>
        </div>
        <button className="w-12 h-12 rounded-full bg-[#3a8a3a] flex items-center justify-center text-white shadow-md">
          <Bell size={22} weight="fill" />
        </button>
      </div>

      {/* Search */}
      <div className="flex items-center gap-2 mb-5">
        <div className="flex-1 flex items-center gap-2 bg-white rounded-full px-4 py-3 shadow-sm">
          <MagnifyingGlass size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search plants..."
            value={query}
            onChange={handleSearch}
            className="flex-1 bg-transparent text-sm outline-none text-gray-700 placeholder:text-gray-400"
          />
        </div>
        <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm">
          <Funnel size={20} className="text-gray-500" />
        </button>
      </div>

      {/* Title */}
      <h1 className="text-4xl font-black text-gray-900 mb-4">Knowledge hub</h1>

      {/* Category pills */}
      {!query && (
        <div className="flex gap-2 overflow-x-auto pb-3 mb-4 snap-x">
          {CATEGORIES.map(({ label, query: q }) => (
            <button
              key={q}
              onClick={() => setActiveCategory(q)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-colors snap-start ${
                activeCategory === q
                  ? "bg-[#3a8a3a] text-white"
                  : "bg-white text-gray-700"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {/* Plants list */}
      {loading ? (
        <div className="flex flex-col gap-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="rounded-2xl overflow-hidden bg-white/50 h-44 animate-pulse" />
          ))}
        </div>
      ) : plants.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-8">No plants found.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {plants.map(plant => (
            <Link key={plant.id} href={`/plants/${plant.id}`} className="block">
              <div className="rounded-2xl overflow-hidden shadow-sm bg-white">
                <div className="relative w-full h-44">
                  {plant.image_url ? (
                    <Image
                      src={plant.image_url}
                      alt={plant.common_name || plant.scientific_name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#e8f0e8] flex items-center justify-center text-[#3a8a3a] opacity-30">
                      <span className="text-4xl">🌿</span>
                    </div>
                  )}
                </div>
                <div className="px-3 py-2">
                  <p className="font-bold text-gray-900 text-base">
                    {plant.common_name || plant.scientific_name}
                  </p>
                  {plant.family_common_name && (
                    <p className="text-xs text-gray-400">{plant.family_common_name}</p>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      <BottomNav />
    </div>
  );
}
