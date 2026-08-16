import React from 'react';

// logo 1: Máster Propio en Medicina Tropical y Salud Internacional
// Designed to look EXACTLY like the user's attached image (Teal square, white typography, hollow-circle border-bars, toucan on right, monstera on top-right)
export const MasterTropicalLogo: React.FC<{ className?: string }> = ({ className = "h-40 w-40" }) => {
  return (
    <div className={`relative select-none ${className} rounded-2xl overflow-hidden shadow-md`} style={{ aspectRatio: '1/1' }}>
      <svg viewBox="0 0 400 400" className="w-full h-full">
        {/* Solid background in the exact beautiful teal hue of the image */}
        <rect width="400" height="400" fill="#069c97" />

        {/* Decorative Monstera leaf in top-right corner, crossing the margin line */}
        <g transform="translate(260, -10) scale(1.3)" opacity="0.9">
          {/* Main Leaf body in medium forest green */}
          <path 
            d="M 50 15 C 20 15, 5 35, 10 70 C 15 92, 42 102, 50 102 C 58 102, 85 92, 90 70 C 95 35, 80 15, 50 15 Z" 
            fill="#017b70" 
          />
          {/* Spine vein */}
          <path d="M 50 15 L 50 102" stroke="#069c97" strokeWidth="2.5" />
          {/* Leaf slits/indentations drawn with the background color to mask out holes */}
          <path d="M 45 35 Q 22 24, 0 28" stroke="#069c97" strokeWidth="3.5" fill="none" />
          <path d="M 45 52 Q 18 45, -2 58" stroke="#069c97" strokeWidth="3.5" fill="none" />
          <path d="M 45 68 Q 22 68, 5 84" stroke="#069c97" strokeWidth="3.5" fill="none" />
          <path d="M 55 35 Q 78 24, 100 28" stroke="#069c97" strokeWidth="3.5" fill="none" />
          <path d="M 55 52 Q 82 45, 102 58" stroke="#069c97" strokeWidth="3.5" fill="none" />
          <path d="M 55 68 Q 78 68, 95 84" stroke="#069c97" strokeWidth="3.5" fill="none" />
        </g>

        {/* Top decorative line framed with open/hollow circles at ends */}
        <line x1="56" y1="65" x2="344" y2="65" stroke="white" strokeWidth="2.5" opacity="0.8" />
        <circle cx="50" cy="65" r="6" stroke="white" strokeWidth="2.5" fill="none" />
        <circle cx="350" cy="65" r="6" stroke="white" strokeWidth="2.5" fill="none" />

        {/* Bottom decorative line framed with open/hollow circles at ends */}
        <line x1="56" y1="335" x2="344" y2="335" stroke="white" strokeWidth="2.5" opacity="0.8" />
        <circle cx="50" cy="335" r="6" stroke="white" strokeWidth="2.5" fill="none" />
        <circle cx="350" cy="335" r="6" stroke="white" strokeWidth="2.5" fill="none" />

        {/* Text Block matching precisely layout & labels of image */}
        <g transform="translate(54, 0)">
          {/* "Máster propio en" in elegant regular weight */}
          <text 
            x="0" 
            y="136" 
            fontFamily="system-ui, -apple-system, sans-serif" 
            fontSize="21" 
            fontWeight="500" 
            fill="white" 
            opacity="0.95"
            letterSpacing="0.2"
          >
            Máster propio en
          </text>

          {/* Bold, prominent medical blocks representing specialization */}
          <text 
            x="0" 
            y="180" 
            fontFamily="system-ui, -apple-system, sans-serif" 
            fontSize="38" 
            fontWeight="800" 
            fill="white"
            letterSpacing="-0.5"
          >
            Medicina
          </text>
          <text 
            x="0" 
            y="223" 
            fontFamily="system-ui, -apple-system, sans-serif" 
            fontSize="38" 
            fontWeight="800" 
            fill="white"
            letterSpacing="-0.5"
          >
            Tropical
          </text>
          <text 
            x="0" 
            y="266" 
            fontFamily="system-ui, -apple-system, sans-serif" 
            fontSize="38" 
            fontWeight="800" 
            fill="white"
            letterSpacing="-0.5"
          >
            y Salud
          </text>
          <text 
            x="0" 
            y="309" 
            fontFamily="system-ui, -apple-system, sans-serif" 
            fontSize="38" 
            fontWeight="800" 
            fill="white"
            letterSpacing="-0.5"
          >
            Internacional
          </text>
        </g>

        {/* Stylized graphic illustration of the sitting Toucan from the image */}
        <g transform="translate(242, 160) scale(1.1)">
          {/* Toucan body (black / charcoal) */}
          <path 
            d="M 35 30 L 35 68 C 30 73, 22 75, 12 70 C 15 50, 18 35, 25 30 Z" 
            fill="#2c3539" 
          />
          {/* Toucan tail and wing detail */}
          <path 
            d="M 28 40 C 26 50, 24 60, 24 72 C 29 70, 32 65, 33 55 Z" 
            fill="#1c2327" 
          />
          {/* Toucan head back */}
          <circle cx="35" cy="30" r="12" fill="#2c3539" />
          
          {/* Large white throat / facial profile patch */}
          <path 
            d="M 35 18 C 29 18, 25 24, 25 31 C 25 38, 29 44, 35 44 C 36 38, 37 28, 35 18 Z" 
            fill="#ffffff" 
          />

          {/* Eye with subtle blue iris detail as in image */}
          <circle cx="31" cy="27" r="4.5" fill="#52b3b7" opacity="0.6" />
          <circle cx="31" cy="27" r="2.5" fill="#1a202c" />

          {/* Beak profile (Massive, color segmented: Top is yellow, bottom/inner is orange, with a black tip) */}
          {/* Top orange/yellow body */}
          <path 
            d="M 25 21 C 20 18, -4 18, -12 25 C -5 32, 10 32, 25 31 Z" 
            fill="#fae014" 
          />
          {/* Bottom orange lower curve */}
          <path 
            d="M 25 31 C 12 32, -2 32, -8 28 C -3 36, 12 36, 25 32 Z" 
            fill="#f6931d" 
          />
          {/* Tiny dark gray terminal cap */}
          <path 
            d="M -12 25 C -10 26, -9 27, -8 28 C -10 28, -12 27, -12 25 Z" 
            fill="#2c3539" 
          />
        </g>
      </svg>
    </div>
  );
};

