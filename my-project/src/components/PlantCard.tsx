import Link from "next/link";
import Image from "next/image";
import { Leaf } from "@phosphor-icons/react/dist/ssr";

interface PlantCardProps {
  id: string;
  name: string;
  imageUrl: string;
}

export default function PlantCard({ id, name, imageUrl }: PlantCardProps) {
  return (
    <Link href={`/plants/${id}`} className="block">
      <div className="relative bg-white rounded-3xl overflow-hidden shadow-sm aspect-square flex flex-col items-center justify-center p-4">
        <Image
          src={imageUrl}
          alt={name}
          width={140}
          height={140}
          className="object-contain drop-shadow-md"
        />
        <p className="mt-2 text-sm font-semibold text-gray-800 text-center">{name}</p>
        <div className="absolute bottom-3 right-3 w-8 h-8 rounded-lg bg-[#3a8a3a] flex items-center justify-center">
          <Leaf size={16} weight="fill" className="text-white" />
        </div>
      </div>
    </Link>
  );
}
