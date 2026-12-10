import Link from "next/link";
import { Suspense } from "react";
import { UserRound } from "lucide-react";
import { CartLink } from "./CartLink";
import { SearchBar } from "./SearchBar";

export function Header() {
  return (
    <header className="bg-shop-blue text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-10 lg:flex-nowrap">
        <Link href="/" className="text-3xl font-bold tracking-tight">Logo</Link>
        <div className="order-last w-full lg:order-none lg:max-w-xl">
          <Suspense fallback={<div className="h-12 rounded-lg border border-blue-300/70"/>}><SearchBar/></Suspense>
        </div>
        <div className="flex shrink-0 items-center gap-3"><CartLink/><span aria-label="Guest profile" title="Guest profile" className="flex size-10 items-center justify-center rounded-full bg-white/15"><UserRound size={21}/></span></div>
      </div>
    </header>
  );
}
