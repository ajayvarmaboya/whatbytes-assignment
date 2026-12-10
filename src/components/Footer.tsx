import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto bg-shop-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-8 sm:grid-cols-3 sm:px-10">
        <section>
          <h2 className="mb-4 text-lg font-bold">Filters</h2>
          <nav aria-label="Footer categories" className="flex flex-wrap gap-4 text-sm">
            <Link href="/">All</Link><Link href="/?category=electronics">Electronics</Link><Link href="/?category=clothing">Clothing</Link><Link href="/?category=home">Home</Link>
          </nav>
          <p className="mt-8 text-sm text-blue-100">© 2026 Logo. All rights reserved.</p>
        </section>
        <section id="about">
          <h2 className="mb-4 text-lg font-bold">About Us</h2>
          <p className="text-sm leading-relaxed text-blue-100">A demo storefront for everyday essentials.</p>
          <p className="mt-3 text-sm text-blue-100">Frontend developer assignment.</p>
        </section>
        <section>
          <h2 className="mb-4 text-lg font-bold">Follow Us</h2>
          <div className="flex gap-3 text-sm" aria-label="Social media icons (demo)">
            {["f", "𝕏", "◎"].map((symbol) => <span key={symbol} aria-hidden="true" className="flex size-9 items-center justify-center rounded-full bg-shop-blue text-xl font-bold">{symbol}</span>)}
          </div>
        </section>
      </div>
    </footer>
  );
}
