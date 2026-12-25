import Link from "next/link";

import { APP_NAME } from "@/lib/brand";

const areas = [
  { href: "/rider", label: "Rider" },
  { href: "/driver", label: "Driver" },
  { href: "/dashboard", label: "Operator dashboard" },
];

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6">
      <h1 className="text-2xl font-semibold">{APP_NAME}</h1>
      <nav className="flex gap-4 text-sm underline underline-offset-4">
        {areas.map((area) => (
          <Link key={area.href} href={area.href}>
            {area.label}
          </Link>
        ))}
      </nav>
    </main>
  );
}
