import CheckoutCard from '@/components/CheckoutCard';

const PRODUCTS = [
  { id: 'ART-01', name: 'Khmer Art Print',    desc: 'Gallery-grade print on textured stock', price: '14', currency: 'USD' as const, emoji: '🖼️' },
  { id: 'TEA-01', name: 'Lemongrass Tea Box', desc: 'Twelve hand-packed tea sachets',         price: '7',  currency: 'USD' as const, emoji: '🍵' },
  { id: 'SCF-01', name: 'Silk Scarf',          desc: 'Hand-woven Khmer silk, 180 × 45 cm',    price: '25', currency: 'USD' as const, emoji: '🧣' },
];

export default async function Home() {
  const merchantId = process.env.KOMA_MERCHANT_ID ?? 'ing_muyleang@bkrt';

  return (
    <main className="max-w-xl mx-auto px-5 py-12">
      <header className="mb-8">
        <h1 className="text-2xl font-bold mb-1">KHQR Sandbox</h1>
        <p className="text-slate-500 text-sm">
          Powered by <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">koma-khqr</code>
        </p>
        {!merchantId && (
          <p className="mt-3 px-3 py-2.5 bg-red-50 border border-red-300 rounded-lg text-xs text-red-700">
            ⚠ Add <code>KOMA_API_URL</code>, <code>KOMA_MERCHANT_ID</code>, <code>KOMA_SECRET_KEY</code> to <code>.env.local</code> and restart.
          </p>
        )}
      </header>

      <div className="flex flex-col gap-4">
        {PRODUCTS.map((p) => (
          <CheckoutCard key={p.id} {...p} merchantId={merchantId} />
        ))}
      </div>
    </main>
  );
}
