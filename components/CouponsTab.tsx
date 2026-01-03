interface CouponsTabProps {
  isSignedIn: boolean;
  showSuccessMessage: (message: string) => void;
}

const sitewideCoupons = [
  {
    code: 'LONGSTAY',
    value: '₹1,500',
    description: '15% off when you book for 5 days or more and 20% off when you book for 30 days or more.',
  },
  {
    code: 'EARLYBIRD',
    value: '₹3,000',
    description: '15% off when you book for 5 days or more and 20% off when you book for 30 days or more.',
  },
  {
    code: 'RUSHDEAL',
    value: 'Flat 10%',
    description: '15% off when you book for 5 days or more and 20% off when you book for 30 days or more.',
  }
];

export default function CouponsTab({ isSignedIn, showSuccessMessage }: CouponsTabProps) {
  const handleCopy = (code: string) => {
    showSuccessMessage(`Coupon ${code} copied to clipboard!`);
  };

  const handleReadMore = (code: string) => {
    showSuccessMessage(`Reading more about ${code} coupon`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Sitewide coupons:</h2>
        <div className="space-y-4">
          {sitewideCoupons.map((coupon) => (
            <div 
              key={coupon.code} 
              className="flex border border-gray-200 rounded-lg overflow-hidden shadow-sm coupon-card-bg"
            >
              <div className="coupon-strip w-16 flex items-center justify-center">
                <span className="text-white text-xs font-bold transform -rotate-90 whitespace-nowrap">
                  {coupon.value}
                </span>
              </div>
              <div className="flex-1 p-4 coupon-card-bg">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-bold text-gray-900">{coupon.code}</h3>
                  <button
                    onClick={() => handleCopy(coupon.code)}
                    className="flex items-center gap-1 text-orange-500 text-sm font-medium hover:text-orange-600 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Copy
                  </button>
                </div>
                <p className="text-sm text-gray-600 mb-2">{coupon.description}</p>
                <button
                  onClick={() => handleReadMore(coupon.code)}
                  className="text-orange-500 text-sm font-medium hover:underline"
                >
                  Read more
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isSignedIn && (
        <>
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Bonus gift cards:</h2>
            <div className="border border-gray-200 rounded-lg p-4">
              <p className="text-gray-700 mb-3">Assured vouchers up to ₹1000+ of trending brands</p>
              <div className="flex gap-2 mb-4">
                <div className="bg-orange-100 border border-orange-300 rounded p-3 text-center">
                  <div className="text-xs text-gray-600 mb-1">Gift card</div>
                  <div className="font-bold text-orange-600">₹400</div>
                </div>
                <div className="bg-blue-100 border border-blue-300 rounded p-3 text-center">
                  <div className="text-xs text-gray-600 mb-1">Gift card</div>
                  <div className="font-bold text-blue-600">₹500</div>
                </div>
              </div>
              <button
                onClick={() => showSuccessMessage('Gift cards claimed successfully!')}
                className="w-full bg-amber-800 text-white font-semibold py-2 px-4 rounded hover:bg-amber-900 transition-colors"
              >
                Claim gift cards »
              </button>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment offers:</h2>
            <div className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center">
                  <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-gray-700">Save more on your bookings upto 15% Off on select payment methods</p>
              </div>
            </div>
            <button
              onClick={() => showSuccessMessage('Payment offers unlocked!')}
              className="w-full mt-4 bg-amber-800 text-white font-semibold py-2 px-4 rounded hover:bg-amber-900 transition-colors"
            >
              Unlock offers »
            </button>
          </div>
        </>
      )}
    </div>
  );
}
