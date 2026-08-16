import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  ShieldAlert, 
  GitMerge, 
  FileCheck, 
  CheckCircle, 
  ChevronRight, 
  HelpCircle,
  Activity,
  Heart,
  Layers,
  Sparkles,
  Users,
  Target
} from 'lucide-react';

interface LearningModuleProps {
  caseId: string;
}

export const LearningModule: React.FC<LearningModuleProps> = ({ caseId }) => {
  const [activeSection, setActiveSection] = useState<number>(0);

  // Reset accordion when caseId changes
  useEffect(() => {
    setActiveSection(0);
  }, [caseId]);

  // Define sections according to the selected caseId
  let sections: any[] = [];
  let moduleTitle = "Módulo de Aprendizaje Teórico";
  let moduleSubtitle = "Revisa las directrices y consensos clínicos de la patología.";

  if (caseId === 'CASO-2-FJD-2026') {
    moduleTitle = "Módulo de aprendizaje: Hidatidosis";
    moduleSubtitle = "Haga click en cada uno de los apartados para su expansión.";
    sections = [
      {
        id: 0,
        title: 'Introducción',
        icon: BookOpen,
        color: 'text-indigo-600 bg-indigo-50 border-indigo-100',
        content: (
          <div className="space-y-4 text-slate-700 font-serif leading-relaxed text-xs md:text-sm">
            <p>
              La <strong>hidatidosis o equinococosis</strong> es una enfermedad parasitaria producida por las larvas de la tenia <em>Echinococcus spp</em>. Existen varias especies de <em>Echinococcus</em>, siendo las más importantes <strong>E. granulosus sensu stricto</strong>; <strong>E. multilocularis</strong> (responsable de la equinococosis alveolar) y <strong>E. vogeli/E. oligarthra</strong> (responsables de la equinococosis poliquística o neotropical).
            </p>
            <p>
              La infección se adquiere a través de la vía oral, mediante el consumo de agua o alimentos contaminados con <strong>huevos de la tenia</strong>.
            </p>
            <p>
              La distribución de la infección es cosmopolita (ver mapa de distribución a continuación), afectando a zonas donde el control veterinario de los alimentos no es adecuado y las condiciones higiénico-sanitarias son deficitarias. El huésped definitivo de la tenia adulta son los <strong>cánidos</strong> y los huéspedes intermediarios pueden ser muy variados, siendo los bóvidos, cabras y cerdos los más importantes. El humano actúa como huésped intermediario accidental.
            </p>

            <div className="my-4 p-3.5 bg-slate-50 border border-slate-150 rounded-2xl font-sans">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">🗺️ Mapa de Distribución Global de Echinococcus:</span>
              <img 
                src="/assets/hidatidosis/mapa_distribucion.png" 
                alt="Mapa de Distribución de Echinococcus" 
                className="w-full h-auto rounded-xl shadow-xs border border-slate-200 bg-white"
                referrerPolicy="no-referrer"
              />
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] text-slate-500 border-t border-slate-200 pt-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#902695] shrink-0" />
                  <span>Altamente endémico (<em>E. multilocularis</em> y <em>E. granulosus</em>)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#31603E] shrink-0" />
                  <span>Altamente endémico de <em>E. granulosus</em></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#A4D76E] shrink-0" />
                  <span>Endémico de <em>E. granulosus</em></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#F4A46F] shrink-0" />
                  <span>Endémico de <em>E. multilocularis</em></span>
                </div>
              </div>
            </div>

            <p>
              La enfermedad ocurre tras la ingesta de huevos embrionados y su posterior distribución por vía portal al hígado y a otros órganos por vía sistémica, de tal forma que las lesiones quísticas tienen un lento crecimiento.
            </p>
            <div className="p-4 bg-rose-50/60 border border-rose-100 rounded-xl space-y-2 text-slate-800">
              <strong className="font-sans text-rose-900 block text-xs uppercase tracking-wider">📋 Factores de riesgo:</strong>
              <ul className="list-disc pl-5 font-sans text-xs space-y-1.5 text-slate-700">
                <li>Personas que viven en zonas endémicas.</li>
                <li>Consumo de agua o alimentos contaminados.</li>
                <li>Veterinarios/matarifes.</li>
              </ul>
            </div>

            <div className="my-4 p-3.5 bg-slate-50 border border-slate-150 rounded-2xl font-sans">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">🔄 Ciclo de Transmisión Biológica de Echinococcus granulosus:</span>
              <img 
                src="/assets/hidatidosis/ciclo_biologico.png" 
                alt="Ciclo de Transmisión y Ciclo Biológico de Echinococcus granulosus" 
                className="w-full h-auto rounded-xl shadow-xs border border-slate-200 bg-white"
                referrerPolicy="no-referrer"
              />
              <p className="mt-2 text-[11px] text-slate-500 leading-relaxed font-sans">
                El ciclo biológico involucra un huésped definitivo —los cánidos, que albergan la tenia adulta y eliminan huevos embrionados por las heces— y huéspedes intermediarios, principalmente ovinos, caprinos, bovinos o porcinos, en cuyos órganos se desarrollan los quistes hidatídicos. El ser humano actúa como huésped intermediario accidental y habitualmente no contribuye al mantenimiento del ciclo.
              </p>
            </div>
          </div>
        )
      },
      {
        id: 1,
        title: 'Presentación clínica',
        icon: Heart,
        color: 'text-rose-600 bg-rose-50 border-rose-100',
        content: (
          <div className="space-y-4 text-slate-700 font-serif leading-relaxed text-xs md:text-sm">
            <p>
              La hidatidosis afecta a diferentes órganos y tejidos. El más frecuente es el <strong>hígado (62%)</strong>, seguido del <strong>pulmón (20%)</strong>, bazo, músculos y huesos, corazón, cerebro y otros.
            </p>
            <p>
              Habitualmente las manifestaciones clínicas se originan por dos motivos:
            </p>
            <ol className="list-decimal pl-5 font-sans text-xs space-y-1.5 text-slate-700">
              <li><strong>lesiones ocupantes de espacio</strong>, debido al crecimiento de las lesiones quísticas;</li>
              <li><strong>fenómenos inmunoalérgicos</strong>, debido a la reacción del organismo frente a antígenos parasitarios.</li>
            </ol>
            <p>
              En función de la localización y el tamaño de la lesión, así es la presentación clínica.
            </p>
            <p>
              La <strong>hidatidosis hepática</strong> suele ser asintomática en sus fases más iniciales, originando clínica significativa cuando el quiste se complica, bien porque entra en contacto con la vía biliar, bien porque tiene una <strong>fisura/rotura</strong> que facilita el escape de las formas parasitarias y su contacto con la sangre y los tejidos adyacentes, bien porque haya una sobreinfección del quiste.
            </p>
            <p>
              La <strong>hidatidosis pulmonar</strong> puede manifestarse con tos y, cuando el quiste se abre a la vía aérea puede haber expectoración con contenido quístico (<strong>vómica</strong>).
            </p>
            <p>
              Las lesiones en corazón, pericardio, huesos, partes blandas, etcétera se ponen de manifiesto de múltiples maneras, debido a la ocupación del espacio y, también como <strong>crisis anafilácticas/alérgicas graves</strong>.
            </p>
          </div>
        )
      },
      {
        id: 2,
        title: 'Diagnóstico',
        icon: Activity,
        color: 'text-violet-600 bg-violet-50 border-violet-100',
        content: (
          <div className="space-y-4 text-slate-700 font-serif leading-relaxed text-xs md:text-sm">
            <p>
              El diagnóstico se realiza mediante una <strong>prueba de imagen</strong>, bien sea con ecografía, TC, RNM o radiología simple. Actualmente, el empleo de la ecografía se ha extendido por todas las zonas endémicas, al ser una técnica sencilla y barata, permitiendo además hacer una clasificación del estadio de la enfermedad, algo muy relevante a la hora de decidir una estrategia terapéutica.
            </p>
            <p>
              Según la clasificación de la OMS los quistes se clasifican en tres estadios: <strong>activos (1 y 2)</strong>, <strong>de transición (3a y 3b)</strong> e <strong>inactivos (4 y 5)</strong>, habiendo una correlación entre los hallazgos ecográficos, de la TC y la RNM.
            </p>
            
            <div className="my-4 p-3.5 bg-slate-50 border border-slate-150 rounded-2xl font-sans">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">📊 Clasificación de Gharbi y Consenso OMS-IWGE para Quistes Hidatídicos:</span>
              <img 
                src="/assets/hidatidosis/clasificacion_quistes.png" 
                alt="Clasificación de Gharbi y OMS de Quistes Hidatídicos" 
                className="w-full h-auto rounded-xl shadow-xs border border-slate-200 bg-white"
                referrerPolicy="no-referrer"
              />
              <p className="mt-2 text-[11px] text-slate-500 leading-relaxed font-sans">
                Consenso comparativo que correlaciona los estadios clásicos de Gharbi (I a V), la clasificación internacional estandarizada de la OMS-IWGE (CE1 a CE5), la morfología y actividad del quiste (quistes uniloculares con arena hidatídica, vesículas hijas/panal de abeja, desprendimiento de membrana con signo de camalote, matriz sólida y degeneración, o pared calcificada) y su visualización mediante ultrasonido (US), resonancia magnética (MRI) y tomografía computarizada (CT).
              </p>
            </div>
            <p>
              Recientemente se han incorporado los estudios de imagen mediante el <strong>PET-TAC</strong>, que ayudan en el diagnóstico y evolución de la equinococosis alveolar de forma particular.
            </p>
            <p>
              El <strong>diagnóstico serológico</strong> se realiza mediante la detección de anticuerpos en el suero frente a <em>E. granulosus</em>, habitualmente mediante técnicas de ELISA o hemaglutinación (IHA). Su sensibilidad oscila entre el <strong>85% y el 98% en la localización hepática</strong>, pero disminuye de forma muy significativa en quistes pulmonares, lesiones inactivas/calcificadas, enfermedad muy localizada o quistes intactos. De acuerdo con las indicaciones del CDC, una serología negativa no excluye el diagnóstico de equinococosis, por lo que estas pruebas inmunológicas no deben interpretarse de manera aislada, sino en estricta correlación con los hallazgos clínicos y las pruebas de imagen.
            </p>
            <p>
              El estudio del contenido de los quistes ofrece un diagnóstico parasitológico de certeza, pero en raras ocasiones es necesario para establecer el diagnóstico.
            </p>
          </div>
        )
      },
      {
        id: 3,
        title: 'Tratamiento',
        icon: CheckCircle,
        color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
        content: (
          <div className="space-y-4 text-slate-700 font-serif leading-relaxed text-xs md:text-sm">
            <p>
              El tratamiento de la hidatidosis debe realizarse de forma conjunta entre <strong>infectólogos, radiólogos intervencionistas, cirujanos y microbiólogos</strong>.
            </p>
            <p>
              Las posibilidades de tratamiento incluyen:
            </p>
            <ol className="list-decimal pl-5 font-sans text-xs space-y-1.5 text-slate-700">
              <li>los fármacos antiparasitarios, fundamentalmente <strong>albendazol y praziquantel</strong>;</li>
              <li>el drenaje percutáneo con instilación de sustancias escolicidas, técnica conocida como <strong>PAIR</strong> (Punción-Aspiración-Instilación-Reaspiración);</li>
              <li>y la <strong>cirugía</strong>.</li>
            </ol>
            <p>
              La decisión de emplear una u otras, así como la secuencia de estas depende del <strong>tamaño del quiste, su localización, su estadio de actividad y de los medios técnicos y quirúrgicos disponibles</strong>.
            </p>
            <p>
              En general, los quistes activos o en transición menores de 5 cm pueden tratarse inicialmente con antiparasitarios (albendazol). Cuando su tamaño es superior a 5 cm requieren, además del antiparasitario un tratamiento intervencionista, bien PAIR o bien cirugía, según su localización y disponibilidad de técnicas. Los quistes inactivos no precisan tratamiento, tan sólo seguimiento clínico y radiológico.
            </p>
            
            <div className="my-4 p-3.5 bg-slate-50 border border-slate-150 rounded-2xl font-sans">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">📋 Algoritmo Terapéutico para Quistes Hidatídicos (CE) (Consenso OMS-IWGE):</span>
              <img 
                src="/assets/hidatidosis/esquema_tratamiento.png" 
                alt="Algoritmo de tratamiento de Quistes Hidatídicos" 
                className="w-full h-auto rounded-xl shadow-xs border border-slate-200 bg-white"
                referrerPolicy="no-referrer"
              />
              <p className="mt-2 text-[11px] text-slate-500 leading-relaxed font-sans">
                Esquema de manejo de la equinococosis quística estratificado de acuerdo a la estadificación ecográfica de la OMS-IWGE, considerando el tamaño de la lesión, la actividad biológica y las técnicas disponibles para la remisión quirúrgica («no abierta» frente a «abierta»).
              </p>
            </div>
            <p>
              El tratamiento de la <strong>equinococosis alveolar</strong> es siempre más complejo y requiere el concurso de especialistas. En general, es preciso un tratamiento quirúrgico y antiparasitarios durante prolongados períodos de tiempo.
            </p>
          </div>
        )
      },
      {
        id: 4,
        title: 'Prevención',
        icon: ShieldAlert,
        color: 'text-blue-600 bg-blue-50 border-blue-100',
        content: (
          <div className="space-y-4 text-slate-700 font-serif leading-relaxed text-xs md:text-sm">
            <p>
              La prevención de la enfermedad se realiza mediante el control de la población canina, su desparasitación periódica, y con campañas de detección y control de los perros vagabundos.
            </p>
            <p>
              Es importante también evitar los mataderos clandestinos y las matanzas caseras no controladas por veterinarios. Recoger los animales muertos y adoptar estrictas medidas de higiene y control de alimentos para evitar que los humanos ingieran alimentos o agua contaminada con huevos infectivos de la tenia.
            </p>
          </div>
        )
      },
      {
        id: 5,
        title: 'Evolución del caso clínico',
        icon: Sparkles,
        color: 'text-amber-600 bg-amber-50 border-amber-100',
        content: (
          <div className="space-y-4 text-slate-700 font-serif leading-relaxed text-xs md:text-sm">
            <p>
              El paciente recibió tratamiento con <strong>albendazol</strong>, a la dosis de <strong>800 mg al día</strong> durante una semana antes de someterse a un tratamiento quirúrgico curativo, que se realizó sin complicaciones.
            </p>
            <p>
              Posteriormente se mantuvo el tratamiento antiparasitario durante <strong>dos meses</strong> y se hizo un seguimiento clínico y radiológico anual durante <strong>cinco años</strong>.
            </p>
          </div>
        )
      },
      {
        id: 6,
        title: 'Bibliografía',
        icon: Layers,
        color: 'text-slate-600 bg-slate-50 border-slate-100',
        content: (
          <div className="space-y-3 font-sans text-xs text-slate-700">
            <div className="space-y-2.5 font-serif text-[11.5px] text-slate-600 leading-relaxed">
              <div className="p-2 bg-slate-50 border border-slate-150 rounded-lg">
                <span className="font-mono text-[9px] font-bold text-slate-400 block mb-0.5">1. REVISIÓN GASTROINTESTINAL (2025)</span>
                Aziz H, Seda P, Aswani Y, Gosse MD, Krishnakumari AJ, Pawlik TM. <strong>Cystic echinococcosis of the liver.</strong> J Gastrointest Surg. 2025 Mar;29(3):101974. doi: 10.1016/j.gassur.2025.101974. Epub 2025 Jan 27. PMID: 39864780.
              </div>
              <div className="p-2 bg-slate-50 border border-slate-150 rounded-lg">
                <span className="font-mono text-[9px] font-bold text-slate-400 block mb-0.5">2. REVISIÓN METODOLÓGICA (2024)</span>
                Badwaik N, Gharde P, Shinde RK, Tayade H, Navandhar PS, Patil M. <strong>Hydatid Cyst or Echinococcosis: A Comprehensive Review of Transmission, Clinical Manifestations, Diagnosis, and Multidisciplinary Treatment.</strong> Cureus. 2024 Jul 2;16(7):e63713. doi: 10.7759/cureus.63713. PMID: 39099980; PMCID: PMC11294710.
              </div>
              <div className="p-2 bg-slate-50 border border-slate-150 rounded-lg">
                <span className="font-mono text-[9px] font-bold text-slate-400 block mb-0.5">3. REVISIÓN PARASITARIA (2023)</span>
                Govindasamy A, Bhattarai PR, John J. <strong>Liver cystic echinococcosis: a parasitic review.</strong> Ther Adv Infect Dis. 2023 May 11;10:20499361231171478. doi: 10.1177/20499361231171478. PMID: 37197609; PMCID: PMC10184195.
              </div>
              <div className="p-2 bg-slate-50 border border-slate-150 rounded-lg">
                <span className="font-mono text-[9px] font-bold text-slate-400 block mb-0.5">4. REVISIÓN RADIOLÓGICA (2025)</span>
                Baykan AH, Aydin E, Koc M, Sahin H, Karul A, Baykan ME, Ikizceli T, Erturk SM. <strong>Hydatid disease: imaging, treatment, and beyond.</strong> Clin Radiol. 2025 Jan;80:106748. doi: 10.1016/j.crad.2024.106748. Epub 2024 Nov 12. PMID: 39631363.
              </div>
            </div>
          </div>
        )
      }
    ];
  } else {
    // Default Case (Case 1: Amebiasis)
    moduleTitle = "Módulo de Aprendizaje: Absceso Hepático Amebiano";
    sections = [
      {
        id: 0,
        title: '1. Introducción y Epidemiología',
        icon: BookOpen,
        color: 'text-teal-600 bg-teal-50 border-teal-100',
        content: (
          <div className="space-y-4 text-slate-700 font-serif leading-relaxed text-xs md:text-sm">
            <p>
              La amebiasis es una infección parasitaria cosmopolita causada por el protozoo <strong><i>Entamoeba histolytica</i></strong>. Es especialmente prevalente en regiones de clima cálido y templado de países en vías de desarrollo con saneamiento ambiental deficiente.
            </p>
            <div className="p-3.5 bg-teal-50/50 rounded-xl border border-teal-100">
              <strong className="font-sans text-teal-900 block mb-1 text-xs uppercase tracking-wider">Mecanismo de Infección:</strong>
              La transmisión se produce por vía feco-oral mediante la ingesta de agua o alimentos contaminados con quistes maduros viables procedentes de portadores asintomáticos o enfermos. Los quistes son altamente resistentes al cloro clínico y a la acidez gástrica.
            </div>
            <p>
              Al regresar de viajes prolongados por zonas endémicas, como Centroamérica o Sudamérica (p. ej., cuenca del Amazonas o áreas rurales andinas de Colombia), la aparición de un síndrome febril de origen desconocido obliga a descartar amebiasis invasiva extraintestinal, incluso meses después del retorno.
            </p>
          </div>
        )
      },
      {
        id: 1,
        title: '2. Fisiopatología del Absceso Hepático Extra-intestinal',
        icon: ShieldAlert,
        color: 'text-[#eb5d20] bg-orange-50 border-orange-100',
        content: (
          <div className="space-y-4 text-slate-700 font-serif leading-relaxed text-xs md:text-sm">
            <p>
              Tras la excistación en el intestino delgado, los trofozoítos invaden la mucosa del colon utilizando proteínas de adhesión celular (lectina de galactosa/N-acetil-D-galactosamina) y destruyendo el tejido con amebaporos y proteasas.
            </p>
            <p>
              La penetración vascular permite a los parásitos acceder a las vénulas mesentéricas, viajando vía <strong>circulación portal</strong> directa al hígado, donde quedan retenidos principalmente en los sinusoides del lóbulo derecho debido a la corriente hemodinámica portal.
            </p>
            <div className="p-3.5 bg-rose-50/50 rounded-xl border border-rose-100">
              <strong className="font-sans text-rose-900 block mb-1 text-xs uppercase tracking-wider">Formación del pus de "Pasta de Anchoas":</strong>
              Los trofozoítos lisan el tejido hepático circundante, lo que desencadena una intensa reacción inflamatoria. La mezcla de hepatocitos destruidos, eritrocitos lisados y restos necróticos purulentos libres de gérmenes bacterianos conforma el clásico líquido espeso y pardo achocolatado (pus en pasta de anchoas).
            </div>
          </div>
        )
      },
      {
        id: 2,
        title: '3. Clínico-Diferencial: Amebiano vs Piógeno',
        icon: GitMerge,
        color: 'text-sky-600 bg-sky-50 border-sky-100',
        content: (
          <div className="space-y-4 text-slate-700 font-serif leading-relaxed text-xs md:text-sm">
            <p>
              Es fundamental diferenciar clínicamente el absceso amebiano del bacteriano o piógeno para pautar el tratamiento correcto de forma rápida:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-[11.5px] font-sans border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 font-mono text-[9px] uppercase">
                    <th className="py-2 px-3">Característica</th>
                    <th className="py-2 px-3 text-teal-700">Absceso Amebiano</th>
                    <th className="py-2 px-3 text-orange-700">Absceso Piógeno (Bacteriano)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150">
                  <tr className="hover:bg-slate-50/35">
                    <td className="py-2.5 px-3 font-semibold text-slate-700">Epidemiología</td>
                    <td className="py-2.5 px-3">Varón joven (18-40 años), viaje reciente a zona tropical.</td>
                    <td className="py-2.5 px-3">Mayores de 50 años, de origen biliar o quirúrgicos alternativos.</td>
                  </tr>
                  <tr className="hover:bg-slate-50/35">
                    <td className="py-2.5 px-3 font-semibold text-slate-700">Aparición</td>
                    <td className="py-2.5 px-3">Único grande (generalmente lóbulo derecho posterior).</td>
                    <td className="py-2.5 px-3">Múltiples de menor tamaño, bilaterales progresivos.</td>
                  </tr>
                  <tr className="hover:bg-slate-50/35">
                    <td className="py-2.5 px-3 font-semibold text-slate-700">Líquido de punción</td>
                    <td className="py-2.5 px-3 font-bold text-slate-600">Inodoro, denso, marrón-achocolatado ("pasta de anchoas").</td>
                    <td className="py-2.5 px-3 font-medium text-orange-700">Fétido, amarillo-verdoso rancio, polimicrobiano activo.</td>
                  </tr>
                  <tr className="hover:bg-slate-50/35">
                    <td className="py-2.5 px-3 font-semibold text-slate-700">Diarrea/Disentería</td>
                    <td className="py-2.5 px-3">Ausente en más del 80% al momento del diagnóstico.</td>
                    <td className="py-2.5 px-3">Ausente.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )
      },
      {
        id: 3,
        title: '4. Diagnóstico Moderno en el Laboratorio',
        icon: FileCheck,
        color: 'text-purple-600 bg-purple-50 border-purple-100',
        content: (
          <div className="space-y-4 text-slate-700 font-serif leading-relaxed text-xs md:text-sm">
            <p>
              El diagnóstico confirmatorio es microbiológico e inmunológico, apoyado siempre por las pruebas de imagen:
            </p>
            <ul className="space-y-2 font-serif text-slate-600 pl-4 list-disc text-xs">
              <li>
                <strong className="font-sans text-slate-800">Serología de Anticuerpos en Suero:</strong> Es la prueba indirecta más sensible (&gt;95% de positividad tras 7-10 días de evolución clínica). Se realiza mediante ELISA o IFI.
              </li>
              <li>
                <strong className="font-sans text-slate-800">PCR en Líquido de Aspirado:</strong> Permite la diferenciación específica de <i>E. histolytica</i> frente a especies no invasivas como <i>E. dispar</i> o <i>E. moshkovskii</i> con máxima precisión.
              </li>
              <li>
                <strong className="font-sans text-slate-800">Coproparasitológico Fecal:</strong> Habitualmente negativo durante el absceso hepático extraintestinal. Un examen negativo de heces no descarta un absceso de origen amebiano.
              </li>
            </ul>
          </div>
        )
      },
      {
        id: 4,
        title: '5. Tratamiento Secuencial Bifásico',
        icon: CheckCircle,
        color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
        content: (
          <div className="space-y-4 text-slate-700 font-serif leading-relaxed text-xs md:text-sm">
            <p>
              La amebiasis invasiva requiere un enfoque estructurado de dos fases secuenciales obligadas para lograr la curación biológica y médica definitiva:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3.5 bg-rose-50/40 rounded-xl border border-rose-100/50 space-y-1.5">
                <span className="text-[10px] uppercase tracking-wider font-bold font-mono text-rose-700 block">Fase 1: Amebicida Tisular</span>
                <p className="text-[11.5px] leading-relaxed text-slate-600">
                  Lisis del parásito invasor en el parénquima hepático o la pared de colon.
                </p>
                <div className="font-sans font-bold text-xs text-rose-800 bg-rose-100/50 px-2 py-1 rounded">
                  Metronidazol 500-750 mg IV/VO c/8h o Tinidazol 2g VO c/24h por 7-10 días.
                </div>
              </div>

              <div className="p-3.5 bg-emerald-50/40 rounded-xl border border-emerald-100/50 space-y-1.5">
                <span className="text-[10px] uppercase tracking-wider font-bold font-mono text-emerald-700 block">Fase 2: Amebicida Luminal</span>
                <p className="text-[11.5px] leading-relaxed text-slate-600">
                  Eliminación de la forma quística de colon para atajar recidivas y frenar la transmisión comunitaria.
                </p>
                <div className="font-sans font-bold text-xs text-emerald-800 bg-emerald-100/50 px-2 py-1 rounded">
                  Paramomicina 500 mg VO c/8h por 7 días o Iodoquinol 650 mg VO c/8h por 20 días.
                </div>
              </div>
            </div>
            <div className="p-3.5 bg-blue-50 border border-blue-100 rounded-xl flex items-start gap-2 text-[11px] text-blue-800 leading-relaxed font-serif">
              <span className="font-bold font-sans text-blue-900 block shrink-0 mt-0.5">ℹ️ Indicaciones de Drenaje:</span>
              Reservado exclusivamente para colecciones mayores de 5-10 cm con alto peligro de vaciado peritoneal, sospecha de sepsis piógena añadida, localización en el lóbulo hepático izquierdo (cercano al pericardio), o si hay mala respuesta al metronidazol tras 72 horas.
            </div>
          </div>
        )
      }
    ];
  }

  return (
    <div className="border border-slate-200 bg-white rounded-3xl overflow-hidden shadow-md text-left">
      {/* Module Title Cover */}
      <div className="bg-slate-900 px-6 py-5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#00a396]" />
          <h3 className="font-bold text-white text-xs md:text-[13px] font-sans uppercase tracking-wider">
            {moduleTitle}
          </h3>
        </div>
        <span className="text-[9px] font-mono bg-slate-950 text-slate-400 px-2.5 py-0.5 rounded-full border border-slate-800">
          UAM-TROPICAL
        </span>
      </div>

      <div className="p-5 md:p-6 space-y-6">
        <p className="text-xs md:text-[13px] text-slate-600 font-serif leading-relaxed">
          {moduleSubtitle} Haz clic en cada uno de los apartados teóricos del currículo clínico para revisar los conceptos fundamentales:
        </p>

        {/* Accordion Layout */}
        <div className="space-y-2">
          {sections.map((sect) => {
            const IconComp = sect.icon;
            const isOpen = activeSection === sect.id;

            return (
              <div 
                key={sect.id} 
                className={`border rounded-2xl transition-all overflow-hidden ${
                  isOpen ? 'border-[#00a396]/40 shadow-xs bg-slate-50/5' : 'border-slate-100 hover:border-slate-200'
                }`}
              >
                {/* Header click bar */}
                <button
                  type="button"
                  onClick={() => setActiveSection(sect.id)}
                  className="w-full px-4 py-3.5 flex items-center justify-between text-left transition-colors hover:bg-slate-50/50 cursor-pointer text-slate-800"
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`p-1.5 rounded-lg border leading-none shrink-0 ${sect.color}`}>
                      <IconComp className="w-4 h-4" />
                    </div>
                    <span className="font-sans font-bold text-slate-800 text-xs md:text-sm tracking-tight">
                      {sect.title}
                    </span>
                  </div>
                  <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-90 text-[#00a396]' : ''}`} />
                </button>

                {/* Subcontent block */}
                {isOpen && (
                  <div className="px-5 pb-5 pt-1.5 border-t border-slate-100 bg-white">
                    {sect.content}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
