"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { DEFAULT_FILTERS, filterHref, readFilters } from "@/lib/filters";

export function SearchBar() {
  const path = usePathname();
  const router = useRouter();
  const params = useSearchParams();
  const onHome = path === "/";
  const [draft,setDraft] = useState("");
  const query = onHome ? params.get("q") ?? "" : draft;
  function search(value: string) {
    if (!onHome) {setDraft(value);return;}
    const current = readFilters(new URLSearchParams(window.location.search));
    window.history.replaceState(null, "", filterHref({...current, query:value}));
  }
  return <form role="search" onSubmit={e=>{e.preventDefault(); if(!onHome)router.push(filterHref({...DEFAULT_FILTERS,query:draft}));}} className="flex items-center gap-3 rounded-lg border border-blue-300/70 px-4 py-3">
    <button aria-label="Submit search" type="submit"><Search className="size-5" /></button>
    <input type="search" aria-label="Search products" placeholder="Search for products..." value={query} onChange={e=>search(e.target.value)} className="w-full min-w-0 bg-transparent text-sm placeholder:text-white/90" />
  </form>;
}
