"use client"

export function MulticaixaLogo({ size = 48, showText = true }: { size?: number; showText?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      {/* Multicaixa Flower Logo */}
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Center circle */}
        <circle cx="50" cy="50" r="12" fill="white" />
        <circle cx="50" cy="50" r="8" fill="#F6921E" />
        
        {/* Petals - 8 petals around */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
          <g key={i} transform={`rotate(${angle} 50 50)`}>
            <path
              d="M50 20 C55 28, 55 35, 50 38 C45 35, 45 28, 50 20"
              fill={i % 2 === 0 ? "#C41E3A" : "white"}
              stroke={i % 2 === 0 ? "#C41E3A" : "#C41E3A"}
              strokeWidth="1"
            />
          </g>
        ))}
      </svg>
      
      {showText && (
        <span 
          className="font-bold tracking-wide"
          style={{ 
            color: '#8B1538',
            fontSize: size * 0.6,
            fontFamily: 'system-ui, -apple-system, sans-serif',
            letterSpacing: '0.02em'
          }}
        >
          express
        </span>
      )}
    </div>
  )
}

export function MulticaixaLogoFull({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Multicaixa Flower - More detailed version */}
      <svg width="56" height="56" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outer petals */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
          <g key={i} transform={`rotate(${angle} 50 50)`}>
            <ellipse
              cx="50"
              cy="25"
              rx="8"
              ry="15"
              fill={i % 2 === 0 ? "#C41E3A" : "white"}
              stroke="#C41E3A"
              strokeWidth="1.5"
            />
          </g>
        ))}
        {/* Center */}
        <circle cx="50" cy="50" r="14" fill="white" />
        <circle cx="50" cy="50" r="9" fill="#F6921E" />
      </svg>
      
      <span 
        className="font-bold"
        style={{ 
          color: '#8B1538',
          fontSize: '32px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          letterSpacing: '0.05em'
        }}
      >
        express
      </span>
    </div>
  )
}
