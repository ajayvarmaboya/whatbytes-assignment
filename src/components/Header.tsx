import Link from "next/link";

export function Header() {
  return (
    <header className="bg-shop-blue text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-10 lg:flex-nowrap">
        <Link href="/" className="text-3xl font-bold tracking-tight">Logo</Link>
        <div className="order-last w-full lg:order-none lg:max-w-xl">
          <form action="/" className="flex items-center gap-2 rounded-lg border border-blue-300/70 px-4 py-3">
            <span aria-hidden="true">⌕</span>
            <input name="q" type="search" aria-label="Search products" placeholder="Search for products..." className="w-full bg-transparent text-sm placeholder:text-white/90" />
          </form>
        </div>
        <Link href="/cart" className="rounded-lg bg-shop-dark px-5 py-3 text-sm font-semibold">Cart</Link>
      </div>
    </header>
  );
}
