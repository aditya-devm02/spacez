export default function Header() {
  return (
    <header className="sticky top-0 z-10 bg-white border-b border-gray-200">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <svg 
            className="w-7 h-7" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="#8B4513" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            <path 
              d="M3 12l1.5-1.5m0 0l6.5-6.5 6.5 6.5M4.5 10.5v9.5" 
              opacity="0.6" 
            />
          </svg>
          <div 
            className="text-2xl font-bold" 
            style={{ color: '#8B4513', fontFamily: 'serif' }}
          >
            SPACEZ
          </div>
        </div>
        <button className="p-2">
          <svg 
            className="w-6 h-6 text-gray-800" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            strokeWidth={2.5}
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              d="M4 6h16M4 12h16M4 18h16" 
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
