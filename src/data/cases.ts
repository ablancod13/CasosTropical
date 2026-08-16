import { CaseStudy } from '../types';

export const hidatidosisTcAbdominalDataUri = "/assets/hidatidosis/hidatidosis_tc_abdominal.png";

export const allCases: CaseStudy[] = [
  {
    id: 'CASO-1-FJD-2026',
    title: 'Caso 1: Varón de 25 años con fiebre elevada tras estancia de dos meses en Colombia',
    institution: 'División de Enfermedades Infecciosas — Fundación Jiménez Díaz',
    category: 'Enfermedades Infecciosas / Medicina Tropical',
    difficulty: 'Fácil',
    author: 'Dr. Miguel Górgolas Hernández-Mora & Dr. Miguel Morante Ruiz',
    publicationDate: '1 de Junio, 2026',
    patientRecord: {
      age: 25,
      sex: 'Masculino',
      chiefComplaint: 'Fiebre elevada de una semana de evolución, escalofríos y malestar general tras regresar de Colombia.',
      historyOfPresentIllness: 'Paciente varón de 25 años, informático de profesión, sin enfermedades previas importantes. Consulta por picos febriles de hasta 39 °C de una semana de evolución, de predominio vespertino, con escalofríos, malestar general y sudoración profusa tras la toma de paracetamol o ibuprofeno. Había estado de viaje por todo el territorio de Colombia durante dos meses, habiendo visitado zonas rurales y amazónicas. Durante su estancia en el Amazonas realizó profilaxis antipalúdica con atovaquona/proguanil, habiendo completado 5 días más después de salir de la zona endémica. Regresó del viaje hace dos semanas. No refiere dolor de cabeza (salvo concomitante con picos térmicos), dolor de garganta, lesiones cutáneas, tos, diarrea, ni molestias urinarias.',
      pastMedicalHistory: [
        'Sin antecedentes médicos de interés.',
        'Antecedentes quirúrgicos: Cirugía de menisco previa.',
        'Sin medicación crónica ni alergias conocidas.',
        'Vacunación completa según calendario oficial, incluyendo: Fiebre amarilla, Fiebre tifoidea (oral), Hepatitis A (dos dosis), Dengue (dos dosis), Chikungunya (una dosis) y Cólera (dos dosis).'
      ],
      physicalExam: 'Tª: 38.5 °C. FC: 112 lpm. PA: 120/65 mmHg. FR: 18 rpm. SatO2: 95% en aire ambiente.\n\nAspecto general: Sudoroso, débil, consciente y profundamente orientado en tiempo y espacio.\nCardiovascular: Taquicardia sinusal rítmica, sin soplos ni ruidos sobreañadidos.\nPulmonar: Murmullo vesicular conservado bilateralmente sin ruidos de estasis.\nAbdomen: Se palpa hepatomegalia dolorosa a la palpación profunda, que sobresale 1 cm por debajo del reborde costal anterior. Ruidos hidroaéreos normales. Sin defensa ni signos de irritación peritoneal.\nPiel y Extremidades: Sin lesiones cutáneas, petequias, ni exantemas.',
      vitals: {
        heartRate: 112,
        bloodPressure: '120/65',
        respiratoryRate: 18,
        temperature: '38.5 °C',
        oxygenSaturation: 95
      }
    },
    stages: [
      {
        id: 1,
        title: 'Fase I: Evaluación Inicial y Razonamiento del Síndrome Febril',
        narrative: 'El paciente acude por síndrome febril de origen tropical tras regresar de zona endémica en Colombia. Al ingreso, el examen físico muestra taquicardia (112 lpm), fiebre de 38.5 °C y hepatomegalia de 1 cm levemente dolorosa. Se solicitan hemocultivos seriados, frotis de sangre periférica inmediata, así como analítica de sangre y orina estándar.',
        imageUrls: ['/assets/blood_smear.svg'],
        imageCaptions: ['Frotis de sangre periférica (Gota gruesa / Extensión): Negativo para trofozoítos de *Plasmodium falciparum* y formas intraeritrocíticas. No se observan filarias ni espiroquetas.'],
        labs: [
          { name: 'Leucocitos', value: '12,500', unit: '/mm³', referenceRange: '3,500 - 12,000', status: 'high' },
          { name: 'Hematíes', value: '3.8', unit: 'M/mm³', referenceRange: '4.3 - 5.9', status: 'low' },
          { name: 'Hemoglobina', value: '12.5', unit: 'g/dL', referenceRange: '13.0 - 17.0', status: 'low' },
          { name: 'Hematocrito', value: '36', unit: '%', referenceRange: '39 - 50', status: 'low' },
          { name: 'Plaquetas', value: '460,000', unit: '/mm³', referenceRange: '150,000 - 450,000', status: 'high' },
          { name: 'VSG', value: '50', unit: 'mm/h', referenceRange: '< 20', status: 'high' },
          { name: 'Creatinina', value: '1.7', unit: 'mg/dL', referenceRange: '0.67 - 1.17', status: 'high' },
          { name: 'Urea', value: '55', unit: 'mg/dL', referenceRange: '17 - 49', status: 'high' },
          { name: 'Filtrado Glomerular (FG)', value: '69', unit: 'mL/min', referenceRange: '> 90', status: 'low' },
          { name: 'AST', value: '50', unit: 'U/L', referenceRange: '< 40', status: 'high' },
          { name: 'ALT', value: '67', unit: 'U/L', referenceRange: '< 41', status: 'high' },
          { name: 'Fosfatasa Alcalina', value: '150', unit: 'U/L', referenceRange: '40 - 129', status: 'high' },
          { name: 'GGT', value: '125', unit: 'U/L', referenceRange: '< 60', status: 'high' },
          { name: 'Proteína C Reactiva (PCR)', value: '3', unit: 'mg/dL', referenceRange: '< 0.5', status: 'high' }
        ],
        question: {
          id: 'q1',
          text: 'Tras obtener dos hemocultivos y un frotis de sangre periférica donde no se observaron formas parasitarias intraeritrocíticas, habiendo iniciado monitorización y suero intravenoso, ¿cuál de las siguientes estrategias le parece la más adecuada?',
          options: [
            'Iniciar tratamiento empírico inmediato con ceftriaxona intravenosa (2g/24h) por sospecha de sepsis bacteriana de origen urinario.',
            'Iniciar tratamiento antiparasitario empírico con artesunato intravenoso por sospecha de malaria grave *falciparum* refractaria.',
            'Realizar una prueba de imagen abdominal (ecografía o tomografía computarizada) para investigar la hepatomegalia dolorosa.',
            'Mantener una actitud expectante en observación estrecha sin realizar más pruebas hasta recibir el resultado final de los hemocultivos.'
          ],
          correctIndex: 2,
          explanation: 'La respuesta correcta es realizar una prueba de imagen abdominal. El paciente presenta hepatomegalia dolorosa acompañada de una analítica con elevación moderada de transaminasas (AST/ALT), marcada colestasis (FA y GGT elevadas) y reactantes de fase aguda. \n\n- Iniciar ceftriaxona empírica (Opción A) es una conducta equivocada que puede enmascarar cultivos y retrasar el diagnóstico definitivo del foco de fiebre. \n- Iniciar artesunato (Opción B) es inadecuado porque el paciente realizó correctamente la profilaxis y tiene múltiples frotis, antígenos y pruebas moleculares negativas para malaria.\n- La ecografía y la tomografía son esenciales para descartar una colección intrahepática (absceso hepático bacteriano o amebiano).'
        },
        clinicalPearls: [
          'En un paciente viajero procedente de zona endémica con fiebre persistente y hepatomegalia dolorosa con alteración del perfil de transaminasas y colestasis, la ecografía abdominal coordinada con TC es la prioridad diagnóstica.',
          'La profilaxis antipalúdica guiada correctamente disminuye drásticamente el riesgo de infección grave por *P. falciparum*, permitiendo orientar el diagnóstico diferencial hacia otras patologías endémicas.'
        ]
      },
      {
        id: 2,
        title: 'Fase II: El Hallazgo de la Colección Hepática',
        narrative: 'La tomografía computarizada (TC) de abdomen y pelvis confirma la sospecha clínica al evidenciar la presencia de una gran colección intrahepática de 10 cm de diámetro máximo, con edema perilesional marcado, localizada en la zona posterior del lóbulo hepático derecho. \n El diagnóstico diferencial de esta gran colección incluye el absceso bacteriano (piógeno) o el amebiano (infección invasora por *Entamoeba histolytica*), con implicaciones terapéuticas y pronósticas radicalmente distintas.',
        imageUrls: ['/assets/ct_liver_abscess.svg'],
        imageCaptions: ['Tomografía computarizada (TC) de abdomen: Muestra una gran lesión quística (colección líquida hipodensa de 10 cm) en la porción posterior del lóbulo hepático derecho con engrosamiento y edema de la pared.'],
        question: {
          id: 'q2',
          text: 'Ante el hallazgo en la TC de un absceso hepático posterior de 10 cm en este paciente, ¿cuál de las siguientes es la recomendación diagnóstica y terapéutica más adecuada?',
          options: [
            'Prescribir tratamiento antibiótico empírico con ceftriaxona intravenosa únicamente, posponiendo cualquier manejo invasivo.',
            'Iniciar tratamiento empírico combinado con ceftriaxona y metronidazol sin realizar drenaje, ya que la curación médica siempre es exitosa en colecciones grandes.',
            'Solicitar interconsulta urgente con radiología intervencionista para realizar un drenaje percutáneo, e iniciar antibioterapia empírica con ceftriaxona y metronidazol.',
            'Efectuar un estudio serológico y coproparasitológico exclusivo de las heces, demorando el inicio de antibióticos hasta obtener resultados microbiológicos.'
          ],
          correctIndex: 2,
          explanation: 'La respuesta correcta es solicitar interconsulta con radiología intervencionista para drenaje percutáneo, además de iniciar ceftriaxona y metronidazol empíricos. \n\n- Las colecciones hepáticas de gran tamaño (>5-10 cm), como el absceso de 10 cm de este paciente, raramente se curan con farmacoterapia exclusiva y presentan un riesgo inminente de ruptura intraperitoneal o diseminación bacterémica.\n- El drenaje percutáneo evacuador guiado por catéter proporciona descompresión inmediata, disminuye síntomas y permite el análisis microbiológico directo del material purulento (para amebas, bacterias aerobias y anaerobias).\n- El tratamiento antimicrobiano combinado cubre tanto origen bacteriano piógeno como amebiano de forma simultánea.'
        },
        clinicalPearls: [
          'Los abscesos de gran tamaño (>5-10 cm) tienen indicación absoluta de drenaje percutáneo evacuador urgente, salvaguardando al paciente de una peritonitis purulenta secundaria a rotura.',
          'El metronidazol es el fármaco de elección para amebiasis tisular hepática, asociando ceftriaxona para cubrir translocación o sepsis bacteriana colateral de origen intestinal.'
        ]
      },
      {
        id: 3,
        title: 'Fase III: Manejo y Resolución Microbiológica',
        narrative: 'El paciente ingresa en planta convencional y es sometido a drenaje percutáneo evacuador por radiología intervencionista, obteniéndose 60 ml de un líquido viscoso, purulento y con el característico color marrón achocolatado (típico pus en "pasta de anchoas"). El material se envía con urgencia al laboratorio de microbiología.\n\nEl estudio microscópico directo del material extraído revela la presencia de abundantes trofozoítos móviles de *Entamoeba histolytica* con hematofagocitosis activa. La PCR en el líquido de drenaje da resultado positivo para *E. histolytica*, y la serología en suero confirma anticuerpos específicos altamente elevados. Los coproparasitológicos en heces, el antígeno fecal y la PCR en heces resultaron repetidamente negativos, lo cual es habitual en la fase extraintestinal ausente de disentería.',
        imageUrls: ['/assets/pathology_ameba.svg', '/assets/abscess_drainage_real.png'],
        imageCaptions: [
          'Frotis del material aspirado del absceso (Tinción Giemsa): Se observan característicos trofozoítos de *Entamoeba histolytica* con eritrocitos fagocitados en su citoplasma (eritrofagocitosis), rodeados de abundante material necrótico celular.',
          'Drenaje percutáneo del absceso hepático: Evacuación de pus de aspecto pardo/achocolatado ("pasta de anchoas") recogido en bolsa clínica (fotografía real de la muestra obtenida).'
        ],
        question: {
          id: 'q3',
          text: 'Tras el diagnóstico de absceso hepático amebiano y la evacuación exitosa, el paciente completa 10 días de metronidazol intravenoso (750 mg cada 8 horas) con resolución completa de la fiebre. ¿Cuál es el siguiente paso clínico obligatorio para el manejo completo de este paciente?',
          options: [
            'No se requiere tratamiento adicional, se puede dar el alta definitiva sin más medicamentos ya que el metronidazol es curativo al 100%.',
            'Completar el ciclo de paramomicina oral (500 mg cada 8 horas durante 7 días) de forma ambulatoria.',
            'Programar una colectomía segmentaria profiláctica debido al alto riesgo de perforación colónica tardía.',
            'Pautar antibioterapia oral de amplio espectro por 6 meses consecutivos para prevenir recurrencias bacterianas secundarias al drenaje.'
          ],
          correctIndex: 1,
          explanation: 'La respuesta correcta es completar el tratamiento con un amebicida luminal (como paramomicina). \n\n- Aunque el metronidazol es un excelente amebicida tisular que cura el absceso hepático (>90% de éxito), no erradica de forma eficaz los quistes de *Entamoeba histolytica* que permanecen en el lumen intestinal del paciente.\n- El ciclo de paramomicina de 7 días se puede completar en casa de forma ambulatoria por lo que no influye en la estancia hospitalaria.\n- Hasta un 10% de los pacientes tratados únicamente con metronidazol sufren recurrencias debido a la recolonización desde formas quísticas intestinales luminales si no se administra un amebicida luminal para erradicar los quistes luminales de la mucosa del colon y evitar recidivas.'
        },
        clinicalPearls: [
          'El metronidazol trata la amebiasis tisular (hígado, pared intestinal), pero tiene escasa actividad luminal. El tratamiento secuencial obligatorio con un fármaco luminal (paramomicina) evita recidivas.',
          'El estudio parasitario de heces suele ser negativo en pacientes con absceso amebiano hepático debido a que la invasión extraintestinal puede ocurrir meses después de que la infección intestinal se haya aclarado o atenuado.'
        ]
      }
    ]
  },
  {
    id: 'CASO-2-FJD-2026',
    title: 'Lesión hepática en un varón marroquí',
    institution: 'División de Enfermedades Infecciosas — Fundación Jiménez Díaz',
    category: 'Medicina Tropical / Parasitología',
    difficulty: 'Complejo',
    author: 'Prof. Miguel Górgolas Hernández-Mora & Dr. Miguel Morante Ruiz',
    publicationDate: '8 de Junio, 2026',
    patientRecord: {
      age: 57,
      sex: 'Masculino',
      chiefComplaint: 'Sensación de plenitud abdominal e inflamación en la porción superior del abdomen.',
      historyOfPresentIllness: 'Un varón de 57 años, natural de Marruecos y residente en España desde hacía diez años, consulta en su centro de salud por sensación de plenitud abdominal. Había vivido en una zona rural de Marruecos desde su infancia, donde su familia vivía de la agricultura y la ganadería de subsistencia, teniendo ovejas, cabras y gallinas en su entorno. El paciente refería encontrarse con buen estado general, sin embargo, en los últimos dos años había notado cierta inflamación en la parte superior del abdomen y una sensación de malestar abdominal después de comidas copiosas. No había perdido peso y mantenía buen apetito. No tenía diarrea, acidez ni otros síntomas de relevancia. No recordaba haber tenido deposiciones negras. En alguna ocasión había notado la aparición de lesiones enrojecidas y pruriginosas en la piel que desaparecían espontáneamente al cabo de unas horas o días (compatible con urticaria de sospecha alérgica).',
      pastMedicalHistory: [
        'Hipertensión arterial en tratamiento médico estable.',
        'Antecedentes quirúrgicos: Ninguno.',
        'Medicación crónica habitual: Enalapril/hidroclorotiazida.',
        'Datos personales: Agricultor, casado con cuatro hijos, ex-residente de zona rural.',
        'Alergias conocidas: Episodios autolimitados de urticaria cutánea no estudiados.',
        'Vacunaciones previas: Datos desconocidos en España.',
        'Historia familiar: Padre fallecido a los 60 años de etiología no conocida; dos hermanos directos con patologías de hígado.'
      ],
      physicalExam: 'Tª: 36.5 °C. FC: 65 lpm. PA: 130/70 mmHg. FR: 16 rpm. SatO2: 98% en aire ambiental. IMC: 22.\n\nAspecto general: Consciente, orientado, bien nutrido e hidratado, fenotipo delgado.\nCardiovascular: Rítmico, sin soplos ni extratonos auscultables.\nPulmonar: Murmullo vesicular normal sin ruidos sobreañadidos.\nAbdomen: Se objetiva hepatomegalia firme de 3 cm por debajo del reborde costal inferior derecho, no dolorosa a la palpación profunda. No se palpa esplenomegalia. Abdomen libre de defensa o signos de irritación peritoneal.\nPiel y Extremidades: Extremidades normales. Piel sin alteraciones vasculares o estigmas de insuficiencia hepocelular crónica (ausencia de arañas vasculares, circulación colateral o eritema palmar).',
      vitals: {
        heartRate: 65,
        bloodPressure: '130/70',
        respiratoryRate: 16,
        temperature: '36.5 °C',
        oxygenSaturation: 98
      }
    },
    stages: [
      {
        id: 1,
        title: 'Fase I: Evaluación inicial con datos clínicos',
        narrative: 'Un varón de 57 años, natural de Marruecos y residente en España desde hacía diez años, consulta en su centro de salud por sensación de plenitud abdominal.\nHabía vivido en una zona rural de Marruecos desde su infancia, donde su familia vivía de la agricultura y la ganadería de subsistencia, teniendo ovejas, cabras y gallinas en su entorno.\nEl paciente refería encontrarse con buen estado general, sin embargo, en los últimos dos años había notado cierta inflamación en la parte superior del abdomen y una sensación de malestar abdominal después de comidas copiosas. No había perdido peso y mantenía buen apetito. No tenía diarrea, acidez ni otros síntomas de relevancia. No recordaba haber tenido deposiciones negras.\nEn alguna ocasión había notado la aparición de lesiones enrojecidas y pruriginosas en la piel que desaparecían espontáneamente al cabo de unas horas o días.',
        labs: [
          { name: 'Leucocitos', value: '7.0', unit: '/mm³', referenceRange: '3.5 - 12.0', status: 'normal' },
          { name: 'Hematíes', value: '6.4', unit: 'M/mm³', referenceRange: '4.3 - 5.9', status: 'high' },
          { name: 'Hemoglobina', value: '11.5', unit: 'g/dL', referenceRange: '13.0 - 17.0', status: 'low' },
          { name: 'Hematocrito', value: '36', unit: '%', referenceRange: '39 - 50', status: 'low' },
          { name: 'VCM', value: '71', unit: 'fL', referenceRange: '80 - 100', status: 'low' },
          { name: 'Eosinófilos', value: '5', unit: '%', referenceRange: '1 - 5', status: 'normal' },
          { name: 'VSG', value: '25', unit: 'mm', referenceRange: '< 20', status: 'high' },
          { name: 'Proteínas Totales', value: '6.4', unit: 'g/dL', referenceRange: '6.6 - 8.7', status: 'low' },
          { name: 'Albúmina', value: '3.2', unit: 'g/dL', referenceRange: '3.5 - 5.2', status: 'low' },
          { name: 'AST (GOT)', value: '60', unit: 'U/L', referenceRange: '< 40', status: 'high' },
          { name: 'ALT (GPT)', value: '58', unit: 'U/L', referenceRange: '< 41', status: 'high' },
          { name: 'Fosfatasa Alcalina (FA)', value: '215', unit: 'U/L', referenceRange: '40 - 129', status: 'high' },
          { name: 'GGT', value: '190', unit: 'U/L', referenceRange: '< 60', status: 'high' },
          { name: 'Bilirrubina Total', value: '1.2', unit: 'mg/dL', referenceRange: '< 1.2', status: 'normal' },
          { name: 'Bilirrubina Indirecta', value: '0.8', unit: 'mg/dL', referenceRange: '0.0 - 1.0', status: 'normal' },
          { name: 'Proteína C Reactiva (PCR)', value: '1.0', unit: 'mg/dL', referenceRange: '< 0.5', status: 'high' },
          { name: 'Orina: Aspecto', value: 'Claro / Amarillo', unit: '-', referenceRange: 'Claro', status: 'normal' },
          { name: 'Orina: Densidad', value: '1.018', unit: 'g/mL', referenceRange: '1.005 - 1.030', status: 'normal' },
          { name: 'Orina: pH', value: '6.0', unit: '-', referenceRange: '4.5 - 8.0', status: 'normal' },
          { name: 'Orina: Proteínas', value: 'Negativo', unit: '-', referenceRange: 'Negativo', status: 'normal' },
          { name: 'Orina: Glucosa', value: 'Negativo', unit: '-', referenceRange: 'Negativo', status: 'normal' },
          { name: 'Orina: Nitritos', value: 'Negativo', unit: '-', referenceRange: 'Negativo', status: 'normal' },
          { name: 'Orina: Sedimento', value: 'Normal', unit: '-', referenceRange: 'Sin alteraciones', status: 'normal' }
        ],
        question: {
          id: 'q1_hidatidosis',
          text: 'El paciente acudió a su médico de cabecera y tras realizar la exploración física y la analítica básica que se muestra inició un tratamiento con omeprazol y suplementos de hierro durante 8 semanas, antes de realizar nuevas pruebas. ¿Cuál de las siguientes estrategias le parece más adecuada en este momento?',
          options: [
            'Realizar un estudio de sangre oculta en heces y una gastroscopia urgente para tipificar la anemia.',
            'Solicitar un estudio serológico de hepatitis virales agudas ante el patrón de daño hepático leve.',
            'Realizar una prueba de imagen abdominal, idealmente ecografía abdominal o TC por sospecha de lesión ocupante de espacio.',
            'Remitir al paciente de urgencia compartida a los servicios de aparato digestivo, alergia y hematología médica.'
          ],
          correctIndex: 2,
          explanation: `*Respuesta correcta: Opción C* (Realizar una prueba de imagen abdominal, idealmente ecografía abdominal o TC por sospecha de lesión ocupante de espacio).

El paciente presenta un patrón bioquímico altamente sugerente de *colestasis disociada* (elevación de GGT y FA con transaminasas y bilirrubina normales) sumado al hallazgo de *hepatomegalia* física indolora. Esto apunta fuertemente a una *lesión ocupante de espacio (LOE)* intrahepática que obstruye parcialmente el drenaje biliar segmentario. La ecografía abdominal es la técnica de elección idónea inicial por su excelente rendimiento para discernir la naturaleza sólida o líquida de la masa.

• *Opción A (Estudio de sangre oculta en heces y gastroscopia):* No es prioritaria. Aunque presenta una anemia microcítica (Hb 11.5 g/dL, VCM 71 fL), el recuento de hematíes es extremadamente elevado (6.4 M/mm³). Esta combinación de eritrocitosis y microcitosis severa es típica de un *rasgo talasémico (talasemia minor)*, prevalente en el área mediterránea y del Magreb, por lo que no orienta a un sangrado digestivo.
• *Opción B (Estudio serológico de hepatitis virales agudas):* Es inapropiada inicialmente. Las hepatitis agudas cursan con elevación extrema y desproporcionada de transaminasas, asociando generalmente ictericia con elevación marcada de bilirrubina, características ausentes en nuestro paciente.
• *Opción D (Remisión coordinada urgente a múltiples servicios):* En un entorno de hiperespecialización médica, esta actitud pudiera ser adecuada, dado que el paciente presenta datos de afectación digestiva, tiene un cuadro de urticaria no estudiado y una talasemia minor. Sin embargo, esto conllevaría un incremento notable del gasto sanitario, una pérdida de tiempo para el paciente y una visión no integral del enfermo.`
        },
        clinicalPearls: [
          'La bioquímica con colestasis disociada (marcada elevación de FA y GGT, con transaminasas cuasi normales y bilirrubina respetada) con hepatomegalia palpable debe despertar alta sospecha de una masa ocupante de espacio, indicando la realización urgente de prueba de imagen abdominal.',
          'La talasemia minor es altamente prevalente en poblaciones del arco mediterráneo y norteafricano. Cursa típicamente con microcitosis llamativa acompañada de un recuento paradójicamente elevado de hematíes, lo que evita la necesidad de estudios digestivos invasivos (endoscopias) en ausencia de clínica hemorrágica.'
        ]
      },
      {
        id: 2,
        title: 'Fase II: Hallazgos de Imagen y Orientación Diagnóstica',
        narrative: 'Se realizaron las pruebas de imagen abdominal solicitadas. La ecografía hepática evidenció una gran masa líquida compartimentada en el lóbulo hepático izquierdo, ampliándose con una tomografía computarizada (TC) de abdomen y pelvis para una caracterización detallada de la anatomía regional.\n\nEn la TC (visible a continuación) se observan varias lesiones quísticas intrahepáticas, la mayor con un impresionante diámetro de 15 cm, que conllevan calcificación parietal periférica y arquitectura interna multilocular (patrón en panal de abejas o vesículas hijas). Dadas las circunstancias demográficas y epidemiológicas del paciente y las características radiológicas, se cataloga como sospecha de Hidatidosis Hepática (clasificación OMS en estadio CE2 activo).',
        imageUrls: [hidatidosisTcAbdominalDataUri],
        imageCaptions: ['TC abdominal del paciente: varias lesiones quísticas intrahepáticas, la mayor de gran tamaño, con pared parcialmente calcificada y arquitectura multiloculada. Hallazgos altamente sugestivos de hidatidosis hepática activa, compatible con estadio CE2.'],
        question: {
          id: 'q2_hidatidosis',
          text: 'Con la sospecha clínico-radiológica establecida de hidatidosis hepática gigante (>10 cm) activa multiloculada, ¿cuál de las siguientes recomendaciones es la más indicada en este momento?',
          options: [
            'Solicitar interconsulta al servicio de radiología intervencionista para punción diagnóstica y drenaje no estaría indicado en este momento.',
            'Realizar un estudio serológico en suero sí estaría indicado para ayudar a confirmar el diagnóstico.',
            'El estudio parasitológico de las heces no aportaría información clínica relevante alguna.',
            'Iniciar un tratamiento con albendazol y praziquantel sería una actitud terapéutica adecuada.'
          ],
          correctIndex: 1,
          correctIndices: [1, 3],
          explanation: `*Respuestas correctas: Opción B y Opción D* (Realizar un estudio serológico en suero sí estaría indicado para ayudar a confirmar el diagnóstico / Iniciar un tratamiento con albendazol y praziquantel sería una actitud terapéutica adecuada).

• *a. Solicitar interconsulta al servicio de radiología intervencionista para punción diagnóstica y drenaje no estaría indicado en este momento:* El diagnóstico de sospecha con la prueba de imagen, así como los antecedentes epidemiológicos del paciente, hacen muy probable el diagnóstico de hidatidosis hepática. Es una lesión de gran tamaño, multiloculada y con signos de enfermedad activa, a pesar de tener una parte de la pared calcificada. Podría clasificarse en un estadio CE2 de la OMS. En este momento, no es preciso realizar una punción con fines diagnósticos exclusivamente, ya que el procedimiento puede conllevar riesgos de diseminación de la infección y la sensibilidad de la punción puede no ser muy elevada. Por otro lado, la indicación del PAIR (Punción-Aspiración-Instilación-Reaspiración) no sería adecuada debido a que la lesión es de gran tamaño (mayor de 10 cm), está constituida por múltiples vesículas, aparentemente no conectadas entre sí y sería, por tanto, ineficaz para curar la enfermedad. El tratamiento de las lesiones quísticas debe hacerse teniendo en consideración varios aspectos como el estadio del quiste, el tamaño, la localización, lesiones múltiples, posible comunicación con la vía biliar o sobreinfección.

• *b. Realizar un estudio serológico en suero sí estaría indicado para ayudar a confirmar el diagnóstico:* La sensibilidad de las pruebas serológicas en la hidatidosis hepática está en torno al 80-90% en función de la técnica empleada. Una prueba diagnóstica negativa no excluye el diagnóstico de la enfermedad. Cuando la enfermedad hidatídica ocurre en el pulmón la sensibilidad de esta técnica es muy inferior, alcanzando el 50-60% aproximadamente. Si bien la presencia de anticuerpos ayuda a establecer el diagnóstico, no es una técnica adecuada para valorar la gravedad de la enfermedad ni la evolución tras el tratamiento médico y/o quirúrgico.

• *c. El estudio parasitológico de las heces no aportaría información clínica relevante alguna:* Si observamos el ciclo biológico de la hidatidosis, podemos comprobar que el hombre es un huésped intermediario accidental que se infecta por la ingestión de los huevos de la tenia que contaminan los alimentos o el agua. Una vez que están en el tubo digestivo pasan, a través del sistema portal, al hígado y, eventualmente, a otros órganos por vía hematógena, originando las lesiones quísticas. Por lo que, en los humanos, no se llegan a desarrollar las tenias adultas y en el estudio de las heces no encontraremos formas parasitarias. La forma adulta de la tenia se encuentra habitualmente en el tubo digestivo de los cánidos, que adquieren la infección cuando comen las vísceras de otros animales (ovejas, cabras, otros) con quistes hidatídicos que contienen los protoescólices de la tenia.

• *d. Iniciar un tratamiento con albendazol y praziquantel sería una actitud terapéutica adecuada:* Los quistes de gran tamaño (mayores de 5 cm) y multiloculados en estadio activo o transicional requieren habitualmente cirugía para su curación. La administración de un tratamiento antiparasitario con albendazol solo o asociado a praziquantel debe iniciarse, al menos, una semana antes del procedimiento quirúrgico y mantenerse al menos durante uno o dos meses después de la cirugía. En las lesiones activas de menor tamaño, se puede ensayar un tratamiento médico con albendazol durante uno o dos meses, a dosis plenas de 800 mg al día, con el fin de objetivar la disminución del tamaño de las lesiones y su eventual curación.`
        },
        clinicalPearls: [
          'La técnica PAIR (punción, aspiración, instilación y reaspiración) está indicada en quistes activos mayores de 5 cm de una sola cámara (CE1), pero es ineficaz y está estrictamente contraindicada en lesiones multiloculadas con septos (CE2) o quistes gigantes (>10 cm) por el riesgo letal de shock anafiláctico y siembra intraabdominal.',
          'Los humanos actúan en la hidatidosis como hospedadores intermediarios accidentales libres de formas de tenia adultas colónicas, adquiriendo la infección por la vía clásica fecal-oral (contacto directo con cánidos o alimentos contaminados). El examen parasitológico de heces en humanos siempre dará negativo para formas parasitarias de Echinococcus.'
        ]
      },
      {
        id: 3,
        title: 'Fase III: Manejo del paciente. Tratamiento recibido.',
        narrative: 'El caso fue discutido en un comité multidisciplinar constituido por infectólogos, cirujanos hepáticos, radiólogos y microbiólogos. La serología de Echinococcus granulosus fue positiva. Los estudios radiológicos demostraron que se trataba de un quiste hidatídico activo en estadio CE2 de la OMS. Una colangioresonancia magnética descartó conexión de la lesión con la vía biliar.\n\nSe decidió realizar un tratamiento quirúgico con extirpación de toda la lesión quística. Previo a la cirugía, el paciente recibió un tratamiento durante una semana con albendazol a la dosis de 400 mg cada 12 horas con alimentos, y continúo con la misma dosis durante dos meses más tras la cirugía.\n\nEl procedimiento se realizó sin complicaciones. El estudio patológico del material extirpado confirmó la existencia de un quiste hidatídico (Figura), con una rotura parcial de la pared quística.',
        imageUrls: ['/assets/hidatidosis/hydatid_gross_specimen.png', '/assets/hidatidosis/hydatid_microscopic_histology.png'],
        imageCaptions: [
          'Estudio patológico macroscópico: Estructura quística solitaria, redondeada a ligeramente ovoidal, de aspecto traslúcido y blanquecino sobre fondo azul profundo, que muestra desgarros e irregularidades membranosas amarillentas en su extremo inferior, compatibles con rotura parcial de la pared.',
          'Estudio histopatológico (HE): Pared del quiste hidatídico con la típica estructura acelular e intensamente eosinófila (rosa a magenta), con múltiples bandas lamelares ondulantes y paralelas separadas por delgadas hendiduras claras, conformando la membrana laminada externa.'
        ],
        clinicalPearls: [
          'La profilaxis previa con albendazol disminuye notablemente el riesgo de choque anafiláctico y siembra (hidatidosis secundaria) provocados por fugas accidentales o micro-roturas capsulares del quiste gigante durante las cirugías abiertas complejas.',
          'El albendazol debe prescribirse siempre acompañado de alimentos ricos en lípidos (comidas grasas) ya que este factor potencia hasta un 300% su biodisponibilidad y abasto terapéutico enteral en el parénquima hepático lesionado.'
        ]
      }
    ]
  }
];
