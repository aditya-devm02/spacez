interface PaymentOffersTabProps {
  isSignedIn: boolean;
  showSuccessMessage: (message: string) => void;
}

export default function PaymentOffersTab({ isSignedIn, showSuccessMessage }: PaymentOffersTabProps) {
  return (
    <div className="space-y-6">
      {isSignedIn && (
        <div>
          <div className="flex border border-gray-200 rounded-lg overflow-hidden shadow-sm mb-4">
            <div className="bg-black w-16 flex items-center justify-center">
              <span className="text-white text-xs font-bold transform -rotate-90 whitespace-nowrap">
                ₹1000
              </span>
            </div>
            <div className="flex-1 p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                    <span className="text-xs font-bold">H</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">HAMMER</h3>
                </div>
                <button
                  onClick={() => showSuccessMessage('HAMMER gift voucher collected!')}
                  className="bg-amber-800 text-white px-4 py-1 rounded text-sm font-medium hover:bg-amber-900 transition-colors"
                >
                  Collect
                </button>
              </div>
              <p className="text-sm text-gray-600 mb-2">Get this gift voucher on booking above ₹1500</p>
              <button
                onClick={() => showSuccessMessage('Reading more about HAMMER offer')}
                className="text-orange-500 text-sm font-medium hover:underline"
              >
                Read more
              </button>
            </div>
          </div>
        </div>
      )}

      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment offers:</h2>
        <div className="space-y-4">
          <div className="flex border border-gray-200 rounded-lg overflow-hidden shadow-sm">
            <div className="bg-blue-500 w-16 flex items-center justify-center">
              <span className="text-white text-xs font-bold transform -rotate-90 whitespace-nowrap">
                10% OFF
              </span>
            </div>
            <div className="flex-1 p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                    <span className="text-xs font-bold text-blue-600">HDFC</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">HDFC BANK</h3>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-2">Get 10% off on booking above ₹1500</p>
              <button
                onClick={() => showSuccessMessage('Reading more about HDFC BANK offer')}
                className="text-orange-500 text-sm font-medium hover:underline"
              >
                Read more
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
