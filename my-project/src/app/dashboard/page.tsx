import Link from "next/link";
import Image from "next/image";
import SearchBar from "@/components/SearchBar";
import { Bell, Thermometer, SunDim, Leaf, Plus } from "@phosphor-icons/react/dist/ssr";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

type UserPlant = {
  id: string;
  trefle_id: number;
  name: string;
  image_url: string | null;
  date_added: string;
  watering_days: number;
  last_watered: string | null;
};

function daysSince(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: plants } = await supabase
    .from("user_plants")
    .select("*")
    .order("date_added", { ascending: false })
    .limit(6);

  const userName = user?.user_metadata?.full_name || user?.email?.split("@")[0] || "Plant Lover";
  const plantList: UserPlant[] = plants ?? [];
  const featured = plantList[0] ?? null;

  return (
    <div className="px-4 pt-8 pb-32">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gray-900 flex items-center justify-center text-white font-bold text-lg">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-xs text-gray-500">Welcome Back,</p>
            <p className="font-bold text-gray-900 text-sm">{userName}</p>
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
      {featured ? (
        <Link href={`/plants/${featured.trefle_id}`}>
          <div className="bg-[#dde9dd] rounded-3xl p-4 flex items-center gap-4 mb-6">
            <div className="w-32 h-28 relative shrink-0">
              {featured.image_url ? (
                <Image
                  src={featured.image_url}
                  alt={featured.name}
                  fill
                  className="object-contain drop-shadow-md"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Leaf size={48} className="text-[#3a8a3a] opacity-40" />
                </div>
              )}
            </div>
            <div className="flex-1 flex flex-col gap-2">
              <div>
                <p className="font-bold text-gray-900 text-base">{featured.name}</p>
                <p className="text-xs text-gray-500">
                  Planted: {daysSince(featured.date_added)} days ago
                </p>
              </div>
              <div className="bg-white rounded-xl px-3 py-2 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#3a8a3a] flex items-center justify-center">
                  <Thermometer size={16} weight="fill" className="text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 leading-none">Watering</p>
                  <p className="text-sm font-bold text-[#3a8a3a]">
                    every {featured.watering_days}d
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-xl px-3 py-2 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                  <SunDim size={16} className="text-gray-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 leading-none">Last watered</p>
                  <p className="text-sm font-bold text-gray-800">
                    {featured.last_watered
                      ? `${daysSince(featured.last_watered)}d ago`
                      : "Not yet"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Link>
      ) : (
        <Link href="/knowledge">
          <div className="bg-[#dde9dd] rounded-3xl p-6 flex flex-col items-center gap-3 mb-6 text-center">
            <div className="w-16 h-16 rounded-full bg-[#3a8a3a]/10 flex items-center justify-center">
              <Leaf size={32} className="text-[#3a8a3a]" />
            </div>
            <p className="font-bold text-gray-800">No plants yet</p>
            <p className="text-sm text-gray-500">
              Browse the Knowledge Hub to add your first plant
            </p>
          </div>
        </Link>
      )}

      {/* Your plants */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-bold text-gray-900 text-lg">
          Your plants ({plantList.length})
        </h2>
        <Link href="/my-plants">
          <div className="w-8 h-8 rounded-full bg-[#3a8a3a] flex items-center justify-center">
            <Plus size={16} weight="bold" className="text-white" />
          </div>
        </Link>
      </div>

      {plantList.length > 0 ? (
        <div className="grid grid-cols-2 gap-3">
          {plantList.map((plant) => (
            <Link key={plant.id} href={`/plants/${plant.trefle_id}`}>
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-sm p-4 flex flex-col items-center">
                {plant.image_url ? (
                  <Image
                    src={plant.image_url}
                    alt={plant.name}
                    width={100}
                    height={100}
                    className="object-contain drop-shadow-md"
                  />
                ) : (
                  <div className="w-24 h-24 flex items-center justify-center">
                    <Leaf size={48} className="text-[#3a8a3a] opacity-30" />
                  </div>
                )}
                <p className="mt-2 text-sm font-semibold text-gray-800 text-center">
                  {plant.name}
                </p>
                <div className="absolute bottom-3 right-3 w-8 h-8 rounded-lg bg-[#3a8a3a] flex items-center justify-center">
                  <Leaf size={16} weight="fill" className="text-white" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-400 text-center py-6">
          Add plants from the Knowledge Hub
        </p>
      )}
    </div>
  );
}
