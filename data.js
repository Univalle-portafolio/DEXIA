/* Contenidos del sitio. Para actualizar cifras o enlaces, edite solo este archivo. */
window.SITE = (() => {
const T = (head, rows, num) => `<div style="overflow-x:auto"><table class="it"><thead><tr>${head.map((h,i)=>`<th class="${num&&i>0?'n':''}">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td class="${num&&i>0?'n':''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const L = (txt, url) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;
const U = {
  metodologia: 'https://dexia-metodologiaseguimiento.vercel.app/',
  saber: 'https://app.powerbi.com/view?r=eyJrIjoiYWJmZDNhNTktYmUzNS00ZDAxLWJmZTQtOWQxOTFhMjhmOTJiIiwidCI6ImZkNzY2ZWRkLThiZWEtNGM5OS04NjcyLTU2ZDFjYWJjMjcwNiIsImMiOjR9',
  asistSaber: 'https://datastudio.google.com/u/0/reporting/11440f2f-fd6c-45b7-944e-65e16d227793',
  olimpiadas: 'https://datastudio.google.com/u/0/reporting/ec4d418d-462d-4593-b8f2-c1939f4dcfff/page/p_cxvm1f00ld',
  cursoSaber: 'https://www.youtube.com/watch?v=h5HBPokJj9E',
  monitores: 'https://www.youtube.com/watch?v=5GPhsAgEmtM',
  docentes: 'https://www.youtube.com/watch?v=KIJqASMwX3s',
  juegoEst: 'https://youtu.be/hI94mp6g630',
  juegoAdm: 'https://youtu.be/0awt8LhnH9k',
  rutas: 'https://rutas-atencion-ases.vercel.app/',
  saberuv: 'https://dexia.univalle.edu.co/integracion-curricular/saber-uv',
  subsidios: 'https://vicebienestar.univalle.edu.co/subsidios-economicos-y-becas-de-alimentacion',
  ecosistema: 'https://dexia.univalle.edu.co/acompanamiento-integral/ecosistema-de-acompanamiento-estudiantil'
};
const groups = [
 {id:'estudiantes', k:'Estudiantes', t:'A dónde acudir y cómo prepararme',
  d:'Servicios de acompañamiento a los que puede acudir durante su programa académico y recursos para prepararse para las pruebas Saber Pro y Saber TyT.',
  tools:[
   {n:'Rutas de atención/apoyo', who:['Todas las sedes'], d:'Encuentre la ruta que corresponde a su situación (académica, emocional, económica, de salud o de vida universitaria) y cómo acceder a ella.', links:[['Consultar las rutas',U.rutas]]},
   {n:'Ecosistema de acompañamiento estudiantil', who:['Todas las sedes'], d:'Conozca las estrategias y servicios que la Universidad ofrece para acompañarlo durante su programa académico.', links:[['Conocer el ecosistema',U.ecosistema]]},
   {n:'Consejería Estudiantil', who:['Todas las sedes'], d:'Orientación individual y talleres grupales cuando tiene dificultades académicas, personales o de adaptación a la vida universitaria.', links:[['Ver en el ecosistema',U.ecosistema]]},
   {n:'Estrategia ASES', who:['Todas las sedes'], d:'Acompañamiento entre pares con un monitor de su programa o de uno afín, y monitorías académicas en asignaturas del ciclo básico.', links:[['Ver en el ecosistema',U.ecosistema]]},
   {n:'Apoyo psicológico del Servicio de Salud (SIIS)', who:['Todas las sedes'], d:'Atención psicológica individual del Sistema Institucional del Servicio de Salud.', links:[['Ver en el ecosistema',U.ecosistema]]},
   {n:'GRACA: lectura, escritura y oralidad', who:['Sede Cali'], d:'Tutorías individuales y grupales, y acompañamiento a su anteproyecto o trabajo de grado.', links:[['Ver en el ecosistema',U.ecosistema]]},
   {n:'Asuntos Étnicos', who:['Comunidades indígenas, afrodescendientes y étnicas'], d:'Acompañamiento con enfoque diferencial a estudiantes de comunidades étnicas, para su adaptación y permanencia en la Universidad.', links:[['Ver en el ecosistema',U.ecosistema]]},
   {n:'Campus Diverso', who:['Diversidad sexual y de género'], d:'Acompañamiento y espacios seguros para estudiantes en relación con la diversidad sexual y de género.', links:[['Ver en el ecosistema',U.ecosistema]]},
   {n:'Política de Discapacidad e Inclusión', who:['Estudiantes con discapacidad'], d:'Apoyos y ajustes razonables para la participación plena de los estudiantes con discapacidad en la vida académica.', links:[['Ver en el ecosistema',U.ecosistema]]},
   {n:'Campo de Práctica de Psicología y Trabajo Social (CAPSIT)', who:['Todas las sedes'], d:'Atención psicosocial a cargo de practicantes de Psicología y Trabajo Social.', links:[['Ver en el ecosistema',U.ecosistema]]},
   {n:'Subsidios económicos y becas de alimentación', who:['Vicerrectoría de Bienestar Universitario'], d:'Apoyos económicos y de alimentación para estudiantes que los requieren para continuar sus estudios.', links:[['Consultar requisitos',U.subsidios]]},
   {n:'Estrategia SaberUV', who:['Saber Pro','Saber TyT'], d:'Preparación para las pruebas mediante encuentros grupales e individuales y un curso en el Campus Virtual por competencias genéricas, con insignias por módulo.', links:[['Conocer SaberUV',U.saberuv],['Video del curso',U.cursoSaber]]}
  ]},
 {id:'docentes', k:'Docentes y direcciones de programa', t:'Resultados por programa y articulación con las rutas de atención/apoyo',
  d:'Información para conocer el desempeño de los estudiantes del programa, articular las competencias genéricas en los cursos y acompañar a quien lo necesita.',
  tools:[
   {n:'Tablero de resultados de las pruebas Saber Pro y Saber TyT', who:['Por programa, facultad y sede'], d:'Resultados de las pruebas con manual de uso.', links:[['Abrir el tablero',U.saber]]},
   {n:'Rutas de atención/apoyo', who:['Remisión de estudiantes'], d:'Identifique la ruta a la que puede remitir a un estudiante según su situación académica, emocional, económica, de salud o de vida universitaria.', links:[['Consultar las rutas',U.rutas],['Ecosistema de acompañamiento',U.ecosistema]]},
   {n:'Resultados de las Olimpiadas SaberUV', who:['Programas académicos'], d:'Resultados del simulacro aplicado el 8 de agosto de 2026 a 406 estudiantes, para identificar fortalezas y aspectos por mejorar en cada competencia.', links:[['Abrir el tablero',U.olimpiadas]]},
   {n:'Articulación con SaberUV', who:['Docentes'], d:'Ciclo de talleres y encuentros para hacer explícitas las competencias genéricas en los criterios de evaluación de los cursos. En 2026 participaron 41 docentes.', links:[['Conocer SaberUV',U.saberuv],['Ver resultados','#ind-saber']]},
   {n:'Curso de consejería estudiantil para docentes', who:['Profesores consejeros','Docentes'], d:'Curso del Campus Virtual que prepara a los docentes para acompañar y remitir a sus estudiantes.', links:[['Ver el video',U.docentes]]},
   {n:'Tablero de caracterización de asignaturas', who:['Programas académicos'], d:'Comportamiento académico de las asignaturas, con manual de uso.', links:[]},
   {n:'Tablero de situaciones atípicas en las asignaturas', who:['Programas académicos'], d:'Alerta sobre resultados atípicos en los cursos, con manual de uso.', links:[]},
   {n:'Tablero de monitoreo de indicadores de permanencia y graduación', who:['Programas académicos'], d:'Deserción, permanencia y graduación del programa, con manual de uso.', links:[]}
  ]},
 {id:'acompanantes', k:'Profesionales/monitores acompañamiento', t:'Formación y registro en Acompaña-T',
  d:'Herramientas para orientar el acompañamiento con criterios comunes en todas las rutas de atención/apoyo.',
  tools:[
   {n:'Metodología institucional de seguimiento y monitoreo', who:['Todas las rutas'], d:'Las siete etapas del acompañamiento, los momentos de medición, el semáforo de riesgo por habilidad y los instrumentos de cada ruta.', links:[['Abrir la metodología',U.metodologia]]},
   {n:'Plan de formación de monitores', who:['Monitores'], d:'Curso del Campus Virtual en habilidades psicosociales y académicas, abierto cada semestre a los monitores de todas las rutas.', links:[['Ver el video',U.monitores]]},
   {n:'Semáforo de Alertas Tempranas', who:['Equipos de acompañamiento'], d:'Clasifica el riesgo del estudiante en alto, medio o bajo para orientar el acompañamiento.', links:[['Ver en la metodología',U.metodologia]]},
   {n:'Acompaña-T', who:['Rutas de atención/apoyo'], d:'Sistema institucional donde las rutas registran sus atenciones, según la Resolución 066 de 2024 del Consejo Académico.', links:[], none:'Acceso para las rutas registradas'},
   {n:'Juego «Brillo en la Montaña»', who:['Monitoras y monitores'], d:'Recurso lúdico para trabajar con los estudiantes las habilidades psicosociales y académicas, con una vista para el estudiante y otra para seguir su participación.', links:[['Video: estudiante',U.juegoEst],['Video: administrador',U.juegoAdm]]}
  ]},
 {id:'directivos', k:'Directivas', t:'Indicadores, resultados e informes',
  d:'Resultados del proyecto 00726 y tableros para seguir la permanencia y la graduación en la Universidad.',
  tools:[
   {n:'Resultados por actividad', who:['Proyecto 00726'], d:'Avance de las nueve metas de producto y resultados de las 18 actividades, con los análisis de incidencia.', links:[['Ver resultados','#resultados']]},
   {n:'Tablero de monitoreo de indicadores de permanencia y graduación', who:['Institucional'], d:'Deserción, permanencia y graduación por programa, facultad y sede, con manual de uso.', links:[]},
   {n:'Tablero de diagnóstico académico integral y transversal', who:['Institucional'], d:'Consulta, exploración y análisis de las métricas clave de la trayectoria estudiantil.', links:[]},
   {n:'Tablero de resultados de las pruebas Saber Pro y Saber TyT', who:['Institucional'], d:'Resultados por programa, facultad y sede, con manual de uso.', links:[['Abrir el tablero',U.saber]]},
   {n:'Tablero de asistencias a SaberUV', who:['Estrategia SaberUV'], d:'Asistencia de los estudiantes a los encuentros grupales e individuales.', links:[['Abrir el tablero',U.asistSaber]]}
  ]}
];
const prods = [
 {c:'1.1.3.1.1',t:'Estudiantes acompañados para Saber Pro',m:900,a:793},
 {c:'1.1.3.1.2',t:'Estudiantes acompañados para Saber TyT',m:200,a:155},
 {c:'1.1.3.1.3',t:'Docentes formados en competencias genéricas',m:44,a:41},
 {c:'1.1.3.2.1',t:'Estudiantes con historial de BRA o en riesgo en acompañamiento',m:500,a:727},
 {c:'1.1.3.2.2',t:'Actividades grupales (talleres)',m:370,a:222},
 {c:'1.1.3.2.3',t:'Estudiantes vinculados a mentoría o pares académicos',m:20,a:17},
 {c:'1.1.3.4.1',t:'Acompañados que se graduaron oportunamente',m:35,a:38},
 {c:'1.1.3.4.2',t:'Graduados con BRA y sobrepermanencia no mayor al 20 %',m:50,a:11},
 {c:'1.1.3.4.3',t:'Estudiantes de trabajo de grado con asesoría en escritura',m:15,a:12}
];
const inds = [
 {id:'ind-saber', c:'1.1.3.1', t:'Progreso en los resultados de las pruebas Saber Pro y Saber TyT', acts:[
  {n:1,p:'1.1.3.1.1',t:'Acompañamiento SaberUV para Saber Pro',f:[['793','estudiantes impactados (88,1 % de la meta)'],['582','acompañados de forma sincrónica'],['2.804','asistencias'],['211','en el Campus Virtual']],
   b:`<p>SaberUV prepara a los estudiantes mediante encuentros grupales, acompañamientos individuales, un curso en el Campus Virtual y el trabajo con docentes. Para Saber Pro, 345 de los 582 estudiantes sincrónicos tuvieron proceso de seguimiento; hubo 72 encuentros grupales y 124 acompañamientos individuales. En el Campus Virtual, 211 estudiantes obtuvieron 596 insignias.</p><p>${L('Tablero de asistencias',U.asistSaber)} · ${L('Video del curso',U.cursoSaber)}</p>`},
  {n:2,p:'1.1.3.1.1',t:'Análisis de resultados en Saber Pro',f:[['157,3','puntaje global de los acompañados'],['153,6','de los no acompañados'],['769','acompañados de 3.931 evaluados'],['+5,4','sobre su programa con 5 o más encuentros']],
   b:`<p>Se cruzaron los resultados individuales de Saber Pro 2025 con la asistencia a SaberUV. Dentro de cada programa, los acompañados quedaron 2,9 puntos por encima del promedio y los no acompañados 0,7 por debajo (p &lt; 0,01). La ventaja aparece en las cinco competencias.</p>${T(['Competencia','Acompañados','No acompañados','Diferencia'],[['Comunicación Escrita','152,3','146,6','5,7'],['Competencias Ciudadanas','156,3','151,8','4,5'],['Inglés','160,9','157,1','3,8'],['Lectura Crítica','164,2','161,5','2,7'],['Razonamiento Cuantitativo','152,9','151,0','1,9']],1)}<p class="src">Asociación descriptiva, no efecto causal: la participación es voluntaria.</p>`},
  {n:3,p:'1.1.3.1.2',t:'Acompañamiento SaberUV para Saber TyT',f:[['155','estudiantes impactados (77,5 % de la meta)'],['122','acompañados de forma sincrónica'],['484','asistencias'],['406','en las Olimpiadas SaberUV']],
   b:`<p>Para Saber TyT, 62 de los 122 estudiantes sincrónicos tuvieron seguimiento, con 10 encuentros grupales y 11 acompañamientos individuales; 33 estudiantes participaron en el Campus Virtual con 48 insignias. Con ambas pruebas, SaberUV llegó a 948 estudiantes. El simulacro de las Olimpiadas SaberUV se aplicó el 8 de agosto a 406 estudiantes, y con la Comisión de Pruebas Saber se elaboró el proyecto de lineamiento institucional.</p><p>${L('Tablero de las Olimpiadas',U.olimpiadas)}</p>`},
  {n:4,p:'1.1.3.1.2',t:'Análisis de resultados en Saber TyT',f:[['105,0','puntaje global de los acompañados'],['101,8','de los no acompañados'],['138','acompañados de 925 evaluados'],['63,8 %','en niveles 3 y 4 de Comunicación Escrita']],
   b:`<p>Los acompañados obtuvieron 3,2 puntos más, pero al comparar dentro de cada programa la diferencia casi desaparece (+0,3 frente a −0,1) y no es estadísticamente significativa. Las mayores diferencias están en Lectura Crítica (5,1), Comunicación Escrita (4,6) y Competencias Ciudadanas (4,5). La mayoría asistió a un solo encuentro, lo que orienta a dar más continuidad al acompañamiento en los programas tecnológicos.</p>`},
  {n:5,p:'1.1.3.1.3',t:'Articulación con docentes para Saber Pro',f:[['41','docentes (93,2 % de la meta)'],['88','encuentros con docentes'],['32','docentes de programas universitarios'],['9','certificados en el ciclo']],
   b:`<p>El ciclo «Intercambio de experiencias sobre las pruebas Saber Pro y Saber TyT» tuvo seis sesiones entre el 30 de septiembre y el 4 de noviembre, con 44 asistencias. Su premisa: articular las competencias no exige nuevas actividades, sino hacerlas explícitas en los criterios de evaluación. Con los encuentros de articulación con programas, como Ingeniería Mecánica, SaberUV trabajó con 41 docentes de ocho facultades y ocho sedes.</p>${T(['Tipo de programa','Docentes','Encuentros'],[['Universitarios (Saber Pro)','32','63'],['Tecnológicos (Saber TyT)','9','22'],['Sin programa registrado','2','3']],1)}<p class="src">Dos docentes enseñan en ambos tipos de programa.</p>`},
  {n:6,p:'1.1.3.1.3',t:'Articulación con docentes para Saber TyT',f:[['9','docentes de programas tecnológicos'],['22','encuentros'],['6','de sedes regionales'],['2','certificados']],
   b:`<p>Seis de los docentes de programas tecnológicos son de Yumbo, Norte del Cauca, Palmira y Tuluá, y tres de Tecnología en Electrónica Industrial en Cali. Los dos certificados estuvieron entre los de mayor continuidad, con seis y siete encuentros, y elaboraron propuestas para integrar una competencia genérica en sus asignaturas.</p>`}
 ]},
 {id:'ind-desercion', c:'1.1.3.2', t:'Tasa de deserción institucional de los programas de pregrado',
  note:'Según el SPADIES del Ministerio de Educación Nacional, la deserción por periodo fue del <b>6,72 %</b> en 2024-1 y del <b>8,00 %</b> en 2024-2, el último periodo disponible.', acts:[
  {n:7,p:'1.1.3.2.1',t:'Acompañamiento individual y a estudiantes en BRA',f:[['727','estudiantes en BRA acompañados (145,4 % de la meta)'],['88,7 %','de la población en prevención atendida, 2024–2026'],['2.766','atendidos en las rutas de Acompaña-T'],['2.257','estudiantes acompañados por ASES en 2026-II']],
   b:`<p>El modelo predictivo de la plataforma de Desarrollo Estudiantil identifica cada periodo a la población en prevención: entre 2024-I y 2026-II, 8.243 de 9.291 estudiantes etiquetados fueron atendidos. En 2026-II, 284 de 335 estudiantes en BRA convocados acudieron (84,8 %). ASES acompañó a 2.095 estudiantes en 2026-I y 2.257 en 2026-II, con 44.066 encuentros entre pares.</p>${T(['Ruta de atención/apoyo','Atendidos','En prevención','En BRA'],[['Apoyo psicológico (SIIS)','1.768','1.699','69'],['Consejería Estudiantil','894','409','485'],['Asuntos Étnicos','161','155','6'],['CAPSIT','85','45','40'],['Profesores consejeros','32','24','8'],['Campus Diverso','8','8','0']],1)}<p>${L('Metodología de seguimiento y monitoreo',U.metodologia)}</p>`},
  {n:8,p:'1.1.3.2.1',t:'Incidencia del acompañamiento socioeducativo y académico',f:[['10,8 pp','menos deserción en las cohortes de ASES'],['22,6 %','cancelación en riesgo alto del Semáforo'],['4,4 %','en riesgo bajo'],['4,8 / 5','pertinencia del acompañamiento de ASES']],
   b:`<p>Los estudiantes acompañados presentan menor deserción: las cohortes de ASES registran una deserción 10,8 puntos porcentuales inferior a la de la Universidad según el SPADIES. El Semáforo de Alertas Tempranas diferencia con claridad el riesgo, y los beneficiarios de ASES califican la pertinencia del acompañamiento con 4,8 sobre 5 en Cali y 4,7 en las sedes regionales; el 86 % desea continuar.</p><p class="src">Comparaciones descriptivas: no aíslan el efecto del acompañamiento de otras características de los estudiantes.</p>`},
  {n:9,p:'1.1.3.2.2',t:'Acompañamiento grupal',f:[['222','talleres (60,0 % de la meta)'],['3.474','estudiantes'],['4.772','asistencias'],['60,1 %','de asistencias en las sedes regionales']],
   b:`<p>La Consejería Estudiantil realizó 107 talleres en 2026-I y 115 en 2026-II, con estudiantes de 71 programas. Predominaron las dimensiones académica, individual, de vida universitaria y adaptación, y motivacional; las dimensiones familiar, de salud y económica tuvieron menor presencia. Tras el sismo se realizaron 19 talleres de acompañamiento emocional con 333 asistencias.</p>${T(['Sede','Talleres 2026-I','Talleres 2026-II'],[['Cali','41','54'],['Sistema de Regionalización','66','61']],1)}`},
  {n:10,p:'1.1.3.2.2',t:'Incidencia del acompañamiento grupal',f:[['92,6 %','de participantes en población en prevención'],['27,2 %','asistió a dos o más talleres'],['264','pasaron también a atención individual'],['55,4 %','de los estudiantes en BRA con atención individual']],
   b:`<p>Los talleres llegan a la población priorizada y funcionan como puerta de entrada a otras rutas: 169 estudiantes iniciaron atención individual después de su primer taller. Siete de cada diez participantes asistieron a un solo taller, lo que orienta a favorecer la continuidad.</p>`},
  {n:11,p:'1.1.3.2.3',t:'Mentoría y pares académicos',f:[['17','monitores académicos (85 % de la meta)'],['362','monitores socioeducativos de ASES en 2026-II'],['312','monitores certificados en el plan de formación'],['47','formados en la Ruta PAXOV']],
   b:`<p>Los monitores académicos apoyaron GRACA (13), SaberUV (1) y Universidad y Culturas (3). ASES vinculó 320 monitores socioeducativos en 2026-I y 362 en 2026-II. El Plan de formación en habilidades psicosociales y académicas se abrió a los monitores de todas las rutas: 393 inscritos, 328 participantes y 312 certificados el 20 de noviembre.</p><p>${L('Video del Plan de formación',U.monitores)}</p>`},
  {n:12,p:'1.1.3.2.3',t:'Resultados de la formación de monitores',f:[['79,3 %','de los inscritos se certificó'],['312','monitores certificados'],['10,1 %','pendiente de culminar'],['5','módulos en el Campus Virtual']],
   b:`<p>El plan dio a los monitores de distintas rutas un marco común para acompañar, identificar el riesgo y remitir. La combinación de sesiones sincrónicas y módulos asincrónicos permitió completar la formación a quienes no asistieron a todas las sesiones. Uno de cada cinco inscritos no la culminó.</p>${T(['Componente','Contenido'],[['Fundamentos','Acompañamiento entre pares y matriz de habilidades'],['Retos','Retos de la vida universitaria'],['Oferta institucional','Servicios, normativa y casos'],['Tipos y fases','Semáforo de alertas y rutas de atención'],['Límites del rol','Alcance del monitor y remisión']])}`}
 ]},
 {id:'ind-graduacion', c:'1.1.3.4', t:'Porcentaje de graduación oportuna para los programas de pregrado', acts:[
  {n:13,p:'1.1.3.4.1',t:'Acompañamiento para la graduación oportuna',f:[['38','graduados oportunamente (108,6 % de la meta)'],['229','graduados acompañados, 2023–2026-I'],['25','de programas universitarios'],['13','de programas tecnológicos']],
   b:`<p>El acompañamiento individual y grupal de la Consejería Estudiantil busca prevenir el rezago desde los primeros semestres y atender a tiempo las situaciones que alargan la permanencia, como el bajo rendimiento, la repitencia o las dificultades económicas.</p>`},
  {n:14,p:'1.1.3.4.1',t:'Incidencia en la graduación oportuna',f:[['20,0 %','graduación oportuna de acompañados en 2026-I'],['9,1 %','en 2023'],['29,6 %','con 4 o más sesiones'],['2,4 %','con antecedente de BRA']],
   b:`<p>La graduación oportuna de los acompañados subió cada año. Es mayor cuando el acompañamiento es más intenso y empieza antes.</p>${T(['Característica','Graduación oportuna'],[['4 o más sesiones','29,6 %'],['1 sesión','14,4 %'],['Acompañado 4 o más semestres antes del grado','21,8 %'],['Acompañado en el último año','11,4 %'],['Sin antecedente de BRA','33,0 %'],['Con antecedente de BRA','2,4 %']],1)}`},
  {n:15,p:'1.1.3.4.2',t:'Acompañamiento en sobrepermanencia',f:[['79','estudiantes en sobrepermanencia acompañados desde 2024-I'],['62,0 %','también en BRA'],['196','sesiones'],['82,3 %','finalizó el acompañamiento']],
   b:`<p>La Consejería acompaña a quienes superan la duración prevista de su programa para identificar qué retrasa la culminación y orientarlos hacia los apoyos institucionales. La atención se concentra en quienes acumulan sobrepermanencia y bajo rendimiento.</p>`},
  {n:16,p:'1.1.3.4.2',t:'Incidencia en la sobrepermanencia',f:[['11','graduados con BRA y sobrepermanencia ≤ 20 % (22,0 % de la meta)'],['123','graduados con antecedente de BRA'],['5','semestres de sobrepermanencia mediana'],['15,4 %','cumple si se acompañó 4+ semestres antes']],
   b:`<p>El bajo rendimiento prolonga las trayectorias aun cuando el estudiante se gradúa: el 36,6 % superó en más del 60 % la duración de su programa. Quienes fueron acompañados temprano cumplen mucho más (15,4 %) que quienes lo fueron en el último año (2,3 %), lo que orienta a acompañar desde la primera alerta.</p>`},
  {n:17,p:'1.1.3.4.3',t:'Acompañamiento a estudiantes de trabajo de grado',f:[['12','estudiantes en anteproyecto o trabajo de grado (80 % de la meta)'],['626','sesiones de GRACA'],['36','sesiones de trabajo de grado'],['6','grupos GRACA en Cali']],
   b:`<p>Los Grupos de Apoyo a la Cultura Académica (GRACA) acompañan el anteproyecto y el trabajo de grado mediante casos de seguimiento de varias sesiones, en los que el estudiante fortalece la lectura, la escritura y la oralidad: organización del documento, argumentación, uso de fuentes y presentación de resultados.</p><p class="src">Corte: 15 de octubre de 2026.</p>`},
  {n:18,p:'1.1.3.4.3',t:'Incidencia del acompañamiento al trabajo de grado',f:[['12','estudiantes en 2026, la cifra más alta en tres años'],['3,0','sesiones por estudiante'],['1,2','en tutorías individuales'],['7 → 4 → 12','estudiantes 2024 → 2025 → 2026']],
   b:`<p>El acompañamiento al trabajo de grado es una de las modalidades más intensivas de GRACA: un proceso sostenido de construcción del texto, no una consulta puntual. Para medir su incidencia en la graduación se requiere registrar por estudiante el acompañamiento en Acompaña-T y cruzarlo con los grados.</p>`}
 ]}
];
return {groups, prods, inds};
})();
