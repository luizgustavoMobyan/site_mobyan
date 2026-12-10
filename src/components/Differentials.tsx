import Image from "next/image";
import { differentials } from "@/lib/site";

export function Differentials() {
  return (
    <div className="grid gap-x-8 gap-y-8 text-left sm:grid-cols-2 lg:grid-cols-3">
      {differentials.map((d) => (
        <div key={d.title} className="border-l-2 border-[#1BB3BC] pl-4">
          <Image src={d.icon} alt="" width={56} height={56} className="mb-4 h-14 w-14" />
          <h3 className="text-lg font-bold">{d.title}</h3>
          <p className="mt-1 opacity-75">{d.text}</p>
        </div>
      ))}
    </div>
  );
}