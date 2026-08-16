import Link from "next/link";

export default function ProductsPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Fresho Juices</h1>

      <div className="mt-8">
        <h2 className="text-xl font-semibold">ABC Juice</h2>
        <p>250 ml — ₹150</p>

        <Link
          href="/cart"
          className="mt-4 inline-block rounded-lg bg-black px-5 py-3 text-white"
        >
          Add to Cart
        </Link>
      </div>
    </main>
  );
}