// logo 2: Universidad Autónoma de Madrid
// Designed to match the attached official logo (UAM green letters, blue flag ornament sitting precisely above 'A', Serif blue subtexts)
export const UAMLogo: React.FC<{ className?: string }> = ({ className = "h-20 w-auto" }) => {
  return (
    <div className={`flex items-center justify-center p-2 bg-white ${className}`}>
      <svg viewBox="0 0 540 280" className="w-full h-full max-h-[140px]" style={{ minHeight: '80px' }}>
        {/* Letters U-A-M in UAM's official forest/moss green (#46712a) */}
        <g fill="#46712a" stroke="none">
          {/* Letter "U" */}
          <path d="M 50,55 L 82,55 L 82,120 C 82,142 108,142 108,120 L 108,55 L 140,55 L 140,120 C 140,172 50,172 50,120 Z" />
          
          {/* Letter "A" (Slanted, asymmetrical steps with wide bold right leg) */}
          <path d="M 180,55 L 210,55 L 255,170 L 218,170 L 211,148 L 179,148 L 168,170 L 145,170 Z" />
          {/* A's internal triangle hole */}
          <polygon points="195,73 206,128 184,128" fill="white" />

          {/* Letter "M" */}
          <path d="M 265,55 L 298,55 L 315,115 L 332,55 L 365,55 L 365,170 L 340,170 L 340,90 L 324,150 L 306,150 L 290,90 L 290,170 L 265,170 Z" />
        </g>

        {/* Famous tilted blue trapezoidal Flag/Logo of UAM sitting right as a crown above letter A's peak */}
        <polygon points="208,44 246,30 241,5 204,18" fill="#0179c1" />

        {/* Serif-style description underneath in the classical blue hue (#0179c1) */}
        <text 
          x="208" 
          y="218" 
          fontFamily="Georgia, Times New Roman, serif" 
          fontSize="26" 
          fill="#0179c1" 
          fontWeight="semibold" 
          textAnchor="middle"
          letterSpacing="0.2"
        >
          Universidad Autónoma
        </text>
        <text 
          x="208" 
          y="252" 
          fontFamily="Georgia, Times New Roman, serif" 
          fontSize="26" 
          fill="#0179c1" 
          fontWeight="semibold" 
          textAnchor="middle"
          letterSpacing="0.2"
        >
          de Madrid
        </text>
      </svg>
    </div>
  );
};

