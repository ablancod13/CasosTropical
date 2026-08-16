import React, { useState } from 'react';
import { Microscope, Eye, Compass, Heart, Activity, Image as ImageIcon, Sparkles, Layers } from 'lucide-react';

const ctRealImage = '/ct_abscess_real.png';
const drainageRealImage = '/abscess_drainage_real.png';

interface InteractiveStudyProps {
  id: string;
  alt?: string;
}

export const InteractiveStudy: React.FC<InteractiveStudyProps> = ({ id, alt }) => {
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);

  if (id === '/assets/hidatidosis/hidatidosis_tc_abdominal.png') {
    return (
      <div className="relative border border-slate-200 rounded-2xl bg-slate-950 p-4 select-none min-h-[440px] md:min-h-[385px] flex flex-col justify-between shadow-xl">
        <div className="flex flex-col sm:flex-row gap-2 justify-between items-start sm:items-center text-xs text-slate-400 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <Activity className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            <span className="font-mono tracking-tight text-[11px] uppercase font-bold text-white">Visualizador de Imagen PACS (TC Abdominal)</span>
          </div>
          <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950/40 px-2 py-0.5 rounded border border-indigo-900/30">ESTADIO CE2 ACTIVO</span>
        </div>

        {/* REAL TC SCAN WORKSPACE */}
        <div className="flex-1 flex flex-col md:flex-row gap-5 items-stretch justify-center p-3 relative">
          {/* Real Image Container with pulse radar on the cystic location */}
          <div className="relative rounded-xl border border-slate-800 bg-black shadow-lg h-56 w-72 md:h-60 md:w-[320px] shrink-0 self-center flex items-center justify-center overflow-hidden">
            <img 
              src={id} 
              alt={alt || "TC real del quiste hidatídico"} 
              className="w-full h-full object-contain transition-transform duration-500 hover:scale-105"
              referrerPolicy="no-referrer"
            />
                        {/* Interactive Pulse Hotspot Locator over the multiloculated cystic lesion */}
            <div 
              className="absolute top-[44%] left-[34%] -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10"
              onMouseEnter={() => setHoveredZone('hydatid_real_ct_pacs')}
              onMouseLeave={() => setHoveredZone(null)}
            >
              {/* Pulse animation rings */}
              <span className="absolute inline-flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/20 opacity-75 animate-ping"></span>
              <span className="absolute inline-flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/30 border border-indigo-500 animate-pulse"></span>
              <span className="relative flex h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500"></span>
            </div>
          </div>

          {/* Radiologic Interpretation text panel */}
          <div className="flex-1 flex flex-col justify-between text-left bg-indigo-950/20 border border-indigo-900/40 p-4 rounded-xl relative min-h-[220px]">
            {hoveredZone === 'hydatid_real_ct_pacs' && (
              <div className="absolute inset-0 bg-slate-900 border border-indigo-500/50 p-4 rounded-xl shadow-2xl flex flex-col justify-center z-20 animate-in fade-in zoom-in-95 duration-150 overflow-y-auto">
                <span className="font-extrabold text-indigo-400 text-[11px] block mb-1.5">🔬 HALLAZGO DE INTERPRETACIÓN PACS:</span>
                <p className="text-[10px] leading-relaxed text-slate-200 font-serif mb-1.5">
                  <strong className="text-amber-400 text-[10.5px]">Estadio CE2 Activo (Clasificación de la OMS):</strong> Caracterizado por la presencia de una gran vesícula madre dominante que alberga exactamente dos vesículas hijas de menor volumen en su región medial-externa. Este patrón multivesicular confirma una fase altamente activa y biológicamente viable del parásito <span className="italic text-indigo-300">Echinococcus granulosus</span>, con potencial reproductivo activo y protoescólices funcionales.
                </p>
                <p className="text-[10px] leading-relaxed text-slate-300 font-serif">
                  La pared periquística es fina y muestra calcificaciones discretas y aisladas que no llegan a estructurar un cierre escleroso periférico concéntrico. Se diferencia de estadios transicionales (CE3) o inactivos (CE4/CE5) por la clara diferenciación líquida de las vesículas hijas internas y la presencia de edema reactivo perilesional.
                </p>
              </div>
            )}

            <div className="space-y-2">
              <div className="flex items-center gap-1">
                <span className="text-[10px] font-mono text-indigo-300 uppercase font-black tracking-widest block font-bold">Lectura Radiológica</span>
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
              </div>
              <p className="text-[11.5px] leading-relaxed text-slate-300 font-serif">
                se observan varias lesiones quísticas intrahepáticas, la mayor de 15 cm de diámetro, que no parecen estar conectadas entre sí, con una pared en zonas calcificada y una lesión periférica atenuada. La lesión es altamente sugestiva de ser una hidatidosis hepática.
              </p>
            </div>
            
            <div className="mt-3 pt-3 border-t border-indigo-900/30 flex flex-col gap-1.5 text-[10px] text-slate-400">
              <div className="flex justify-between font-mono">
                <span>Anatomía:</span>
                <span className="text-slate-300">Central-posterior / Lóbulo Derecho</span>
              </div>
              <div className="flex justify-between font-mono">
                <span>Tamaño:</span>
                <span className="text-amber-300 font-bold">150 mm (CE2 Activo)</span>
              </div>
              <div className="flex justify-between font-mono">
                <span>Calcificaciones:</span>
                <span className="text-emerald-400 font-semibold">Focal Medial-Superior (Presente)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800/80 text-[10px] text-slate-400 flex justify-between items-center mt-2 flex-wrap gap-2">
          <span>El TC de abdomen real muestra la estructura del quiste y sus vesículas hijas. Deslice sobre el puntero para ver detalles.</span>
          <span className="text-indigo-400 font-semibold text-[9.5px]">PACS FJD — 2026</span>
        </div>
      </div>
    );
  }

  if (id === '/assets/blood_smear.svg') {
    return (
      <div className="relative border border-slate-200 rounded-xl bg-slate-950 p-4 select-none overflow-hidden h-72 flex flex-col justify-between shadow-inner">
        {/* Decorative scanline overlay */}
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-black/5 pointer-events-none" />
        
        <div className="flex justify-between items-center text-xs text-slate-400 border-b border-slate-800 pb-2">
          <div className="flex items-center gap-1.5">
            <Microscope className="w-3.5 h-3.5 text-rose-400" />
            <span className="font-mono tracking-tight text-[11px] uppercase">Gota Gruesa y Frotis de Sangre</span>
          </div>
          <span className="font-mono text-emerald-400 bg-emerald-950/40 px-1.5 py-0.5 rounded border border-emerald-900/40 text-[10px]">NEGATIVO</span>
        </div>

        {/* Microscopic slide view */}
        <div className="flex-1 flex items-center justify-center relative p-2">
          <svg className="h-44 w-60" viewBox="0 0 200 200">
            {/* Round circular fields simulation */}
            <circle cx="100" cy="100" r="90" fill="#fef08a" opacity="0.15" />
            <circle cx="100" cy="100" r="90" fill="none" stroke="#475569" strokeWidth="2.5" />

            {/* Red blood cells (concave circles) */}
            <g fill="#f87171" fillOpacity="0.4" stroke="#dc2626" strokeWidth="1" opacity="0.9">
              {/* Scattered healthy erythrocytes */}
              <circle cx="60" cy="70" r="10" /> <circle cx="60" cy="70" r="5" fill="#fef08a" fillOpacity="0.3" />
              <circle cx="95" cy="55" r="9" /> <circle cx="95" cy="55" r="4.5" fill="#fef08a" fillOpacity="0.3" />
              <circle cx="130" cy="75" r="10.5" /> <circle cx="130" cy="75" r="5" fill="#fef08a" fillOpacity="0.3" />
              <circle cx="135" cy="120" r="10" /> <circle cx="135" cy="120" r="5" fill="#fef08a" fillOpacity="0.3" />
              <circle cx="75" cy="135" r="11" /> <circle cx="75" cy="135" r="5.5" fill="#fef08a" fillOpacity="0.3" />
              <circle cx="106" cy="142" r="9" /> <circle cx="106" cy="142" r="4.5" fill="#fef08a" fillOpacity="0.3" />
              
              {/* Interactive cells */}
              <circle 
                cx="100" 
                cy="100" 
                r="11" 
                className="cursor-pointer hover:fill-rose-300 transition-colors"
                onMouseEnter={() => setHoveredZone('healthy_rbc')}
                onMouseLeave={() => setHoveredZone(null)}
              />
              <circle cx="100" cy="100" r="5" fill="#fef08a" fillOpacity="0.3" />
            </g>

            {/* A healthy segmented Neutrophil (Leucocite) */}
            <g 
              className="cursor-pointer"
              onMouseEnter={() => setHoveredZone('neutrophil')}
              onMouseLeave={() => setHoveredZone(null)}
            >
              <circle cx="145" cy="145" r="13" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" opacity="0.8" />
              {/* Segmented lobules (nucleus) */}
              <path d="M 140 142 C 141 138, 145 138, 146 142 Z" fill="#1e1b4b" />
              <path d="M 148 148 C 151 146, 152 150, 148 152 Z" fill="#1e1b4b" />
              <path d="M 138 148 C 135 149, 137 153, 141 151 Z" fill="#1e1b4b" />
            </g>

            {/* Platelets (tiny dots) */}
            <g fill="#a855f7" opacity="0.8">
              <circle cx="75" cy="90" r="1.5" />
              <circle cx="120" cy="60" r="2.2" />
              <circle cx="115" cy="115" r="1.8" />
              <circle cx="85" cy="110" r="2" />
            </g>
          </svg>

          {hoveredZone === 'healthy_rbc' && (
            <div className="absolute bottom-4 left-4 right-4 bg-slate-900 border border-slate-700 text-[10.5px] text-slate-200 p-2 rounded shadow-lg pointer-events-none">
              <span className="font-bold text-emerald-400 block pb-0.5">Eritrocito Sano Evaluado:</span>
              Morfología normocítica y normocrómica conservada. Ausencia de formas de trofozoítos anulares, esquizontes o gametocitos de <span className="italic font-semibold text-rose-400">P. falciparum</span> o <span className="italic">P. vivax</span>.
            </div>
          )}

          {hoveredZone === 'neutrophil' && (
            <div className="absolute bottom-4 left-4 right-4 bg-slate-900 border border-slate-700 text-[10.5px] text-slate-200 p-2 rounded shadow-lg pointer-events-none">
              <span className="font-bold text-blue-300 block pb-0.5">Polimorfonuclear Neutrófilo:</span>
              Predominio de fórmula leucocitaria clásica (70%). Sugiere respuesta inmune de fase activa/inflamatoria sin desviación extrema.
            </div>
          )}
        </div>

        <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800/80 text-[10px] text-slate-400 flex items-center justify-between">
          <span>Haga clic sobre las células o deslice para ver hallazgos.</span>
          <span className="text-emerald-400 font-mono font-bold text-[9px]">MALARIA NEGATIVA</span>
        </div>
      </div>
    );
  }

  if (id === '/assets/ct_liver_abscess.svg') {
    return (
      <div className="relative border border-slate-200 rounded-2xl bg-slate-950 p-4 select-none overflow-hidden min-h-[420px] md:min-h-[380px] flex flex-col justify-between shadow-xl">
        <div className="flex flex-col sm:flex-row gap-2 justify-between items-start sm:items-center text-xs text-slate-400 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <Activity className="w-3.5 h-3.5 text-teal-400 animate-pulse" />
            <span className="font-mono tracking-tight text-[11px] uppercase font-bold text-white">Visualizador de Imagen PACS (TC de Abdomen)</span>
          </div>
          <span className="text-[10px] font-mono text-teal-400 bg-teal-950/40 px-2 py-0.5 rounded border border-teal-900/30">ORIGINAL FJD-2026</span>
        </div>

        {/* REAL TC SCAN WORKSPACE */}
        <div className="flex-1 flex flex-col md:flex-row gap-5 items-stretch justify-center p-3">
          {/* Real Image Container with pulse radar on the abscess location */}
          <div className="relative group rounded-xl overflow-hidden border border-slate-800 bg-black shadow-lg h-56 w-72 md:h-60 md:w-[320px] shrink-0 self-center">
            <img 
              src={ctRealImage} 
              alt="TC real del absceso hepático" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Real CT labels overlay */}
            <div className="absolute top-2 left-2 bg-slate-950/85 backdrop-blur-xs px-2 py-0.5 rounded text-[9px] font-mono font-bold text-teal-400 border border-teal-900/40">
              R (DERECHA)
            </div>
            <div className="absolute top-2 right-2 bg-slate-950/85 backdrop-blur-xs px-2 py-0.5 rounded text-[9px] font-mono font-bold text-slate-400 border border-slate-800">
              L (IZQUIERDA)
            </div>
            
            {/* Interactive Pulse Hotspot Locator directly on the actual patient's 10cm abscess on the right lobe */}
            <div 
              className="absolute top-[55%] left-[23%] -translate-x-1/2 -translate-y-1/2 group/hotspot cursor-pointer z-10"
              onMouseEnter={() => setHoveredZone('abscess_real_ct')}
              onMouseLeave={() => setHoveredZone(null)}
            >
              {/* Pulse animation rings */}
              <span className="absolute inline-flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500/20 opacity-75 animate-ping"></span>
              <span className="absolute inline-flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-600/30 border border-rose-500 animate-pulse"></span>
              <span className="relative flex h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500"></span>
              
              {/* Tooltip on hover */}
              <div className="absolute left-6 -top-12 scale-0 group-hover/hotspot:scale-100 transition-all duration-200 origin-bottom-left bg-slate-900 border border-rose-500/50 text-[10.5px] text-white p-2.5 rounded shadow-xl w-52 pointer-events-none text-left leading-normal z-20">
                <span className="font-bold text-rose-400 block mb-0.5">⚠️ COLECCIÓN DETECTADA</span>
                Absceso de <span className="font-bold text-amber-400">10.2 cm x 8.5 cm</span> en segmento posterior del lóbulo derecho con pared gruesa realzada y edema vecino.
              </div>
            </div>
          </div>

          {/* Radiologic Interpretation text panel */}
          <div className="flex-1 flex flex-col justify-between text-left bg-teal-950/20 border border-teal-900/40 p-4 rounded-xl">
            <div className="space-y-2">
              <div className="flex items-center gap-1">
                <span className="text-[10px] font-mono text-teal-300 uppercase font-black tracking-widest block">Lectura Radiológica</span>
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500"></span>
              </div>
              <p className="text-[11.5px] leading-relaxed text-slate-300 font-serif">
                Se detecta en el <strong className="text-white">lóbulo hepático derecho (segmento posterior)</strong> una gran masa predominantemente hipodensa de <strong className="text-amber-300 text-xs">10.2 cm x 8.5 cm</strong>. Presenta una pared irregular gruesa que realza moderadamente con el contraste y edema perilesional vecino.
              </p>
            </div>
            
            <div className="mt-3 pt-3 border-t border-teal-900/30 flex flex-col gap-1.5 text-[10px] text-slate-400">
              <div className="flex justify-between font-mono">
                <span>Anatomía:</span>
                <span className="text-slate-300">Lóbulo Derecho Posterior</span>
              </div>
              <div className="flex justify-between font-mono">
                <span>Tamaño:</span>
                <span className="text-amber-300 font-bold">102 mm (Colección Crítica)</span>
              </div>
              <div className="flex justify-between font-mono">
                <span>Contraste:</span>
                <span className="text-emerald-400 font-medium">Realce Capsular Activo</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800/80 text-[10px] text-slate-400 flex justify-between items-center mt-2 flex-wrap gap-2">
          <span>El TC de abdomen real del paciente muestra la lesión característica. Deslice sobre el puntero para ver detalles.</span>
          <span className="text-teal-400 font-semibold text-[9.5px]">PACS FJD — 2026</span>
        </div>
      </div>
    );
  }

  if (id === '/assets/abscess_drainage_real.png') {
    return (
      <div className="relative border border-slate-200 rounded-2xl bg-slate-950 p-4 select-none overflow-hidden min-h-[420px] md:min-h-[380px] flex flex-col justify-between shadow-xl">
        <div className="flex flex-col sm:flex-row gap-2 justify-between items-start sm:items-center text-xs text-slate-400 border-b border-slate-800 pb-3 font-mono">
          <div className="flex items-center gap-1.5 flex-wrap">
            <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span className="tracking-tight text-[11px] uppercase font-bold text-white">Líquido de Drenaje Obtenido (Muestra Real)</span>
          </div>
          <span className="text-[10px] text-amber-400 bg-amber-950/40 px-2 py-0.5 rounded border border-amber-900/30 font-bold">PATOGNOMÓNICO</span>
        </div>

        {/* REAL DRAINAGE BAG WORKSPACE */}
        <div className="flex-1 flex flex-col md:flex-row gap-5 items-stretch justify-center p-3">
          {/* Real Photo Container with interactive pointer */}
          <div className="relative group rounded-xl overflow-hidden border border-slate-800 bg-black shadow-lg h-56 w-72 md:h-60 md:w-[320px] shrink-0 self-center">
            <img 
              src={drainageRealImage} 
              alt="Muestra real de drenaje del absceso" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Overlays */}
            <div className="absolute top-2 left-2 bg-slate-950/85 backdrop-blur-xs px-2 py-0.5 rounded text-[9px] font-mono font-bold text-amber-300 border border-amber-900/40">
              DISPOSITIVO CLÍNICO
            </div>
            
            {/* Pulsating hotspot over the actual reddish-brown chocolate fluid in the bag */}
            <div 
              className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 group/drainage cursor-pointer z-10"
              onMouseEnter={() => setHoveredZone('drainage_real_fluid')}
              onMouseLeave={() => setHoveredZone(null)}
            >
              <span className="absolute inline-flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/20 opacity-75 animate-ping"></span>
              <span className="absolute inline-flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-600/30 border border-amber-500 animate-pulse"></span>
              <span className="relative flex h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500"></span>
              
              {/* Tooltip */}
              <div className="absolute left-5 -top-12 scale-0 group-hover/drainage:scale-100 transition-all duration-200 origin-bottom-left bg-slate-900 border border-amber-500/50 text-[10.5px] text-white p-2.5 rounded shadow-xl w-52 pointer-events-none text-left leading-normal z-20">
                <span className="font-bold text-amber-400 block mb-0.5">🔬 PASTA DE ANCHOAS</span>
                Pus estéril de <span className="font-bold text-amber-300">color pardo achocolatado</span> compuesto de hepatocitos destruidos, sangre lisada y detritos tisulares.
              </div>
            </div>
          </div>

          {/* Analysis & Report panel */}
          <div className="flex-1 flex flex-col justify-between text-left bg-emerald-950/10 border border-emerald-900/20 p-4 rounded-xl">
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-emerald-400 uppercase font-black tracking-widest block">Examen Macroscópico de Pus</span>
              <p className="text-[11.5px] leading-relaxed text-slate-300 font-serif">
                Aspirado viscoso, espeso, de <strong className="text-white">color marrón achocolatado o purpúreo</strong>. Representa necrosis hepática licuefactiva aséptica ("pasta de anchoas") y destrucción tisular masiva sin olor fétido (lo que descarta infección polimicrobiana anaerobia piógena típica).
              </p>
            </div>

            <div className="mt-3 pt-3 border-t border-emerald-900/30 grid grid-cols-2 gap-y-1.5 gap-x-2 text-[10px]">
              <div>
                <span className="text-slate-500 block text-[9px] uppercase font-mono">Consistencia</span>
                <span className="text-slate-200 font-semibold">Cremosa densa</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[9px] uppercase font-mono">Olor</span>
                <span className="text-emerald-400 font-semibold font-mono">INODORO (No fétido)</span>
              </div>
              <div className="col-span-2">
                <span className="text-slate-500 block text-[9px] uppercase font-mono">Lisis celular</span>
                <span className="text-amber-300 font-semibold">Completa (sin neutrófilos intactos)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800/80 text-[10px] text-slate-400 flex justify-between items-center mt-2 flex-wrap gap-2">
          <span>Muestra clínica extraída mediante punción evacuadora guiada por ecografía. Hover sobre el punto para examinar.</span>
          <span className="text-emerald-400 font-semibold text-[9.5px]">Laboratorio Tropical FJD</span>
        </div>
      </div>
    );
  }

  if (id === '/assets/pathology_ameba.svg') {
    return (
      <div className="relative border border-slate-200 rounded-xl bg-slate-950 p-4 select-none overflow-hidden h-72 flex flex-col justify-between shadow-inner">
        <div className="flex justify-between items-center text-xs text-slate-400 border-b border-slate-800 pb-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <Microscope className="w-3.5 h-3.5 text-purple-400" />
            <span className="font-mono tracking-tight text-[11px] uppercase">ESTUDIO MICROBIOLÓGICO (TINCIÓN GIEMSA)</span>
          </div>
          <span className="font-mono text-purple-400 bg-purple-950/20 px-1.5 py-0.5 rounded border border-purple-900/40 text-[10px] italic">E. HISTOLYTICA</span>
        </div>

        {/* Microscopic slide displaying amoeba trophozoites */}
        <div className="flex-1 flex items-center justify-center relative p-2">
          <svg className="h-44 w-60" viewBox="0 0 200 200">
            {/* Giemsa pink-purple background representing necrotic tissue cellular debris */}
            <rect x="5" y="5" width="190" height="190" rx="10" fill="#eddcfc" opacity="0.9" />

            {/* Cellular general debris circles */}
            <circle cx="35" cy="45" r="4" fill="#a855f7" opacity="0.3" />
            <circle cx="160" cy="50" r="6" fill="#a855f7" opacity="0.3" />
            <circle cx="150" cy="130" r="5" fill="#a855f7" opacity="0.3" />
            <circle cx="60" cy="150" r="4.5" fill="#a855f7" opacity="0.3" />

            {/* Amoebic trophozoite 1 (Active, big irregular cell, with double ring nucleus) */}
            <g
              className="cursor-pointer"
              onMouseEnter={() => setHoveredZone('trophozoite')}
              onMouseLeave={() => setHoveredZone(null)}
            >
              {/* Irregular pseudopodal cytoplasm */}
              <path 
                d="M 65 100 C 60 70, 95 65, 115 80 C 135 90, 130 115, 110 120 C 90 125, 75 125, 65 100 Z" 
                fill="#d8b4fe" 
                stroke="#6b21a8" 
                strokeWidth="1.5" 
                className="hover:fill-purple-300 transition-colors"
              />
              {/* Typical single nucleus with central karyosome */}
              <circle cx="95" cy="100" r="8" fill="none" stroke="#6b21a8" strokeWidth="1" />
              <circle cx="95" cy="100" r="1.8" fill="#581c87" />

              {/* Ingested erythrocytes (Erythophagocytosis / hematofagocitosis) inside amoeba */}
              <circle cx="80" cy="90" r="4" fill="#f87171" stroke="#dc2626" strokeWidth="0.5" />
              <circle cx="110" cy="108" r="4" fill="#f87171" stroke="#dc2626" strokeWidth="0.5" />
              <circle cx="115" cy="95" r="4" fill="#f87171" stroke="#dc2626" strokeWidth="0.5" />
              
              {/* Red-border indicator */}
              <circle cx="115" cy="95" r="8" fill="none" stroke="#dc2626" strokeWidth="1" strokeDasharray="3 1" />
            </g>

            {/* Another smaller amoebic trophozoite */}
            <path 
              d="M 140 60 C 135 45, 155 40, 165 50 C 175 60, 160 75, 150 70 Z" 
              fill="#d8b4fe" 
              stroke="#6b21a8" 
              strokeWidth="1" 
              opacity="0.8" 
            />
            <circle cx="152" cy="55" r="5" fill="none" stroke="#6b21a8" strokeWidth="0.7" opacity="0.8" />
            <circle cx="152" cy="55" r="1.2" fill="#581c87" opacity="0.8" />
          </svg>

          {/* Explanation tooltips */}
          {hoveredZone === 'trophozoite' ? (
            <div className="absolute bottom-2 left-2 right-2 bg-slate-900 border border-purple-500/40 text-[10px] text-purple-100 p-2.5 rounded shadow-lg z-20 pointer-events-none">
              <span className="font-bold text-purple-400 block mb-0.5">🔬 ERITROFAGOCITOSIS CARACTERÍSTICA</span>
              Presencia de <span className="font-bold">trofozoítos móviles de <i>E. histolytica</i></span> que contienen hematíes fagocitados en su citoplasma (patognomónico de infección invasiva activa). Núcleo esférico con cromatina periférica fina.
            </div>
          ) : (
            <div className="absolute bottom-2 left-2 bg-slate-900/80 text-[10px] text-slate-400 px-2.5 py-1 rounded">
              Pasa el ratón sobre el gran trofozoíto central para ver detalles diagnósticos.
            </div>
          )}
        </div>

        <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800/80 text-[10px] text-slate-400 flex justify-between items-center">
          <span>Trofozoítos patogénicos identificados en aspirado achocolatado.</span>
          <span className="text-purple-400 font-semibold font-mono text-[9px]">TINCIÓN GIEMSA</span>
        </div>
      </div>
    );
  }

  // CASE 2: MALARIA GRAVE IMAGING & DIAGRAMS
  if (id === '/assets/malaria_smear.svg') {
    return (
      <div className="relative border border-slate-200 rounded-xl bg-slate-950 p-4 select-none overflow-hidden h-[340px] flex flex-col justify-between shadow-inner">
        <div className="flex justify-between items-center text-xs text-slate-400 border-b border-slate-800 pb-2">
          <div className="flex items-center gap-1.5">
            <Microscope className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
            <span className="font-mono tracking-tight text-[11px] uppercase font-bold text-white">Gota Gruesa y Extensión Sanguínea</span>
          </div>
          <span className="font-mono text-rose-400 bg-rose-950/40 px-2 py-0.5 rounded border border-rose-900/40 text-[10px] font-bold">POSiTIVO (4.5%)</span>
        </div>

        {/* Microscopic slide view with Plasmodium parasites */}
        <div className="flex-1 flex items-center justify-center relative p-2">
          <svg className="h-44 w-60" viewBox="0 0 200 200">
            {/* Round circular fields simulation */}
            <circle cx="100" cy="100" r="90" fill="#fef08a" opacity="0.12" />
            <circle cx="100" cy="100" r="90" fill="none" stroke="#475569" strokeWidth="2.5" />

            {/* Red blood cells */}
            <g fill="#f87171" fillOpacity="0.4" stroke="#dc2626" strokeWidth="1">
              {/* Healthy RBCs */}
              <circle cx="50" cy="60" r="9" /> <circle cx="50" cy="60" r="4.5" fill="#fef08a" fillOpacity="0.2" />
              <circle cx="150" cy="70" r="105" /> <circle cx="150" cy="70" r="5" fill="#fef08a" fillOpacity="0.2" />
              <circle cx="140" cy="140" r="10" /> <circle cx="140" cy="140" r="5" fill="#fef08a" fillOpacity="0.2" />

              {/* Parasitized RBC 1 (Single ring) */}
              <g 
                className="cursor-pointer hover:opacity-90"
                onMouseEnter={() => setHoveredZone('single_ring')}
                onMouseLeave={() => setHoveredZone(null)}
              >
                <circle cx="95" cy="55" r="10.5" fill="#f87171" fillOpacity="0.6" stroke="#b91c1c" strokeWidth="1.5" />
                {/* Plasmodium Ring form */}
                <circle cx="92" cy="51" r="4.5" fill="none" stroke="#0ea5e9" strokeWidth="1.2" />
                <circle cx="95" cy="48" r="1.5" fill="#ef4444" />
              </g>

              {/* Parasitized RBC 2 (Double ring - Double infection) */}
              <g 
                className="cursor-pointer hover:opacity-90"
                onMouseEnter={() => setHoveredZone('double_ring')}
                onMouseLeave={() => setHoveredZone(null)}
              >
                <circle cx="100" cy="110" r="11" fill="#f87171" fillOpacity="0.6" stroke="#b91c1c" strokeWidth="1.5" />
                {/* Ring 1 */}
                <circle cx="96" cy="106" r="4" fill="none" stroke="#0ea5e9" strokeWidth="1.2" />
                <circle cx="98" cy="103" r="1.2" fill="#ef4444" />
                {/* Ring 2 */}
                <circle cx="104" cy="114" r="3.8" fill="none" stroke="#0ea5e9" strokeWidth="1.2" />
                <circle cx="106" cy="111" r="1.2" fill="#ef4444" />
              </g>

              {/* Parasitized RBC 3 (Accolée/applique form at the edge) */}
              <g 
                className="cursor-pointer hover:opacity-90"
                onMouseEnter={() => setHoveredZone('accolé_ring')}
                onMouseLeave={() => setHoveredZone(null)}
              >
                <circle cx="60" cy="115" r="10" fill="#f87171" fillOpacity="0.6" stroke="#b91c1c" strokeWidth="1.5" />
                {/* Accolé ring sitting on edge */}
                <circle cx="51" cy="111" r="3.5" fill="none" stroke="#0ea5e9" strokeWidth="1.2" />
                <circle cx="49" cy="109" r="1.2" fill="#ef4444" />
              </g>
            </g>

            {/* Platelets */}
            <g fill="#a855f7" opacity="0.6">
              <circle cx="80" cy="80" r="1.5" />
              <circle cx="120" cy="115" r="2" />
            </g>
          </svg>

          {/* Explanation tooltips */}
          {hoveredZone === 'single_ring' && (
            <div className="absolute bottom-2 left-2 right-2 bg-slate-900 border border-blue-500/40 text-[10.5px] text-blue-100 p-2.5 rounded shadow-lg z-20 pointer-events-none">
              <span className="font-bold text-sky-400 block mb-0.5">🔬 ANILLO SENCiLLO (Trofozoíto Joven)</span>
              Forma clásica en "anillo de sello" de <span className="italic font-bold">P. falciparum</span> inside the RBC. Se observa el fino citoplasma azul pálido con un único punto de cromatina roja.
            </div>
          )}

          {hoveredZone === 'double_ring' && (
            <div className="absolute bottom-2 left-2 right-2 bg-slate-900 border border-amber-500/40 text-[10.5px] text-amber-100 p-2.5 rounded shadow-lg z-20 pointer-events-none">
              <span className="font-bold text-amber-400 block mb-0.5">⚠️ INFECCIÓN MÚLTIPLE (Doppelgänger)</span>
              Presencia de dos trofozoítos anulares en un mismo eritrocito. Esto refleja una tasa de replicación invasiva muy acelerada, altamente característica de la severidad del paludismo falciparum.
            </div>
          )}

          {hoveredZone === 'accolé_ring' && (
            <div className="absolute bottom-2 left-2 right-2 bg-slate-900 border border-indigo-500/40 text-[10.5px] text-indigo-100 p-2.5 rounded shadow-lg z-20 pointer-events-none">
              <span className="font-bold text-indigo-400 block mb-0.5">📌 FORMA ACCOLÉE (Apliqué)</span>
              Parásito situado exactamente en la periferia o borde de la membrana del hematíe. Es una característica morfológica típica distintiva de <span className="italic">Plasmodium falciparum</span>.
            </div>
          )}

          {!hoveredZone && (
            <div className="absolute bottom-2 left-2 bg-slate-900/80 text-[10px] text-slate-400 px-2.5 py-1 rounded">
              Pasa el ratón sobre los eritrocitos infectados para ver los detalles parasológicos.
            </div>
          )}
        </div>

        <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800/80 text-[10px] text-slate-400 flex justify-between items-center">
          <span>Tinción Giemsa mostrando característicos trofozoítos anulares finos con infección múltiple.</span>
          <span className="text-rose-400 font-semibold font-mono text-[9px]">MICROBIOLOGÍA TROPICAL</span>
        </div>
      </div>
    );
  }

  if (id === '/assets/artesunate_infusion.svg') {
    return (
      <div className="border border-slate-200 rounded-xl bg-slate-900 p-5 font-sans text-left space-y-4">
        <div className="flex items-center gap-1.5 border-b border-slate-800 pb-2">
          <Heart className="w-4 h-4 text-rose-500 animate-pulse" />
          <h4 className="font-mono text-xs text-slate-200 font-bold uppercase tracking-wider">Mecanismo del Artesunato Intravenoso (IV)</h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-3.5 bg-slate-950 rounded-xl border border-rose-950/50 space-y-2">
            <span className="w-5 h-5 rounded-full bg-rose-950 text-rose-400 border border-rose-900/50 text-[11px] font-bold flex items-center justify-center">1</span>
            <span className="text-[11px] font-bold text-white block">Activación por Hierro</span>
            <p className="text-[10px] text-slate-400 font-serif leading-relaxed">
              El grupo endoperóxido del artesunato reacciona químicamente con el hierro del grupo hemo libre dentro del parásito metabolizado.
            </p>
          </div>
          <div className="p-3.5 bg-slate-950 rounded-xl border border-rose-950/50 space-y-2">
            <span className="w-5 h-5 rounded-full bg-rose-950 text-rose-400 border border-rose-900/50 text-[11px] font-bold flex items-center justify-center">2</span>
            <span className="text-[11px] font-bold text-white block">Radicales Libres</span>
            <p className="text-[10px] text-slate-400 font-serif leading-relaxed">
              Esta catálisis rompe el enlace y genera radicales libres de carbono altamente reactivos y citotóxicos para las membranas del Plasmodium.
            </p>
          </div>
          <div className="p-3.5 bg-slate-950 rounded-xl border border-rose-950/50 space-y-2">
            <span className="w-5 h-5 rounded-full bg-rose-950 text-rose-400 border border-rose-900/50 text-[11px] font-bold flex items-center justify-center">3</span>
            <span className="text-[11px] font-bold text-white block">Lisis Parasitaria</span>
            <p className="text-[10px] text-slate-400 font-serif leading-relaxed">
              La alquilación masiva de proteínas y membranas organelares del parásito provoca una autodestrucción y lisis rápida en sangre.
            </p>
          </div>
        </div>

        <div className="p-3 bg-rose-950/20 border border-rose-900/40 rounded-xl flex items-center gap-2.5">
          <Sparkles className="w-4 h-4 text-rose-400 shrink-0" />
          <span className="text-[10.5px] text-rose-300 font-serif leading-tight">
            <strong>Efecto ultra-rápido:</strong> Reduce a la mitad la parasitemia clínica en apenas 12 horas, disminuyendo drásticamente el secuestro cerebral.
          </span>
        </div>
      </div>
    );
  }

  if (id === '/assets/followup_hemolysis.svg') {
    return (
      <div className="border border-slate-200 rounded-xl bg-slate-950 p-5 font-sans text-left space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
          <Activity className="w-4 h-4 text-amber-500" />
          <h4 className="font-mono text-xs text-slate-200 font-bold uppercase tracking-wider">Fisiopatología: Hemólisis Diferida post-Artesunato (PADH)</h4>
        </div>

        <div className="space-y-3 font-serif text-[11.5px] leading-relaxed text-slate-300">
          <p>
            El fenómeno de <strong>"Pitting" Esplénico</strong> es el principal causante: el bazo detecta los eritrocitos infectados pasados por terapia de artesunato y, en lugar de destruirlos, extirpa únicamente el cuerpo inerte del parásito (Killed parasite), devolviendo el hematíe de nuevo a la circulación sanguínea.
          </p>
          <p>
            Estos eritrocitos "reparados" tienen una vida acortada artificial de exactamente <strong>1 a 4 semanas</strong>. Tras este período, mueren de forma sincronizada en los sinusoides, provocando una brusca anemia hemolítica extravascular de carácter autolimitado pero de gran calibre.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="p-3 bg-red-950/20 border border-red-900/40 rounded-xl text-center">
            <span className="block text-[9px] font-mono text-slate-400 uppercase">Haptoglobina Control</span>
            <span className="text-xs font-bold text-red-400 font-mono">CRÍTICA BANDEADA (&lt;0.1g/L)</span>
          </div>
          <div className="p-3 bg-emerald-950/20 border border-emerald-900/40 rounded-xl text-center">
            <span className="block text-[9px] font-mono text-slate-400 uppercase">Tratamiento Recomendado</span>
            <span className="text-xs font-bold text-emerald-400 font-mono">SOPORTE / Vigilancia</span>
          </div>
        </div>
      </div>
    );
  }

  // CASE 3: LEISHMANIASIS VISCERAL IMAGING & DIAGRAMS
  if (id === '/assets/bone_marrow_aspiration.svg') {
    return (
      <div className="relative border border-slate-200 rounded-xl bg-slate-1000 p-4 select-none overflow-hidden h-[340px] flex flex-col justify-between shadow-inner">
        <div className="flex justify-between items-center text-xs text-slate-400 border-b border-slate-800 pb-2">
          <div className="flex items-center gap-1.5">
            <Microscope className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            <span className="font-mono tracking-tight text-[11px] uppercase font-bold text-white">Citología de Médula Ósea (Wright-Giemsa)</span>
          </div>
          <span className="font-mono text-purple-400 bg-purple-950/40 px-2 py-0.5 rounded border border-purple-900/40 text-[10px] font-bold">KALA-AZAR CONFIRMADO</span>
        </div>

        {/* Microscopic Slide of Leishmania donovani inside Macrophage */}
        <div className="flex-1 flex items-center justify-center relative p-2">
          <svg className="h-44 w-60" viewBox="0 0 200 200">
            {/* Background color cell fields */}
            <circle cx="100" cy="100" r="90" fill="#eddcfc" opacity="0.1" />
            <circle cx="100" cy="100" r="90" fill="none" stroke="#475569" strokeWidth="2" />

            {/* Cell structures */}
            <g>
              {/* Huge Host Macrophage */}
              <path 
                d="M 60 110 C 40 70, 110 50, 150 70 C 170 90, 160 140, 120 150 C 90 155, 65 140, 60 110 Z" 
                fill="#cbd5e1" 
                fillOpacity="0.15" 
                stroke="#64748b" 
                strokeWidth="1.5"
              />
              {/* Large blue lobed nucleus of Macrophage */}
              <path d="M 115 80 C 110 90, 130 110, 140 95 C 145 85, 125 70, 115 80 Z" fill="#1e1b4b" opacity="0.4" />

              {/* Multiple tiny oval amastigotes inside/outside the macrophage cytoplasm */}
              <g 
                className="cursor-pointer hover:opacity-85"
                onMouseEnter={() => setHoveredZone('amastigote_group')}
                onMouseLeave={() => setHoveredZone(null)}
              >
                {/* Amastigote 1 */}
                <ellipse cx="80" cy="95" rx="5" ry="3.5" fill="#f5f3ff" stroke="#a78bfa" strokeWidth="0.8" />
                <circle cx="79" cy="95" r="1" fill="#4c1d95" /> {/* Nucleus */}
                <line x1="82" y1="94" x2="82" y2="96" stroke="#000" strokeWidth="1" /> {/* Kinetoplast */}

                {/* Amastigote 2 */}
                <ellipse cx="92" cy="105" rx="4.5" ry="3" fill="#f5f3ff" stroke="#a78bfa" strokeWidth="0.8" />
                <circle cx="91" cy="105" r="0.9" fill="#4c1d95" />
                <line x1="94" y1="104" x2="94" y2="106" stroke="#000" strokeWidth="1" />

                {/* Amastigote 3 */}
                <ellipse cx="85" cy="115" rx="5" ry="3.8" fill="#f5f3ff" stroke="#a78bfa" strokeWidth="0.8" />
                <circle cx="84" cy="115" r="1" fill="#4c1d95" />
                <line x1="87" y1="114" x2="87" y2="116" stroke="#000" strokeWidth="1" strokeDasharray="1" />

                {/* Amastigote 4 */}
                <ellipse cx="105" cy="120" rx="5" ry="3" fill="#f5f3ff" stroke="#a78bfa" strokeWidth="0.8" />
                <circle cx="104" cy="120" r="10" fill="none" stroke="#dc2626" strokeWidth="0.8" strokeDasharray="2 1" /> {/* Red circle tag */}
                <circle cx="104" cy="120" r="0.8" fill="#4c1d95" />
                <line x1="107" y1="119" x2="107" y2="121" stroke="#000" strokeWidth="1" />
              </g>
            </g>

            {/* Background debris */}
            <circle cx="60" cy="60" r="2.5" fill="#e2e8f0" />
            <circle cx="140" cy="130" r="4" fill="#e2e8f0" />
          </svg>

          {hoveredZone === 'amastigote_group' ? (
            <div className="absolute bottom-2 left-2 right-2 bg-slate-900 border border-purple-500/40 text-[10px] text-purple-100 p-2.5 rounded shadow-lg z-20 pointer-events-none">
              <span className="font-bold text-purple-400 block mb-0.5">🔬 AMASTIGOTES DE L. DONOVANI (Cuerpos de Donovan)</span>
              Formas redondas u ovaladas intracelulares inmoviles (sin flagelo). Cada uno contiene un <span className="font-bold text-amber-400">núcleo</span> esférico y un <span className="font-bold text-sky-400">kinetoplasto</span> en forma de bastón denso de ADN mitocondrial.
            </div>
          ) : (
            <div className="absolute bottom-2 left-2 bg-slate-900/80 text-[10px] text-slate-400 px-2.5 py-1 rounded">
              Pasa el ratón sobre los cuerpos celulares internos para visualizar estructuras diagnósticas.
            </div>
          )}
        </div>

        <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800/80 text-[10px] text-slate-400 flex justify-between items-center">
          <span>Identificación de amastigotes en macrófagos de médula ósea. Patognomónico clínicamente.</span>
          <span className="text-purple-400 font-semibold font-mono text-[9px]">HEMATOLOGÍA TROPICAL</span>
        </div>
      </div>
    );
  }

  if (id === '/assets/amphoterecin_treatment.svg') {
    return (
      <div className="border border-slate-200 rounded-xl bg-slate-950 p-5 font-sans text-left space-y-4">
        <div className="flex items-center gap-1.5 border-b border-slate-800 pb-2">
          <Layers className="w-4 h-4 text-teal-400" />
          <h4 className="font-mono text-xs text-[#00a396] font-bold uppercase tracking-wider">Direccionamiento de Anfotericina B Liposomal</h4>
        </div>

        <div className="space-y-3 font-serif text-[11px] leading-relaxed text-slate-300">
          <p>
            La formulación <strong>Liposómica (AmBisome)</strong> envuelve la molécula hidrófoba en vesículas lipídicas unilamelares. Esto permite que el fármaco circule sin interaccionar negativamente con los glomérulos renales, reduciendo en más de un 80% el perfil de nefrotoxicidad clásico.
          </p>
          <p>
            Los liposomas son fagocitados de forma fisiológica por los macrófagos del <strong>sistema reticuloendotelial (SRE)</strong> en bazo e hígado, liberando el fármaco directamente donde se localizan los amastigotes de Leishmania.
          </p>
        </div>

        <div className="p-3 bg-teal-950/30 border border-teal-900/40 rounded-xl flex items-center justify-between text-[10px] font-mono">
          <span className="text-slate-400">Selectividad Celular:</span>
          <span className="text-emerald-400 font-bold uppercase">Macrófagos Tisulares Diana</span>
        </div>
      </div>
    );
  }

  if (id === '/assets/post_kala_azar_followup.svg') {
    return (
      <div className="border border-slate-200 rounded-xl bg-slate-900 p-5 font-sans text-left space-y-3">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
          <Compass className="w-4 h-4 text-purple-400" />
          <h4 className="font-mono text-xs text-slate-200 font-semibold uppercase tracking-wider">Seguimiento: Leishmaniasis Dérmica Post-Kala-Azar (PKDL)</h4>
        </div>

        <ul className="space-y-2 text-[11px] text-slate-300 font-serif leading-relaxed">
          <li className="flex items-start gap-2">
            <span className="h-1.5 w-1.5 bg-amber-400 rounded-full mt-1.5 shrink-0" />
            <span>Manifestación tardía en el <strong>10%</strong> de curados por *L. donovani* tras meses de latencia.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="h-1.5 w-1.5 bg-amber-400 rounded-full mt-1.5 shrink-0" />
            <span>Presencia de máculas hipopigmentadas, o nódulos eritematosos progresivos en cuello y cara.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="h-1.5 w-1.5 bg-amber-400 rounded-full mt-1.5 shrink-0" />
            <span>Constituye un <strong>depósito transmisor oculto</strong> vital para la picadura del vector fletobótomo.</span>
          </li>
        </ul>

        <div className="mt-3 p-2.5 bg-purple-950/20 border border-purple-900/40 rounded-xl text-center text-[10px] text-slate-400 font-mono">
          Vigilancia recomendada: PCR de control dérmico cada 6 meses.
        </div>
      </div>
    );
  }

  // CASE 2 (HIDATIDOSIS): IMAGING & PATHOLOGY ILLUSTRATIONS
  if (id === '/assets/hydatid_ct.svg') {
    return (
      <div className="relative border border-slate-200 rounded-2xl bg-slate-950 p-4 select-none overflow-hidden min-h-[400px] flex flex-col justify-between shadow-xl">
        <div className="flex flex-col sm:flex-row gap-2 justify-between items-start sm:items-center text-xs text-slate-400 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <Activity className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            <span className="font-mono tracking-tight text-[11px] uppercase font-bold text-white">Consola de Radiología PACS (TC Hepática)</span>
          </div>
          <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950/40 px-2 py-0.5 rounded border border-indigo-900/30">ESTADIO CE2 ACTIVO</span>
        </div>

        <div className="flex-1 flex flex-col md:flex-row gap-5 items-stretch justify-center p-3">
          {/* Simulated CT Scan of Left Lobe Hydatid Cyst */}
          <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-black shadow-lg h-60 w-72 md:w-[320px] shrink-0 self-center flex items-center justify-center">
            <svg className="h-full w-full" viewBox="0 0 200 200">
              {/* Outer patient contour */}
              <ellipse cx="100" cy="100" rx="90" ry="75" fill="#111827" stroke="#374151" strokeWidth="2" />
              {/* Spine vertebrae bottom */}
              <rect x="90" y="152" width="20" height="15" rx="3" fill="#374151" stroke="#4b5563" />
              <circle cx="100" cy="160" r="4" fill="#030712" />
              
              {/* Ribs bones */}
              <path d="M 25 100 Q 20 130 50 155" fill="none" stroke="#4b4f56" strokeWidth="3" />
              <path d="M 175 100 Q 180 130 150 155" fill="none" stroke="#4b4f56" strokeWidth="3" />

              {/* Big Liver Shadow */}
              <path d="M 30 80 Q 90 40 160 70 Q 170 120 120 140 Q 50 140 30 80 Z" fill="#1f1818" stroke="#3b1b1b" strokeWidth="1" />
              
              {/* Massive Hydatid Cyst (15cm) on Left Hepatic Lobe as a multilocular giant sphere */}
              <g 
                className="cursor-pointer hover:opacity-90"
                onMouseEnter={() => setHoveredZone('hydatid_giant_cyst')}
                onMouseLeave={() => setHoveredZone(null)}
              >
                {/* Thick outer shell representing laminated/pericyst calcification */}
                <circle cx="120" cy="95" r="38" fill="#1e293b" stroke="#e2e8f0" strokeWidth="2.5" />
                
                {/* Highlight segment showing calcified wall section */}
                <path d="M 148 70 A 38 38 0 0 1 156 105" fill="none" stroke="#fbbf24" strokeWidth="3.5" strokeDasharray="5 3" />

                {/* Multiple sub-compartments (Daughter Cysts / Vesículas Hijas) inside */}
                {/* Vesícula hija 1 */}
                <circle cx="102" cy="82" r="11" fill="#0f172a" stroke="#94a3b8" strokeWidth="1" />
                {/* Vesícula hija 2 */}
                <circle cx="132" cy="82" r="10" fill="#0f172a" stroke="#94a3b8" strokeWidth="1" />
                {/* Vesícula hija 3 */}
                <circle cx="105" cy="110" r="13" fill="#0f172a" stroke="#94a3b8" strokeWidth="1" />
                {/* Vesícula hija 4 */}
                <circle cx="135" cy="111" r="11" fill="#0f172a" stroke="#94a3b8" strokeWidth="1" />
                {/* Vesícula hija 5 (central) */}
                <circle cx="120" cy="96" r="8" fill="#0f172a" stroke="#94a3b8" strokeWidth="1" />
              </g>
              
              {/* Other abdominal structures: Spleen (Left posterior) */}
              <path d="M 155 125 Q 170 135 150 148 Z" fill="#111827" stroke="#1f2937" />
              {/* Stomach (middle left anterior) compressed by cyst */}
              <ellipse cx="145" cy="65" rx="10" ry="15" fill="#030712" stroke="#1f2937" />

              {/* Grid guide */}
              <line x1="100" y1="10" x2="100" y2="190" stroke="#1f2937" strokeWidth="0.5" strokeDasharray="3 3" />
              <line x1="10" y1="100" x2="190" y2="100" stroke="#1f2937" strokeWidth="0.5" strokeDasharray="3 3" />
            </svg>

            {/* Overlays */}
            <div className="absolute top-2 left-2 bg-slate-950/85 backdrop-blur-xs px-2 py-0.5 rounded text-[9px] font-mono font-bold text-slate-400 border border-slate-800">
              R (DERECHA)
            </div>
            <div className="absolute top-2 right-2 bg-slate-950/85 backdrop-blur-xs px-2 py-0.5 rounded text-[9px] font-mono font-bold text-indigo-400 border border-indigo-900/40">
              L (IZQUIERDA)
            </div>
          </div>

          {/* Interpretation text panel */}
          <div className="flex-1 flex flex-col justify-between text-left bg-indigo-950/20 border border-indigo-900/40 p-4 rounded-xl font-sans">
            <div className="space-y-2">
              <div className="flex items-center gap-1 font-sans">
                <span className="text-[10px] font-mono text-indigo-300 uppercase font-black tracking-widest block">Lectura Radiológica</span>
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>
              </div>
              <p className="text-[11.5px] leading-relaxed text-slate-300 font-serif">
                Se evidencia una <strong className="text-white">masa quística gigante multilocular de 15.2 cm x 13.8 cm</strong> de diámetro que abarca gran parte de los segmentos izquierdos del hígado.
              </p>
              <p className="text-[11px] text-indigo-200">
                Presenta una pared de colágeno engrosada con áreas de calcificación parietal arqueada y múltiples cavidades satélites (vesículas hijas), compatible con estadio <strong className="text-white font-mono">CE2 activo de la OMS</strong>. Desplazamiento gástrico adyacente.
              </p>
            </div>

            <div className="mt-2 pt-2 border-t border-indigo-900/30 flex flex-col gap-1 text-[10px] text-slate-400 font-mono">
              <div className="flex justify-between">
                <span>Diámetro de Masa:</span>
                <span className="text-indigo-300 font-bold">152 mm (Medida Gigante)</span>
              </div>
              <div className="flex justify-between">
                <span>Evolución OMS:</span>
                <span className="text-amber-400 font-bold">CE2 Activo Altamente Fértil</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Tooltip */}
        {hoveredZone === 'hydatid_giant_cyst' && (
          <div className="absolute bottom-11 left-4 right-4 bg-slate-900 border border-indigo-500/50 text-[10.5px] text-white p-2.5 rounded shadow-xl pointer-events-none text-left leading-normal z-20 font-sans">
            <span className="font-bold text-indigo-400 block mb-0.5">⚠️ QUISTE HIDATÍDICO GIGANTE CE2</span>
            Estructura con vesículas hijas periféricas en su interior ("patrón en panal de abejas"). Alta fertilidad escolicida con paredes calcificadas. Contraindica punción PAIR.
          </div>
        )}

        <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800/80 text-[10px] text-slate-400 flex justify-between items-center mt-2 font-sans">
          <span>Pase el ratón sobre la lesión quística del lóbulo izquierdo para visualizar detalles diagnósticos.</span>
          <span className="text-indigo-400 font-semibold text-[9px] font-mono">UAM — FJD</span>
        </div>
      </div>
    );
  }

  if (id === '/assets/parasite_pathology.svg') {
    return (
      <div className="relative border border-slate-200 rounded-2xl bg-slate-950 p-4 select-none overflow-hidden min-h-[360px] flex flex-col justify-between shadow-xl">
        <div className="flex justify-between items-center text-xs text-slate-400 border-b border-slate-800 pb-3 font-mono">
          <div className="flex items-center gap-1.5 uppercase">
            <Microscope className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
            <span className="text-[11px] font-bold text-white">Anatomía Patológica Macroscópica</span>
          </div>
          <span className="text-[10px] text-rose-400 bg-rose-950/20 px-1.5 py-0.5 rounded border border-rose-900/40 text-[10px] font-bold">PIEZA QUIRÚRGICA</span>
        </div>

        <div className="flex-1 flex flex-col md:flex-row gap-5 items-stretch justify-center p-3 font-sans">
          {/* Handdrawn SVG representing the pearly white sphere with child vesicles */}
          <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-black shadow-lg h-56 w-72 md:w-[300px] shrink-0 self-center flex items-center justify-center">
            <svg className="h-full w-full" viewBox="0 0 200 200">
              <rect x="0" y="0" width="200" height="200" fill="#0c0a09" />
              
              {/* Extirpated cyst body */}
              <g 
                className="cursor-pointer hover:opacity-95"
                onMouseEnter={() => setHoveredZone('pericyst_membranes')}
                onMouseLeave={() => setHoveredZone(null)}
              >
                {/* Thick collagen pericyst (fibrous host reaction) */}
                <circle cx="100" cy="100" r="70" fill="#f5ede6" stroke="#d6d3d1" strokeWidth="3" opacity="0.9" />
                <circle cx="100" cy="100" r="66" fill="#fdfbf7" stroke="#e7e5e4" strokeWidth="1.5" />
                
                {/* Child vesicles appearing transparent gelatinous inside */}
                {/* Sphere 1 */}
                <circle cx="75" cy="85" r="18" fill="#e0f2fe" fillOpacity="0.45" stroke="#38bdf8" strokeWidth="1" strokeDasharray="2" />
                <circle cx="71" cy="81" r="2" fill="#a7f3d0" /> {/* Protoescolices */}
                {/* Sphere 2 */}
                <circle cx="120" cy="80" r="16" fill="#e0f2fe" fillOpacity="0.45" stroke="#38bdf8" strokeWidth="1" strokeDasharray="2" />
                {/* Sphere 3 */}
                <circle cx="82" cy="120" r="16" fill="#e0f2fe" fillOpacity="0.45" stroke="#38bdf8" strokeWidth="1" strokeDasharray="2" />
                {/* Sphere 4 */}
                <circle cx="125" cy="118" r="19" fill="#e0f2fe" fillOpacity="0.45" stroke="#38bdf8" strokeWidth="1" strokeDasharray="2" />
                
                {/* Arenilla hidatidica (tiny grains at bottom) */}
                <g fill="#7dd3fc" opacity="0.7">
                  <circle cx="95" cy="135" r="1" />
                  <circle cx="102" cy="138" r="0.8" />
                  <circle cx="108" cy="133" r="1.2" />
                  <circle cx="91" cy="128" r="1" />
                </g>
              </g>
            </svg>
          </div>

          {/* Description */}
          <div className="flex-1 flex flex-col justify-between text-left bg-rose-950/10 border border-rose-900/20 p-4 rounded-xl">
            <div className="space-y-1.5 font-sans">
              <span className="text-[10px] font-mono text-rose-400 uppercase font-black tracking-widest block">Examen de la Pieza</span>
              <p className="text-[11px] leading-relaxed text-slate-300 font-serif">
                Se observa una masa globosa de <strong className="text-white">pared blanquecina-nacarada gruesa</strong> e indeformable, correspondiente a la adventicia o pericisto (reacción de defensa de colágeno del huésped).
              </p>
              <p className="text-[11px] text-slate-400">
                En el interior, se halla líquido "de roca" sumamente cristalino característico con múltiples compartimentaciones transparentes (vesículas hijas o germinativas libres), ricas en arenilla hidatídica. 
              </p>
            </div>
            <div className="text-[9px] font-mono text-amber-400 bg-amber-950/20 p-1.5 rounded border border-amber-900/30">
              TÉCNICA DE QUISTE CERRADO: Sin fugas peritoneales.
            </div>
          </div>
        </div>

        {hoveredZone === 'pericyst_membranes' && (
          <div className="absolute bottom-11 left-4 right-4 bg-slate-900 border border-rose-500/40 text-[10px] text-slate-200 p-2 rounded shadow-lg pointer-events-none text-left leading-normal z-20 font-sans">
            <span className="font-bold text-rose-400 block mb-0.5">🔬 PERICISTO & MEMBRANA GERMINAL</span>
            Capa adventicia compactada de colágeno defensivo del hospedador rodeando la endoteca elástica parasitaria. Su extirpación íntegra es la base curativa quirúrgica.
          </div>
        )}

        <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800/80 text-[10px] text-slate-400 flex justify-between items-center mt-2 font-sans">
          <span>Vista macroscópica de la pieza quirúrgica extirpada. Pase el ratón para detalles histológicos.</span>
          <span className="text-rose-400 font-semibold text-[9px] font-mono font-bold">FJD HISTOLOGÍA</span>
        </div>
      </div>
    );
  }

  if (id === '/assets/hydatid_membrane.png') {
    return (
      <div className="border border-slate-200 rounded-xl bg-slate-900 p-5 font-sans text-left space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
          <Layers className="w-4 h-4 text-[#fbbf24]" />
          <h4 className="font-mono text-xs text-slate-200 font-bold uppercase tracking-wider">Estructura Histológica de la Pared del Quiste</h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
            <span className="text-[10px] font-mono text-indigo-400 uppercase font-bold">1. Capa Externa (Pericisto)</span>
            <p className="text-[10px] text-slate-400 leading-relaxed font-serif">
              Tejido conectivo fibroso inflamatorio generado por el propio hospedador (reacción protectora del hígado) que compacta el quiste.
            </p>
          </div>
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
            <span className="text-[10px] font-mono text-amber-400 uppercase font-bold">2. Capa Laminada Cuticular</span>
            <p className="text-[10px] text-slate-400 leading-relaxed font-serif">
              Membrana acelular acelulósica elástica blanquecina gelatinosa, densa y cargada de glucoproteínas parasitarias. Barrera inmunológica selectiva.
            </p>
          </div>
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
            <span className="text-[10px] font-mono text-rose-400 uppercase font-bold">3. Capa Germinativa Interna</span>
            <p className="text-[10px] text-slate-400 leading-relaxed font-serif">
              Capa delgada sincitial activa que produce las vesículas hijas, el fluido hidatídico y genera continuamente los protoescólices infecciosos.
            </p>
          </div>
        </div>

        <div className="p-3.5 bg-amber-950/20 border border-amber-900/40 rounded-xl flex items-center gap-2.5">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span className="text-[10px] text-amber-300 leading-normal">
            💡 <strong>Importancia del Albendazol:</strong> El albendazol atraviesa selectivamente la capa cuticular elástica para envenenar la capa germinal sincitial, destruyendo los microtúbulos de absorción del parásito y matando a los protoescólices antes de que escapen.
          </span>
        </div>
      </div>
    );
  }

  if (id === '/assets/hidatidosis/hydatid_gross_specimen.png') {
    return (
      <div className="relative border border-slate-200 rounded-2xl bg-slate-950 p-4 select-none min-h-[440px] md:min-h-[385px] flex flex-col justify-between shadow-xl">
        <div className="flex flex-col sm:flex-row gap-2 justify-between items-start sm:items-center text-xs text-slate-400 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <Activity className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
            <span className="font-mono tracking-tight text-[11px] uppercase font-bold text-white">Pieza Quirúrgica Macrescópica</span>
          </div>
          <span className="text-[10px] font-mono text-rose-400 bg-rose-950/40 px-2 py-0.5 rounded border border-rose-900/30 font-bold">ROTURA PARCIAL CONFIRMADA</span>
        </div>

        <div className="flex-1 flex flex-col md:flex-row gap-5 items-stretch justify-center p-3 relative">
          <div className="relative rounded-xl border border-slate-800 bg-black shadow-lg h-56 w-72 md:h-60 md:w-[320px] shrink-0 self-center flex items-center justify-center overflow-hidden">
            <img 
              src={id} 
              alt={alt || "Estudio patológico macroscópico del quiste hidatídico"} 
              className="w-full h-full object-contain transition-transform duration-500 hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Pulsating hotspot over lower area of the cyst */}
            <div 
              className="absolute bottom-[25%] left-[45%] -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10"
              onMouseEnter={() => setHoveredZone('hydatid_gross_rupture')}
              onMouseLeave={() => setHoveredZone(null)}
            >
              <span className="absolute inline-flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500/20 opacity-75 animate-ping"></span>
              <span className="absolute inline-flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-600/30 border border-rose-500 animate-pulse"></span>
              <span className="relative flex h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500"></span>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-between text-left bg-rose-950/20 border border-rose-900/40 p-4 rounded-xl relative min-h-[220px]">
            {hoveredZone === 'hydatid_gross_rupture' && (
              <div className="absolute inset-0 bg-slate-900 border border-rose-500/50 p-4 rounded-xl shadow-2xl flex flex-col justify-center z-20 animate-in fade-in zoom-in-95 duration-150 overflow-y-auto">
                <span className="font-extrabold text-rose-400 text-[11px] block mb-1.5">🔬 DETALLES MACROSCÓPICOS:</span>
                <p className="text-[10px] leading-relaxed text-slate-200 font-serif mb-1.5">
                  <strong className="text-amber-400 text-[10.5px]">Zona de Rotura Parcial de la Pared:</strong> Se observa una discontinuidad e irregularidad con desgarro y restos membranales laxos de color amarillo-miel/anaranjado. Esta micro-rotura explica los episodios previos de urticaria pruriginosa autolimitada (por fugas antigénicas intermitentes del fluido hidatídico al torrente) y resalta el riesgo inminente de shock anafiláctico asociado si el quiste gigante se rompiera íntegramente.
                </p>
              </div>
            )}

            <div className="space-y-2">
              <div className="flex items-center gap-1">
                <span className="text-[10px] font-mono text-rose-300 uppercase font-black tracking-widest block font-bold">Hallazgo Macroscópico</span>
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse"></span>
              </div>
              <p className="text-[11.5px] leading-relaxed text-slate-300 font-serif">
                Estructura quística solitaria, redondeada a ligeramente ovoidal, de aspecto traslúcido y blanquecino sobre fondo azul profundo, que muestra desgarros e irregularidades membranosas amarillentas en su extremo inferior, compatibles con rotura parcial de la pared.
              </p>
            </div>
            
            <div className="mt-3 pt-3 border-t border-rose-900/30 flex flex-col gap-1.5 text-[10px] text-slate-400">
              <div className="flex justify-between font-mono">
                <span>Espécimen:</span>
                <span className="text-slate-300">Quiste intacto extirpado por completo</span>
              </div>
              <div className="flex justify-between font-mono">
                <span>Diámetro aprox:</span>
                <span className="text-amber-300 font-bold">150 mm</span>
              </div>
              <div className="flex justify-between font-mono">
                <span>Pared quística:</span>
                <span className="text-emerald-400 font-semibold">Grosor de pericisto irregular</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800/80 text-[10px] text-slate-400 flex justify-between items-center mt-2 flex-wrap gap-2">
          <span>Vista macroscópica real de la pieza quirúrgica extirpada. Pase el ratón sobre el punto para análisis patológico de la fisura.</span>
          <span className="text-rose-400 font-semibold text-[9.5px]">FJD HISTOPATOLOGÍA — 2026</span>
        </div>
      </div>
    );
  }

  if (id === '/assets/hidatidosis/hydatid_microscopic_histology.png') {
    return (
      <div className="relative border border-slate-200 rounded-2xl bg-slate-950 p-4 select-none min-h-[440px] md:min-h-[385px] flex flex-col justify-between shadow-xl">
        <div className="flex flex-col sm:flex-row gap-2 justify-between items-start sm:items-center text-xs text-slate-400 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <Activity className="w-3.5 h-3.5 text-violet-400 animate-pulse" />
            <span className="font-mono tracking-tight text-[11px] uppercase font-bold text-white">Estudio Histopatológico (H&E)</span>
          </div>
          <span className="text-[10px] font-mono text-violet-400 bg-violet-950/40 px-2 py-0.5 rounded border border-violet-900/30 font-bold">DIAGNÓSTICO PATOGNOMÓNICO</span>
        </div>

        <div className="flex-1 flex flex-col md:flex-row gap-5 items-stretch justify-center p-3 relative">
          <div className="relative rounded-xl border border-slate-800 bg-black shadow-lg h-56 w-72 md:h-60 md:w-[320px] shrink-0 self-center flex items-center justify-center overflow-hidden">
            <img 
              src={id} 
              alt={alt || "Estudio histológico de membrana laminar de quiste hidatídico"} 
              className="w-full h-full object-contain transition-transform duration-500 hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Pulsating hotspot over center of histology band */}
            <div 
              className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10"
              onMouseEnter={() => setHoveredZone('hydatid_micro_laminated')}
              onMouseLeave={() => setHoveredZone(null)}
            >
              <span className="absolute inline-flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/20 opacity-75 animate-ping"></span>
              <span className="absolute inline-flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/30 border border-violet-500 animate-pulse"></span>
              <span className="relative flex h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500"></span>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-between text-left bg-violet-950/20 border border-violet-900/40 p-4 rounded-xl relative min-h-[220px]">
            {hoveredZone === 'hydatid_micro_laminated' && (
              <div className="absolute inset-0 bg-slate-900 border border-violet-500/50 p-4 rounded-xl shadow-2xl flex flex-col justify-center z-20 animate-in fade-in zoom-in-95 duration-150 overflow-y-auto">
                <span className="font-extrabold text-violet-400 text-[11px] block mb-1.5">🔬 HALLAZGOS CITOLÓGICOS DETALLADOS:</span>
                <p className="text-[10px] leading-relaxed text-slate-200 font-serif mb-1.5">
                  <strong className="text-amber-400 text-[10.5px]">Membrana Lacto-Cuticular Acelular:</strong> Se trata de una estructura elástica de quiste hidatídico constituida puramente por mucopolisacáridos y quitina secretada por la membrana germinal subyacente. Carece de núcleos o células funcionales, lo que se aprecia como bandas vítreas homogéneas e intensamente rosadas, paralelas u ondulantes. Sirve como un andamiaje escleroso elástico que tolera elevadas presiones internas, pero su dehiscencia o microroturas laminares pueden liberar componentes solubles de alta respuesta alérgica para la persona.
                </p>
              </div>
            )}

            <div className="space-y-2">
              <div className="flex items-center gap-1">
                <span className="text-[10px] font-mono text-violet-300 uppercase font-black tracking-widest block font-bold">Lectura Histológica</span>
                <span className="h-1.5 w-1.5 rounded-full bg-violet-500 animate-pulse"></span>
              </div>
              <p className="text-[11.5px] leading-relaxed text-slate-300 font-serif">
                Pared del quiste hidatídico con la típica estructura acelular e de apariencia intensamente eosinófila (rosa a magenta), con múltiples bandas lamelares ondulantes y paralelas separadas por delgadas hendiduras claras, conformando la membrana laminada externa.
              </p>
            </div>
            
            <div className="mt-3 pt-3 border-t border-violet-900/30 flex flex-col gap-1.5 text-[10px] text-slate-400">
              <div className="flex justify-between font-mono">
                <span>Coloración:</span>
                <span className="text-slate-300">Hematoxilina y Eosina (H&E)</span>
              </div>
              <div className="flex justify-between font-mono">
                <span>Morfología:</span>
                <span className="text-amber-300 font-bold">Cutícula Acelular Laminada</span>
              </div>
              <div className="flex justify-between font-mono">
                <span>Diagnóstico etiológico:</span>
                <span className="text-emerald-400 font-semibold">Exclusivo de Echinococcus ssp.</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800/80 text-[10px] text-slate-400 flex justify-between items-center mt-2 flex-wrap gap-2">
          <span>Vista histológica real teñida. Pase el ratón sobre el punto central para identificar estructuras de membrana.</span>
          <span className="text-violet-400 font-semibold text-[9.5px]">LABORATORIO DE ANATOMÍA PATOLÓGICA</span>
        </div>
      </div>
    );
  }

  // Faculty-uploaded and other ordinary raster images use a neutral viewer.
  // Special teaching diagrams above retain their dedicated interactive UI.
  const isOrdinaryImage = /^(https?:|blob:|data:image\/)/.test(id)
    || /\.(png|jpe?g|webp|gif)(\?.*)?$/i.test(id);
  if (isOrdinaryImage) {
    return (
      <div className="relative border border-slate-200 rounded-2xl bg-slate-950 p-4 shadow-xl overflow-hidden">
        <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-slate-300 border-b border-slate-800 pb-3 mb-3">
          <ImageIcon className="w-4 h-4 text-teal-400" /> Imagen clínica aportada por el profesorado
        </div>
        <div className="min-h-64 max-h-[560px] flex items-center justify-center rounded-xl overflow-hidden bg-black">
          <img
            src={id}
            alt={alt || 'Imagen clínica del caso'}
            className="w-full max-h-[560px] object-contain transition-transform duration-500 hover:scale-[1.02]"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    );
  }

  // Fallback placeholder
  return (
    <div className="w-full h-64 bg-slate-100 flex flex-col items-center justify-center rounded-xl border border-slate-200">
      <Compass className="w-8 h-8 text-slate-300 animate-spin" />
      <span className="text-xs text-slate-400 mt-2">Cargando estudio médico interactivo...</span>
    </div>
  );
};
