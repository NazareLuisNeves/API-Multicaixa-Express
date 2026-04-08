"use client"

export function BankCard() {
  return (
    <div 
      className="relative w-full rounded-xl p-5 text-white overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0099B8 0%, #00B4D8 50%, #48CAE4 100%)',
        aspectRatio: '1.6/1',
        maxWidth: '340px'
      }}
    >
      {/* Semi-transparent overlay circle */}
      <div 
        className="absolute -right-16 -bottom-16 w-48 h-48 rounded-full"
        style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
      />
      
      {/* Bank Logo */}
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center">
              <span className="text-xs font-bold">O</span>
            </div>
            <span className="text-xl font-bold tracking-wide">ATLANTICO</span>
          </div>
          <p className="text-xs opacity-90">BANCO MILLENNIUM ATLANTICO</p>
        </div>
        
        {/* Debito logo */}
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 flex items-center justify-center">
            <svg width="36" height="36" viewBox="0 0 100 100" fill="none">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                <g key={i} transform={`rotate(${angle} 50 50)`}>
                  <ellipse
                    cx="50"
                    cy="28"
                    rx="6"
                    ry="12"
                    fill={i % 2 === 0 ? "#C41E3A" : "#F6921E"}
                  />
                </g>
              ))}
              <circle cx="50" cy="50" r="10" fill="white" />
              <circle cx="50" cy="50" r="6" fill="#F6921E" />
            </svg>
          </div>
          <span className="text-[10px] font-medium">Débito</span>
        </div>
      </div>
      
      {/* Chip */}
      <div className="mt-4 mb-4">
        <div 
          className="w-10 h-8 rounded"
          style={{
            background: 'linear-gradient(135deg, #D4AF37 0%, #C0C0C0 50%, #D4AF37 100%)'
          }}
        >
          <div className="w-full h-full grid grid-cols-3 gap-px p-1">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-gray-400/30 rounded-sm" />
            ))}
          </div>
        </div>
      </div>
      
      {/* Card Number */}
      <p className="text-lg font-mono tracking-wider mb-3">
        5002 94******007 0
      </p>
      
      {/* Valid Thru */}
      <div className="flex items-center gap-2">
        <div className="text-[8px] leading-tight opacity-80">
          <p>VÁLIDO ATÉ</p>
          <p>VALID THRU</p>
        </div>
        <span className="text-lg font-medium">12/27</span>
      </div>
    </div>
  )
}