// logo 3: GIANT (Grupo de trabajo de Inteligencia Artificial y Nuevas Tecnologías - SEIMC)
// Re-engineered to exactly mirror the user's attachment (Slanted teal synaptic microbe/bacteria on left, GIANT text with orange 'G' and teal 'IANT' on right, with SEIMC separator bar)
export const GIANTLogo: React.FC<{ className?: string }> = ({ className = "h-20 w-auto" }) => {
  return (
    <div className={`flex items-center justify-center bg-white p-2 border border-slate-100 rounded-2xl shadow-xs ${className}`}>
      <svg viewBox="0 0 520 220" className="w-full h-full max-h-[145px]" style={{ minHeight: '80px' }}>
        {/* Synaptic bacteriam/microbe silhouette in teal green (#037d82) on Left */}
        <g transform="translate(10, 10)">
          {/* Main cell capsule path */}
          <path 
            d="M 65,45 C 50,45 35,65 40,95 C 45,125 55,145 85,155 C 115,165 145,150 140,110 C 135,70 100,45 65,45 Z" 
            fill="none" 
            stroke="#037d82" 
            strokeWidth="7" 
            strokeLinecap="round"
          />

          {/* Multi-node flagella / pili extending around with spheres as terminals */}
          {/* Pili 1 */}
          <line x1="40" y1="70" x2="22" y2="62" stroke="#037d82" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="22" cy="62" r="5" fill="#037d82" />
          {/* Pili 2 */}
          <line x1="40" y1="95" x2="18" y2="95" stroke="#037d82" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="18" cy="95" r="5" fill="#037d82" />
          {/* Pili 3 */}
          <line x1="45" y1="120" x2="22" y2="128" stroke="#037d82" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="22" cy="128" r="5" fill="#037d82" />
          {/* Pili 4 */}
          <line x1="58" y1="140" x2="42" y2="158" stroke="#037d82" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="42" cy="158" r="5" fill="#037d82" />
          {/* Pili 5 */}
          <line x1="80" y1="155" x2="78" y2="178" stroke="#037d82" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="78" cy="178" r="5" fill="#037d82" />
          {/* Pili 6 */}
          <line x1="105" y1="155" x2="112" y2="178" stroke="#037d82" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="112" cy="178" r="5" fill="#037d82" />
          {/* Pili 7 */}
          <line x1="130" y1="145" x2="148" y2="158" stroke="#037d82" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="148" cy="158" r="5" fill="#037d82" />
          {/* Pili 8 */}
          <line x1="140" y1="120" x2="162" y2="123" stroke="#037d82" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="162" cy="123" r="5" fill="#037d82" />
          {/* Pili 9 */}
          <line x1="140" y1="95" x2="162" y2="92" stroke="#037d82" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="162" cy="92" r="5" fill="#037d82" />
          {/* Pili 10 */}
          <line x1="132" y1="70" x2="148" y2="52" stroke="#037d82" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="148" cy="52" r="5" fill="#037d82" />
          {/* Pili 11 */}
          <line x1="112" y1="52" x2="118" y2="30" stroke="#037d82" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="118" cy="30" r="5" fill="#037d82" />
          {/* Pili 12 */}
          <line x1="85" y1="46" x2="82" y2="24" stroke="#037d82" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="82" cy="24" r="5" fill="#037d82" />

          {/* Synapses Neural Core Connections inside */}
          <line x1="70" y1="75" x2="105" y2="80" stroke="#037d82" strokeWidth="2.5" opacity="0.6" />
          <line x1="70" y1="75" x2="80" y2="115" stroke="#037d82" strokeWidth="2.5" opacity="0.6" />
          <line x1="105" y1="80" x2="80" y2="115" stroke="#037d82" strokeWidth="2.5" opacity="0.6" />
          <line x1="105" y1="80" x2="115" y2="120" stroke="#037d82" strokeWidth="2.5" opacity="0.6" />
          <line x1="80" y1="115" x2="115" y2="120" stroke="#037d82" strokeWidth="2.5" opacity="0.6" />
          <line x1="80" y1="115" x2="100" y2="140" stroke="#037d82" strokeWidth="2.5" opacity="0.6" />
          <line x1="115" y1="120" x2="100" y2="140" stroke="#037d82" strokeWidth="2.5" opacity="0.6" />

          {/* Node dots (Some orange, some teal representing data inputs) */}
          <circle cx="70" cy="75" r="6.5" fill="#e85a21" />
          <circle cx="105" cy="80" r="6.5" fill="#037d82" />
          <circle cx="80" cy="115" r="6.5" fill="#037d82" />
          <circle cx="115" cy="120" r="6.5" fill="#e85a21" />
          <circle cx="100" cy="140" r="5" fill="#037d82" />
        </g>

        {/* Text Area: Bold brand letters GIANT with exact color mapping */}
        <text 
          x="190" 
          y="105" 
          fontFamily="system-ui, -apple-system, sans-serif" 
          fontSize="95" 
          fontWeight="900" 
          letterSpacing="-1.5"
        >
          <tspan fill="#e85a21">G</tspan>
          <tspan fill="#037d82">IANT</tspan>
        </text>

        {/* Multi-line scientific labels under GIANT */}
        <text 
          x="195" 
          y="142" 
          fontFamily="system-ui, -apple-system, sans-serif" 
          fontSize="15.5" 
          fontWeight="bold" 
          fill="#2d3748"
        >
          Grupo de trabajo de Inteligencia
        </text>
        <text 
          x="195" 
          y="165" 
          fontFamily="system-ui, -apple-system, sans-serif" 
          fontSize="15.5" 
          fontWeight="bold" 
          fill="#2d3748"
        >
          Artificial y Nuevas Tecnologías
        </text>

        {/* SEIMC Separator bars */}
        <line x1="195" y1="198" x2="285" y2="198" stroke="#a0aec0" strokeWidth="1.5" />
        <text 
          x="295" 
          y="204" 
          fontFamily="system-ui, -apple-system, sans-serif" 
          fontSize="17" 
          fontWeight="800" 
          fill="#4a5568"
        >
          SEIMC
        </text>
        <line x1="360" y1="198" x2="455" y2="198" stroke="#a0aec0" strokeWidth="1.5" />
      </svg>
    </div>
  );
};

// Unified joint institutional affiliations bar/block
export const InstitutionalAffiliationBar: React.FC = () => {
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center justify-center">
        {/* Logos container */}
        <div className="flex justify-center transition-transform hover:scale-102 duration-300">
          <MasterTropicalLogo className="h-44 w-full max-w-[210px]" />
        </div>
        <div className="flex justify-center bg-white p-2 rounded-xl border border-slate-205 shadow-xs transition-transform hover:scale-102 duration-300">
          <UAMLogo className="w-full max-w-[200px]" />
        </div>
        <div className="flex justify-center bg-white p-2 rounded-xl border border-slate-205 shadow-xs transition-transform hover:scale-102 duration-300">
          <GIANTLogo className="w-full max-w-[210px]" />
        </div>
      </div>
    </div>
  );
};
