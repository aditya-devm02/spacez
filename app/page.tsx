import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <main className="flex flex-col items-center gap-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900">SPACEZ</h1>
        <p className="text-lg text-gray-600">Welcome to SPACEZ Offers</p>
        <Link
          href="/offers"
          className="bg-amber-800 text-white font-semibold py-3 px-8 rounded-lg hover:bg-amber-900 transition-colors"
        >
          View Offers
        </Link>
      </main>
    </div>
  );
}
