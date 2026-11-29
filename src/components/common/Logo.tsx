import React from 'react';

export const Logo: React.FC<{ className?: string; size?: 'sm' | 'md' | 'lg' }> = ({
  className = '',
  size = 'md'
}) => {
  const iconSize = size === 'sm' ? 24 : size === 'lg' ? 40 : 32;
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <div className={`flex items-center gap-2.5 font-serif select-none ${className}`}>
      {/* Transformation Room Icon Symbol */}
      <div 
        style={{ width: iconSize, height: iconSize }}
        className="relative flex items-center justify-center rounded-xl bg-gradient-to-br from-[#4E6E58] to-[#2D4535] text-white shadow-sm ring-1 ring-[#4E6E58]/20"
      >
        <svg 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="w-5 h-5 text-[#FAF8F5]"
        >
          {/* Architectural roof and modern room silhouette */}
          <path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
          {/* Magic transformation sparkles */}
          <path d="M12 9v4" strokeWidth="2.2" stroke="#EBF1ED" />
          <path d="M10 11h4" strokeWidth="2.2" stroke="#EBF1ED" />
          <circle cx="16" cy="7" r="1" fill="#C97A58" stroke="none" />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <div className="flex items-center">
          <span className={`font-semibold tracking-tight text-stone-900 ${textSize}`}>
            RoomRevive
          </span>
          <span className={`font-bold ml-1 text-[#4E6E58] tracking-wider uppercase text-xs px-1.5 py-0.5 rounded bg-[#EBF1ED]`}>
            AI
          </span>
        </div>
        <span className="text-[10px] tracking-widest uppercase text-stone-500 font-sans mt-0.5">
          Reimagine Your Space
        </span>
      </div>
    </div>
  );
};
