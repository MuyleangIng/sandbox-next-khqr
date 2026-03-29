'use client';

import { KhqrCheckout } from 'koma-khqr/react';

interface CheckoutCardProps {
  id: string;
  name: string;
  desc: string;
  price: string;
  currency: 'USD' | 'KHR';
  emoji: string;
  merchantId: string;
}

export default function CheckoutCard({ id, name, desc, price, currency, emoji, merchantId }: CheckoutCardProps) {
  return (
    <section className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5">
      <div className="flex justify-between items-start gap-4 mb-4">
        <div className="flex gap-3 items-start">
          <span className="text-3xl leading-none">{emoji}</span>
          <div>
            <h2 className="font-semibold text-base">{name}</h2>
            <p className="text-slate-500 text-sm">{desc}</p>
            <p className="text-slate-400 text-xs mt-1">SKU: {id}</p>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-xl font-bold">${price}</div>
          <div className="text-xs text-slate-500">{currency}</div>
        </div>
      </div>

      <KhqrCheckout
        amount={price}
        currency={currency}
        productId={id}
        productName={name}
        merchantId={merchantId}
      />
    </section>
  );
}
