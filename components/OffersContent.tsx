'use client';

import { useState } from 'react';
import CouponsTab from './CouponsTab';
import GiftcardsTab from './GiftcardsTab';
import PaymentOffersTab from './PaymentOffersTab';

interface OffersContentProps {
  isSignedIn: boolean;
  activeTab: 'coupons' | 'giftcards' | 'payment';
  setActiveTab: (tab: 'coupons' | 'giftcards' | 'payment') => void;
  setIsSignedIn: (value: boolean) => void;
}

export default function OffersContent({ 
  isSignedIn, 
  activeTab, 
  setActiveTab, 
  setIsSignedIn 
}: OffersContentProps) {
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSuccess = (message: string) => {
    setSuccessMessage(message);
    setTimeout(() => {
      setSuccessMessage(null);
    }, 3000);
  };

  const handleSignIn = () => {
    setIsSignedIn(true);
    handleSuccess('Successfully signed in!');
  };

  const tabs = [
    { id: 'coupons', label: 'Coupons' },
    { id: 'giftcards', label: 'Giftcards' },
    { id: 'payment', label: 'Payment Offers' }
  ];

  const getSubtitle = () => {
    return isSignedIn 
      ? 'Book directly with us to get exclusive benefits'
      : 'Sign in to unlock exclusive additional rewards';
  };

  return (
    <div className="px-4 py-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Offers</h1>
      <p className="text-gray-600 mb-6">
        {getSubtitle()}
      </p>

      {!isSignedIn && (
        <button
          onClick={handleSignIn}
          className="w-full bg-amber-800 text-white font-semibold py-3 px-6 rounded-lg mb-6 hover:bg-amber-900 transition-colors"
        >
          Sign in
        </button>
      )}

      <div className="flex border-b border-gray-200 mb-6">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as 'coupons' | 'giftcards' | 'payment')}
              className={`px-4 py-3 font-medium text-sm ${
                isActive
                  ? 'text-orange-500 border-b-2 border-orange-500'
                  : 'text-gray-600'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'coupons' && (
        <CouponsTab 
          isSignedIn={isSignedIn} 
          showSuccessMessage={handleSuccess} 
        />
      )}
      {activeTab === 'giftcards' && (
        <GiftcardsTab 
          isSignedIn={isSignedIn} 
          showSuccessMessage={handleSuccess} 
        />
      )}
      {activeTab === 'payment' && (
        <PaymentOffersTab 
          isSignedIn={isSignedIn} 
          showSuccessMessage={handleSuccess} 
        />
      )}

      {successMessage && (
        <div className="fixed bottom-24 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in max-w-sm mx-auto">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>{successMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
}
