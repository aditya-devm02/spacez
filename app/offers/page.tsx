'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import OffersContent from '@/components/OffersContent';

export default function OffersPage() {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<'coupons' | 'giftcards' | 'payment'>('giftcards');

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <main className="flex-1 pb-20">
        <OffersContent 
          isSignedIn={isSignedIn}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          setIsSignedIn={setIsSignedIn}
        />
      </main>
      <BottomNav isSignedIn={isSignedIn} />
    </div>
  );
}
