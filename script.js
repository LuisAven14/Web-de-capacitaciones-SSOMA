/* ============================================
   IPREVEN E-Learning Platform - Main Script
   ============================================ */

// ===== COURSE DATA =====
const COURSES_DATA = [
    {
        id: 'altura', name: 'Trabajo en Altura', category: 'alto-riesgo',
        icon: 'fas fa-mountain', image: 'images/course-altura.png',
        duration: '2 horas', questions: 10, price: 29.90, demo: true,
        desc: 'Aprende las medidas de seguridad esenciales para trabajos en alturas superiores a 1.80 metros, incluyendo uso de arnés, líneas de vida y prevención de caídas.',
        slides: [
            {
                type: 'intro', number: 'Módulo 1', title: 'Introducción al Trabajo en Altura', subtitle: 'Fundamentos de seguridad para trabajos sobre 1.80m',
                body: `<h3>¿Qué es el Trabajo en Altura?</h3><p>Se considera trabajo en altura toda actividad realizada a más de 1.80 metros sobre el nivel del piso. Es una de las actividades de mayor riesgo en la industria, representando aproximadamente el 30% de los accidentes fatales en el sector construcción y minería.</p>
        <div class="slide-warning"><i class="fas fa-exclamation-triangle"></i><span>Las caídas de altura son la primera causa de muerte en el sector construcción a nivel mundial.</span></div>
        <h3>Objetivo del Curso</h3><p>Al finalizar este curso, el participante será capaz de identificar los peligros, evaluar los riesgos y aplicar las medidas de control necesarias para ejecutar trabajos en altura de forma segura.</p>`},
            {
                type: 'content', number: 'Módulo 2', title: 'Marco Normativo', subtitle: 'Legislación y normativas aplicables',
                body: `<h3>Normativa Aplicable</h3><ul>
        <li><i class="fas fa-gavel"></i> Ley 29783 - Ley de Seguridad y Salud en el Trabajo</li>
        <li><i class="fas fa-gavel"></i> DS 005-2012-TR - Reglamento de la Ley SST</li>
        <li><i class="fas fa-gavel"></i> G.050 - Norma de Seguridad en Construcción</li>
        <li><i class="fas fa-gavel"></i> ANSI Z359 - Estándar de Protección contra Caídas</li>
        <li><i class="fas fa-gavel"></i> OSHA 1926 Subparte M - Protección contra Caídas</li></ul>
        <h3>Responsabilidades</h3><p>Todo trabajador que realice actividades en altura debe contar con capacitación vigente, examen médico de aptitud y los EPP adecuados para la tarea.</p>`},
            {
                type: 'content', number: 'Módulo 3', title: 'Identificación de Peligros y Riesgos', subtitle: 'Principales riesgos asociados',
                body: `<h3>Principales Riesgos</h3><ul>
        <li><i class="fas fa-exclamation-circle"></i> Caída libre a diferente nivel</li>
        <li><i class="fas fa-exclamation-circle"></i> Caída de objetos o herramientas</li>
        <li><i class="fas fa-exclamation-circle"></i> Contacto con líneas eléctricas</li>
        <li><i class="fas fa-exclamation-circle"></i> Condiciones climáticas adversas (viento, lluvia)</li>
        <li><i class="fas fa-exclamation-circle"></i> Superficies inestables o resbaladizas</li>
        <li><i class="fas fa-exclamation-circle"></i> Fatiga y estrés térmico</li></ul>
        <div class="slide-info-grid"><div class="slide-info-card"><i class="fas fa-skull-crossbones"></i><h4>Alto Riesgo</h4><p>La caída de más de 6 metros tiene una probabilidad de fatalidad superior al 50%</p></div>
        <div class="slide-info-card"><i class="fas fa-chart-bar"></i><h4>Estadísticas</h4><p>30% de accidentes fatales laborales son por caídas de altura</p></div></div>`},
            {
                type: 'content', number: 'Módulo 4', title: 'Equipos de Protección Personal', subtitle: 'EPP específico para trabajo en altura',
                body: `<h3>EPP Obligatorio</h3><ul>
        <li><i class="fas fa-hard-hat"></i> Casco con barbiquejo - Protección craneal ante caída de objetos</li>
        <li><i class="fas fa-vest-patches"></i> Arnés de cuerpo completo - Distribución de fuerzas en caso de caída</li>
        <li><i class="fas fa-link"></i> Línea de vida con absorbedor de impacto - Limita la distancia de caída</li>
        <li><i class="fas fa-shoe-prints"></i> Calzado de seguridad antideslizante</li>
        <li><i class="fas fa-glasses"></i> Lentes de seguridad</li>
        <li><i class="fas fa-hands"></i> Guantes de agarre</li></ul>
        <div class="slide-tip"><i class="fas fa-lightbulb"></i><span>El arnés debe inspeccionarse antes de cada uso. Revisa costuras, hebillas, anillos D y correas en busca de desgaste o daño.</span></div>`},
            {
                type: 'content', number: 'Módulo 5', title: 'Sistemas de Protección contra Caídas', subtitle: 'Medidas de control y prevención',
                body: `<h3>Jerarquía de Controles</h3><ul>
        <li><i class="fas fa-ban"></i> <strong>Eliminación:</strong> Realizar el trabajo a nivel del piso cuando sea posible</li>
        <li><i class="fas fa-exchange-alt"></i> <strong>Sustitución:</strong> Uso de plataformas elevadoras en vez de escaleras</li>
        <li><i class="fas fa-tools"></i> <strong>Ingeniería:</strong> Barandas, redes de seguridad, plataformas fijas</li>
        <li><i class="fas fa-clipboard-list"></i> <strong>Administrativo:</strong> Permisos de trabajo, señalización, capacitación</li>
        <li><i class="fas fa-hard-hat"></i> <strong>EPP:</strong> Arnés, línea de vida, casco con barbiquejo</li></ul>
        <h3>Sistemas Activos vs Pasivos</h3><p><strong>Pasivos:</strong> Barandas y redes que protegen sin acción del trabajador.<br><strong>Activos:</strong> Arnés y línea de vida que requieren la participación del trabajador.</p>`},
            {
                type: 'content', number: 'Módulo 6', title: 'Permisos y Procedimientos', subtitle: 'Gestión administrativa de seguridad',
                body: `<h3>Permiso de Trabajo en Altura (PETAR)</h3><p>Documento obligatorio que autoriza la ejecución de un trabajo en altura. Debe ser completado antes de iniciar la actividad.</p>
        <h3>Contenido del PETAR</h3><ul>
        <li><i class="fas fa-check"></i> Descripción de la tarea y ubicación</li>
        <li><i class="fas fa-check"></i> Identificación de peligros y riesgos</li>
        <li><i class="fas fa-check"></i> Medidas de control específicas</li>
        <li><i class="fas fa-check"></i> EPP requerido</li>
        <li><i class="fas fa-check"></i> Firmas de autorización (supervisor, trabajador, SSOMA)</li>
        <li><i class="fas fa-check"></i> Vigencia del permiso (máximo un turno)</li></ul>`},
            {
                type: 'content', number: 'Módulo 7', title: 'Buenas Prácticas y Casos Reales', subtitle: 'Lecciones aprendidas',
                body: `<h3>Buenas Prácticas</h3><ul>
        <li><i class="fas fa-thumbs-up"></i> Nunca trabajes solo en altura; siempre con vigía</li>
        <li><i class="fas fa-thumbs-up"></i> Inspecciona tu equipo antes de cada uso</li>
        <li><i class="fas fa-thumbs-up"></i> Mantén 3 puntos de apoyo al subir/bajar escaleras</li>
        <li><i class="fas fa-thumbs-up"></i> Ancla siempre tu línea de vida a un punto resistente (5,000 lbs mín.)</li>
        <li><i class="fas fa-thumbs-up"></i> No trabajes en altura bajo efectos de medicamentos o alcohol</li>
        <li><i class="fas fa-thumbs-up"></i> Señaliza y delimita el área inferior</li></ul>
        <div class="slide-warning"><i class="fas fa-exclamation-triangle"></i><span>Caso real: Un trabajador cayó 8 metros por no asegurar su línea de vida al cambiar de posición. Resultado: fractura múltiple. Causa raíz: falta de doble línea de anclaje.</span></div>`},
            {
                type: 'conclusion', number: 'Módulo 8', title: 'Conclusiones y Evaluación', subtitle: 'Resumen y próximos pasos',
                body: `<h3>Resumen del Curso</h3><ul>
        <li><i class="fas fa-check-circle"></i> El trabajo en altura es toda actividad sobre 1.80m del nivel del piso</li>
        <li><i class="fas fa-check-circle"></i> Requiere PETAR, capacitación vigente y EPP específico</li>
        <li><i class="fas fa-check-circle"></i> El arnés de cuerpo completo y línea de vida son obligatorios</li>
        <li><i class="fas fa-check-circle"></i> Aplica la jerarquía de controles: eliminar antes que proteger</li>
        <li><i class="fas fa-check-circle"></i> Inspecciona siempre tus equipos antes de usarlos</li></ul>
        <div class="slide-tip"><i class="fas fa-graduation-cap"></i><span>Has completado el contenido del curso. Ahora puedes realizar la evaluación para obtener tu certificado. ¡Éxitos!</span></div>`}
        ],
        exam: [
            { q: '¿A partir de qué altura se considera "trabajo en altura"?', o: ['1.00 metro', '1.50 metros', '1.80 metros', '2.50 metros'], a: 2 },
            { q: '¿Cuál es el EPP principal para prevenir caídas de altura?', o: ['Casco de seguridad', 'Arnés de cuerpo completo', 'Guantes de cuero', 'Botas de seguridad'], a: 1 },
            { q: '¿Qué documento autoriza la ejecución de trabajos en altura?', o: ['ATS', 'IPERC', 'PETAR', 'Check list'], a: 2 },
            { q: '¿Cuántos puntos de apoyo se deben mantener al subir una escalera?', o: ['1 punto', '2 puntos', '3 puntos', '4 puntos'], a: 2 },
            { q: '¿Cuál es la resistencia mínima de un punto de anclaje?', o: ['1,000 lbs', '2,500 lbs', '5,000 lbs', '10,000 lbs'], a: 2 },
            { q: '¿Qué tipo de protección son las barandas?', o: ['Protección activa', 'Protección pasiva', 'EPP', 'Control administrativo'], a: 1 },
            { q: 'Las caídas de altura representan qué porcentaje de accidentes fatales en construcción?', o: ['10%', '20%', '30%', '50%'], a: 2 },
            { q: '¿Qué norma internacional regula la protección contra caídas?', o: ['ISO 9001', 'ANSI Z359', 'NFPA 70E', 'API 650'], a: 1 },
            { q: '¿Cuál es la vigencia máxima de un PETAR?', o: ['Una hora', 'Un turno de trabajo', 'Una semana', 'Un mes'], a: 1 },
            { q: '¿Qué se debe hacer antes de cada uso del arnés?', o: ['Lavarlo', 'Inspeccionarlo visualmente', 'Pesarlo', 'Certificarlo'], a: 1 }
        ]
    },
    {
        id: 'espacios', name: 'Espacios Confinados', category: 'alto-riesgo',
        icon: 'fas fa-dungeon', image: 'images/course-espacios.png',
        duration: '2.5 horas', questions: 10, price: 29.90, demo: true,
        desc: 'Conoce los procedimientos seguros para ingreso a espacios confinados: monitoreo atmosférico, ventilación, rescate y permisos de trabajo.',
        slides: [
            {
                type: 'intro', number: 'Módulo 1', title: 'Introducción a Espacios Confinados', subtitle: 'Fundamentos y definiciones clave',
                body: `<h3>¿Qué es un Espacio Confinado?</h3><p>Un espacio confinado es un recinto con aberturas limitadas de entrada y salida, ventilación natural desfavorable, no diseñado para ocupación continua del trabajador, y que puede contener atmósferas peligrosas.</p>
        <h3>Ejemplos Comunes</h3><ul><li><i class="fas fa-box"></i> Tanques de almacenamiento y cisternas</li><li><i class="fas fa-box"></i> Silos y tolvas</li><li><i class="fas fa-box"></i> Tuberías de gran diámetro</li><li><i class="fas fa-box"></i> Pozos y zanjas profundas</li><li><i class="fas fa-box"></i> Calderas y recipientes a presión</li></ul>
        <div class="slide-warning"><i class="fas fa-exclamation-triangle"></i><span>El 60% de las muertes en espacios confinados corresponde a rescatistas no capacitados que ingresan a auxiliar.</span></div>`},
            {
                type: 'content', number: 'Módulo 2', title: 'Peligros Atmosféricos', subtitle: 'Monitoreo y control de la atmósfera',
                body: `<h3>Riesgos Atmosféricos</h3><ul><li><i class="fas fa-lungs"></i> <strong>Deficiencia de oxígeno:</strong> Nivel inferior a 19.5%</li><li><i class="fas fa-lungs"></i> <strong>Enriquecimiento de oxígeno:</strong> Superior a 23.5% (riesgo de incendio)</li><li><i class="fas fa-skull"></i> <strong>Gases tóxicos:</strong> CO, H2S, SO2, NH3</li><li><i class="fas fa-fire"></i> <strong>Atmósferas inflamables:</strong> LEL superior al 10%</li></ul>
        <div class="slide-info-grid"><div class="slide-info-card"><i class="fas fa-wind"></i><h4>O2 Normal</h4><p>20.9% - Nivel normal de oxígeno en atmósfera</p></div><div class="slide-info-card"><i class="fas fa-skull-crossbones"></i><h4>H2S Letal</h4><p>100 ppm - Concentración que causa muerte rápida</p></div></div>
        <div class="slide-tip"><i class="fas fa-lightbulb"></i><span>Siempre realiza monitoreo atmosférico ANTES de ingresar y de forma CONTINUA durante la permanencia.</span></div>`},
            {
                type: 'content', number: 'Módulo 3', title: 'Procedimiento de Ingreso Seguro', subtitle: 'Pasos para un ingreso controlado',
                body: `<h3>Pasos del Procedimiento</h3><ul><li><i class="fas fa-1"></i> Identificar y evaluar el espacio confinado</li><li><i class="fas fa-2"></i> Obtener el Permiso de Trabajo en Espacio Confinado</li><li><i class="fas fa-3"></i> Realizar aislamiento de energías (LOTO)</li><li><i class="fas fa-4"></i> Ventilación forzada previa al ingreso</li><li><i class="fas fa-5"></i> Monitoreo atmosférico (O2, LEL, CO, H2S)</li><li><i class="fas fa-6"></i> Designar vigía, entrante y equipo de rescate</li><li><i class="fas fa-7"></i> Ingreso con EPP apropiado y comunicación constante</li></ul>
        <h3>Roles Clave</h3><p><strong>Entrante:</strong> Persona autorizada que ingresa al espacio.<br><strong>Vigía:</strong> Persona que permanece en el exterior y monitorea al entrante.<br><strong>Supervisor:</strong> Persona que autoriza y supervisa la operación.</p>`},
            {
                type: 'content', number: 'Módulo 4', title: 'EPP y Equipos de Rescate', subtitle: 'Equipamiento necesario',
                body: `<h3>EPP Requerido</h3><ul><li><i class="fas fa-lungs"></i> Equipo de respiración autónomo (SCBA) o línea de aire</li><li><i class="fas fa-vest-patches"></i> Arnés de rescate tipo H con anillo D dorsal</li><li><i class="fas fa-headset"></i> Sistema de comunicación</li><li><i class="fas fa-broadcast-tower"></i> Detector multigás calibrado</li><li><i class="fas fa-hard-hat"></i> Casco, guantes, botas de seguridad</li></ul>
        <h3>Equipo de Rescate</h3><ul><li><i class="fas fa-life-ring"></i> Trípode de rescate con winche</li><li><i class="fas fa-first-aid"></i> Kit de primeros auxilios</li><li><i class="fas fa-phone"></i> Radio de comunicaciones de emergencia</li></ul>`},
            {
                type: 'conclusion', number: 'Módulo 5', title: 'Conclusiones y Evaluación', subtitle: 'Resumen del curso',
                body: `<h3>Puntos Clave</h3><ul><li><i class="fas fa-check-circle"></i> Un espacio confinado tiene acceso limitado y ventilación desfavorable</li><li><i class="fas fa-check-circle"></i> El monitoreo atmosférico es obligatorio antes y durante el ingreso</li><li><i class="fas fa-check-circle"></i> Siempre debe haber un vigía en el exterior</li><li><i class="fas fa-check-circle"></i> El plan de rescate debe estar listo ANTES del ingreso</li><li><i class="fas fa-check-circle"></i> Nunca ingrese a rescatar sin equipo y capacitación adecuada</li></ul>
        <div class="slide-tip"><i class="fas fa-graduation-cap"></i><span>Has completado el contenido. Ahora puedes realizar la evaluación. ¡Éxitos!</span></div>`}
        ],
        exam: [
            { q: '¿Cuál es el nivel mínimo aceptable de oxígeno en un espacio confinado?', o: ['16%', '18%', '19.5%', '21%'], a: 2 },
            { q: '¿Qué porcentaje del LEL se considera peligroso para ingresar?', o: ['Mayor al 5%', 'Mayor al 10%', 'Mayor al 25%', 'Mayor al 50%'], a: 1 },
            { q: '¿Quién debe permanecer en el exterior durante el ingreso?', o: ['El supervisor', 'El vigía', 'El paramédico', 'El ingeniero'], a: 1 },
            { q: '¿Qué gas es inodoro y puede causar asfixia sin que el trabajador lo note?', o: ['H2S', 'CO', 'NH3', 'SO2'], a: 1 },
            { q: '¿Cuál es el primer paso antes de ingresar a un espacio confinado?', o: ['Colocarse el arnés', 'Ingresar rápidamente', 'Evaluar e identificar el espacio', 'Llamar a los bomberos'], a: 2 },
            { q: '¿Qué equipo mide O2, LEL, CO y H2S simultáneamente?', o: ['Termómetro', 'Detector multigás', 'Anemómetro', 'Luxómetro'], a: 1 },
            { q: '¿Qué porcentaje de muertes en espacios confinados corresponde a rescatistas?', o: ['20%', '40%', '60%', '80%'], a: 2 },
            { q: '¿Qué tipo de ventilación se debe realizar antes del ingreso?', o: ['Natural', 'Forzada', 'No se requiere', 'Manual'], a: 1 },
            { q: '¿Cuál es la concentración letal de H2S?', o: ['10 ppm', '50 ppm', '100 ppm', '500 ppm'], a: 2 },
            { q: '¿Qué sistema permite extraer a un trabajador inconsciente?', o: ['Escalera', 'Trípode de rescate', 'Soga simple', 'Montacargas'], a: 1 }
        ]
    },
    {
        id: 'electrico', name: 'Riesgo Eléctrico', category: 'alto-riesgo',
        icon: 'fas fa-bolt', image: 'images/course-electrico.png',
        duration: '2 horas', questions: 10, price: 29.90, demo: true,
        desc: 'Identifica los peligros eléctricos, conoce las 5 reglas de oro y aplica medidas de seguridad para prevenir accidentes por contacto eléctrico.',
        slides: [
            {
                type: 'intro', number: 'Módulo 1', title: 'Introducción al Riesgo Eléctrico', subtitle: 'Conceptos fundamentales de electricidad y seguridad',
                body: `<h3>¿Qué es el Riesgo Eléctrico?</h3><p>Es la posibilidad de que una persona sufra un daño o lesión por contacto directo o indirecto con instalaciones eléctricas, arco eléctrico, o descargas electrostáticas.</p>
        <h3>Efectos de la Corriente en el Cuerpo</h3><div class="slide-info-grid"><div class="slide-info-card"><i class="fas fa-heartbeat"></i><h4>Fibrilación</h4><p>Desde 30 mA la corriente puede causar fibrilación ventricular y muerte</p></div><div class="slide-info-card"><i class="fas fa-fire"></i><h4>Quemaduras</h4><p>El arco eléctrico puede alcanzar temperaturas de 20,000°C</p></div></div>
        <div class="slide-warning"><i class="fas fa-exclamation-triangle"></i><span>La electricidad es invisible. Nunca asuma que un circuito está desenergizado sin verificarlo con un equipo de medición.</span></div>`},
            {
                type: 'content', number: 'Módulo 2', title: 'Las 5 Reglas de Oro', subtitle: 'Procedimiento fundamental de seguridad eléctrica',
                body: `<h3>Las 5 Reglas de Oro de la Seguridad Eléctrica</h3><ul>
        <li><i class="fas fa-1"></i> <strong>Desconectar:</strong> Abrir todas las fuentes de alimentación del circuito</li>
        <li><i class="fas fa-2"></i> <strong>Bloquear y señalizar:</strong> Prevenir la reconexión con candados y tarjetas</li>
        <li><i class="fas fa-3"></i> <strong>Verificar ausencia de tensión:</strong> Usar detector de voltaje verificado</li>
        <li><i class="fas fa-4"></i> <strong>Poner a tierra y cortocircuito:</strong> Instalar tierras temporales</li>
        <li><i class="fas fa-5"></i> <strong>Señalizar y delimitar:</strong> Proteger contra partes energizadas cercanas</li></ul>
        <div class="slide-tip"><i class="fas fa-lightbulb"></i><span>Las 5 reglas de oro deben aplicarse siempre en el orden indicado. Nunca omita ningún paso.</span></div>`},
            {
                type: 'content', number: 'Módulo 3', title: 'EPP y Distancias de Seguridad', subtitle: 'Protección ante riesgos eléctricos',
                body: `<h3>EPP para Trabajos Eléctricos</h3><ul>
        <li><i class="fas fa-hands"></i> Guantes dieléctricos según clase de voltaje</li>
        <li><i class="fas fa-hard-hat"></i> Casco dieléctrico clase E</li>
        <li><i class="fas fa-glasses"></i> Lentes con protección UV y anti-arco</li>
        <li><i class="fas fa-shoe-prints"></i> Calzado dieléctrico</li>
        <li><i class="fas fa-tshirt"></i> Ropa anti-flama (para riesgo de arco)</li></ul>
        <h3>Distancias Mínimas de Seguridad</h3><div class="slide-info-grid"><div class="slide-info-card"><i class="fas fa-bolt"></i><h4>Baja Tensión</h4><p>Hasta 1,000V: Distancia mínima 0.60 m</p></div><div class="slide-info-card"><i class="fas fa-bolt"></i><h4>Alta Tensión</h4><p>Más de 1,000V: Según tabla de distancias normada</p></div></div>`},
            {
                type: 'conclusion', number: 'Módulo 4', title: 'Conclusiones y Evaluación', subtitle: 'Resumen del curso',
                body: `<h3>Puntos Clave</h3><ul><li><i class="fas fa-check-circle"></i> Nunca trabaje en circuitos energizados sin autorización</li><li><i class="fas fa-check-circle"></i> Aplique siempre las 5 Reglas de Oro en orden</li><li><i class="fas fa-check-circle"></i> Use EPP dieléctrico adecuado al nivel de tensión</li><li><i class="fas fa-check-circle"></i> La corriente alterna es más peligrosa que la continua a niveles bajos</li><li><i class="fas fa-check-circle"></i> En caso de electrocución: NO toque a la víctima directamente</li></ul>
        <div class="slide-tip"><i class="fas fa-graduation-cap"></i><span>Has completado el contenido. Ahora puedes realizar la evaluación. ¡Éxitos!</span></div>`}
        ],
        exam: [
            { q: '¿Cuál es la primera de las 5 Reglas de Oro?', o: ['Señalizar', 'Verificar tensión', 'Desconectar', 'Poner a tierra'], a: 2 },
            { q: '¿A partir de qué intensidad de corriente se produce fibrilación ventricular?', o: ['1 mA', '10 mA', '30 mA', '100 mA'], a: 2 },
            { q: '¿Qué tipo de guantes se utilizan para trabajos eléctricos?', o: ['De cuero', 'Dieléctricos', 'De nitrilo', 'De algodón'], a: 1 },
            { q: '¿Qué se debe hacer después de bloquear un circuito?', o: ['Trabajar inmediatamente', 'Poner a tierra', 'Verificar ausencia de tensión', 'Señalizar únicamente'], a: 2 },
            { q: '¿Qué temperatura puede alcanzar un arco eléctrico?', o: ['500°C', '2,000°C', '10,000°C', '20,000°C'], a: 3 },
            { q: '¿Cuál es la distancia mínima de seguridad para baja tensión?', o: ['0.30 m', '0.60 m', '1.00 m', '2.00 m'], a: 1 },
            { q: '¿Hasta qué voltaje se considera baja tensión?', o: ['220V', '440V', '1,000V', '10,000V'], a: 2 },
            { q: '¿Qué norma regula la seguridad eléctrica en EEUU?', o: ['OSHA 1910', 'ANSI Z359', 'API 650', 'ASME B31'], a: 0 },
            { q: '¿Qué tipo de ropa protege contra arco eléctrico?', o: ['Algodón', 'Poliéster', 'Anti-flama', 'Impermeable'], a: 2 },
            { q: '¿Qué NO se debe hacer si alguien sufre electrocución?', o: ['Llamar emergencias', 'Cortar la electricidad', 'Tocar a la víctima directamente', 'Aplicar RCP después de liberar'], a: 2 }
        ]
    },
    { id: 'excavaciones', name: 'Excavaciones Seguras', category: 'alto-riesgo', icon: 'fas fa-digging', image: '', duration: '1.5 horas', questions: 10, price: 29.90, demo: false, desc: 'Procedimientos seguros para excavaciones y zanjas. Control de taludes, entibados y prevención de derrumbes.' },
    { id: 'izaje', name: 'Izaje de Cargas', category: 'alto-riesgo', icon: 'fas fa-truck-loading', image: '', duration: '2 horas', questions: 10, price: 29.90, demo: false, desc: 'Técnicas seguras de izaje: uso de grúas, eslingas, señales y plan de izaje.' },
    { id: 'caliente', name: 'Trabajos en Caliente', category: 'alto-riesgo', icon: 'fas fa-fire-alt', image: '', duration: '1.5 horas', questions: 10, price: 29.90, demo: false, desc: 'Seguridad en soldadura, corte y esmerilado. Control de chispas e incendio.' },
    { id: 'loto', name: 'Bloqueo y Etiquetado (LOTO)', category: 'alto-riesgo', icon: 'fas fa-lock', image: '', duration: '1.5 horas', questions: 10, price: 29.90, demo: false, desc: 'Procedimiento LOTO para aislamiento de energías peligrosas.' },
    { id: 'epp', name: 'Uso de EPP', category: 'ssoma', icon: 'fas fa-hard-hat', image: '', duration: '1 hora', questions: 10, price: 29.90, demo: false, desc: 'Selección, uso correcto e inspección de Equipos de Protección Personal.' },
    { id: 'defensivo', name: 'Manejo Defensivo', category: 'ssoma', icon: 'fas fa-car', image: '', duration: '2 horas', questions: 10, price: 29.90, demo: false, desc: 'Técnicas de conducción segura y prevención de accidentes de tránsito.' },
    { id: 'primeros', name: 'Primeros Auxilios', category: 'emergencias', icon: 'fas fa-first-aid', image: '', duration: '2 horas', questions: 10, price: 29.90, demo: false, desc: 'Respuesta inicial ante emergencias médicas: RCP, hemorragias, fracturas.' },
    { id: 'emergencias', name: 'Respuesta a Emergencias', category: 'emergencias', icon: 'fas fa-exclamation-triangle', image: '', duration: '1.5 horas', questions: 10, price: 29.90, demo: false, desc: 'Planes de emergencia, evacuación, brigadas y simulacros.' },
    { id: 'incidentes', name: 'Investigación de Incidentes', category: 'ssoma', icon: 'fas fa-search', image: '', duration: '2 horas', questions: 10, price: 29.90, demo: false, desc: 'Metodología para investigar incidentes: causa raíz, árbol de causas.' },
    { id: 'maquinaria', name: 'Seguridad en Maquinaria', category: 'ssoma', icon: 'fas fa-cogs', image: '', duration: '1.5 horas', questions: 10, price: 29.90, demo: false, desc: 'Resguardos, protección en máquinas y herramientas de poder.' },
    { id: 'iperc', name: 'ATS / IPERC', category: 'ssoma', icon: 'fas fa-clipboard-list', image: '', duration: '2 horas', questions: 10, price: 29.90, demo: false, desc: 'Elaboración de IPERC y Análisis de Trabajo Seguro (ATS).' },
    { id: 'otros', name: 'Otros Cursos SSOMA', category: 'ssoma', icon: 'fas fa-book-open', image: '', duration: 'Variable', questions: 10, price: 29.90, demo: false, desc: 'Ergonomía, estrés térmico, trabajos nocturnos y más temas SSOMA.' }
];

// ===== STATE =====
let currentView = 'home';
let currentCourse = null;
let currentSlide = 0;
let userData = {};
let examTimer = null;
let examTimeLeft = 1200;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => document.getElementById('preloader').classList.add('hidden'), 2500);
    initParticles();
    initNavbar();
    initCounters();
    renderFeaturedCourses();
    renderAllCourses();
    // Date is now auto-set in startExam
    const saved = localStorage.getItem('ipreven_progress');
    if (saved) { try { const d = JSON.parse(saved); if (d.courseId && d.slide) { /* can restore */ } } catch (e) { } }
});

// ===== NAVIGATION =====
function navigateTo(view, data) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById('view-' + view).classList.add('active');
    currentView = view;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.querySelector(`[data-section="${view}"]`)?.classList.add('active');
    if (view === 'exam' && currentCourse) {
        document.getElementById('examCourseTitle').textContent = 'Evaluación: ' + currentCourse.name;
        document.getElementById('userDataForm').style.display = 'block';
        document.getElementById('examQuestions').style.display = 'none';
        document.getElementById('examResults').style.display = 'none';
    }
}

function startCourse(courseId) {
    const course = COURSES_DATA.find(c => c.id === courseId);
    if (!course) return;
    if (!course.demo || !course.slides) { alert('Este curso estará disponible próximamente. Los cursos demo disponibles son: Trabajo en Altura, Espacios Confinados y Riesgo Eléctrico.'); return; }
    currentCourse = course;
    currentSlide = 0;
    document.getElementById('courseTitle').textContent = course.name;
    renderSlides();
    navigateTo('course');
}

// ===== SLIDES =====
function renderSlides() {
    const container = document.getElementById('slideContainer');
    container.innerHTML = '';
    currentCourse.slides.forEach((s, i) => {
        const slide = document.createElement('div');
        slide.className = 'slide' + (i === 0 ? ' active' : '');
        slide.innerHTML = `<div class="slide-header"><span class="slide-number">${s.number}</span><h2>${s.title}</h2><p class="slide-subtitle">${s.subtitle}</p></div><div class="slide-body">${s.body}</div>`;
        container.appendChild(slide);
    });
    updateSlideControls();
}

function nextSlide() {
    if (currentSlide < currentCourse.slides.length - 1) { currentSlide++; showSlide(); }
}
function prevSlide() {
    if (currentSlide > 0) { currentSlide--; showSlide(); }
}
function showSlide() {
    document.querySelectorAll('.slide').forEach((s, i) => s.classList.toggle('active', i === currentSlide));
    updateSlideControls();
    saveProgress();
}
function updateSlideControls() {
    const total = currentCourse.slides.length;
    const pct = Math.round(((currentSlide + 1) / total) * 100);
    document.getElementById('btnPrev').disabled = currentSlide === 0;
    const isLast = currentSlide === total - 1;
    document.getElementById('btnNext').style.display = isLast ? 'none' : '';
    document.getElementById('btnExam').style.display = isLast ? '' : 'none';
    document.getElementById('courseProgressBar').style.width = pct + '%';
    document.getElementById('courseProgressText').textContent = `Diapositiva ${currentSlide + 1} de ${total}`;
    document.getElementById('courseProgressPercent').textContent = pct + '%';
    document.getElementById('slideCounter').textContent = `${currentSlide + 1} / ${total}`;
}
function saveProgress() {
    if (currentCourse) localStorage.setItem('ipreven_progress', JSON.stringify({ courseId: currentCourse.id, slide: currentSlide }));
}

// ===== EXAM =====
function startExam(e) {
    e.preventDefault();
    userData = {
        fullName: document.getElementById('fullName').value.trim(),
        docId: document.getElementById('docId').value.trim(),
        email: document.getElementById('email').value.trim(),
        company: document.getElementById('company').value.trim(),
        position: document.getElementById('position').value.trim(),
        date: new Date().toISOString().split('T')[0]
    };
    document.getElementById('userDataForm').style.display = 'none';
    document.getElementById('examQuestions').style.display = 'block';
    document.getElementById('examTitle').textContent = 'Evaluación: ' + currentCourse.name;
    renderQuestions();
    startTimer();
}

function renderQuestions() {
    const container = document.getElementById('questionsContainer');
    container.innerHTML = '';
    currentCourse.exam.forEach((q, qi) => {
        let html = `<div class="question-block"><div class="question-number">Pregunta ${qi + 1} de ${currentCourse.exam.length}</div><div class="question-text">${q.q}</div><div class="question-options">`;
        q.o.forEach((opt, oi) => {
            html += `<label class="question-option" onclick="selectOption(this, ${qi}, ${oi})"><input type="radio" name="q${qi}" value="${oi}"><span class="option-radio"></span><span>${opt}</span></label>`;
        });
        html += '</div></div>';
        container.innerHTML += html;
    });
    document.getElementById('examProgressBar').style.width = '0%';
}

function selectOption(el, qi, oi) {
    el.closest('.question-options').querySelectorAll('.question-option').forEach(o => o.classList.remove('selected'));
    el.classList.add('selected');
    el.querySelector('input').checked = true;
    const answered = document.querySelectorAll('.question-option.selected').length;
    document.getElementById('examProgressBar').style.width = (answered / currentCourse.exam.length * 100) + '%';
}

function startTimer() {
    examTimeLeft = 1200;
    if (examTimer) clearInterval(examTimer);
    examTimer = setInterval(() => {
        examTimeLeft--;
        const m = Math.floor(examTimeLeft / 60), s = examTimeLeft % 60;
        document.getElementById('examTimer').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        if (examTimeLeft <= 0) { clearInterval(examTimer); submitExam(); }
    }, 1000);
}

function submitExam() {
    clearInterval(examTimer);
    let correct = 0;
    currentCourse.exam.forEach((q, i) => {
        const sel = document.querySelector(`input[name="q${i}"]:checked`);
        if (sel && parseInt(sel.value) === q.a) correct++;
    });
    const total = currentCourse.exam.length;
    const pct = Math.round((correct / total) * 100);
    const passed = pct >= 70;

    document.getElementById('examQuestions').style.display = 'none';
    document.getElementById('examResults').style.display = 'block';

    const icon = document.getElementById('resultsIcon');
    icon.className = 'results-icon ' + (passed ? 'pass' : 'fail');
    icon.innerHTML = passed ? '<i class="fas fa-trophy"></i>' : '<i class="fas fa-times-circle"></i>';

    document.getElementById('resultsTitle').textContent = passed ? '¡Felicidades, Aprobaste!' : 'No Aprobaste';
    document.getElementById('correctCount').textContent = correct;
    document.getElementById('incorrectCount').textContent = total - correct;
    document.getElementById('scorePercent').textContent = pct + '%';
    document.getElementById('resultsMessage').textContent = passed
        ? 'Has demostrado los conocimientos necesarios. Puedes obtener tu certificado digital.'
        : 'Necesitas un mínimo de 70% para aprobar. Te recomendamos repasar el contenido e intentar nuevamente.';

    // Animate score
    const scoreVal = document.getElementById('scoreValue');
    const scoreArc = document.getElementById('scoreArc');
    const circumference = 339.292;
    scoreVal.textContent = '0';
    scoreArc.style.color = passed ? 'var(--success)' : 'var(--danger)';
    let counter = 0;
    const interval = setInterval(() => {
        counter++;
        scoreVal.textContent = counter;
        scoreArc.style.strokeDashoffset = circumference - (circumference * counter / 100);
        if (counter >= pct) clearInterval(interval);
    }, 20);

    const actions = document.getElementById('resultsActions');
    if (passed) {
        actions.innerHTML = `<button class="btn btn-success btn-lg" onclick="openPaymentModal()"><i class="fas fa-certificate"></i> Obtener Certificado</button><button class="btn btn-secondary" onclick="navigateTo('courses')"><i class="fas fa-th-large"></i> Ver Otros Cursos</button>`;
    } else {
        actions.innerHTML = `<button class="btn btn-primary btn-lg" onclick="startCourse('${currentCourse.id}')"><i class="fas fa-redo"></i> Repasar Contenido</button><button class="btn btn-secondary" onclick="navigateTo('courses')"><i class="fas fa-th-large"></i> Ver Otros Cursos</button>`;
    }
}

// ===== PAYMENT (PayPal) =====
let paypalRendered = false;

function openPaymentModal() {
    document.getElementById('paymentCourseName').textContent = currentCourse.name;
    document.getElementById('paymentModal').classList.add('active');
    if (!paypalRendered) {
        renderPayPalButton();
    }
}
function closePaymentModal() { document.getElementById('paymentModal').classList.remove('active'); }

function renderPayPalButton() {
    const container = document.getElementById('paypal-container');
    container.innerHTML = '';
    try {
        if (typeof paypal !== 'undefined' && paypal.HostedButtons) {
            paypal.HostedButtons({
                hostedButtonId: "REEMPLAZAR_CON_EL_ID_DEL_BOTON"
            }).render("#paypal-container").then(() => {
                document.getElementById('paypalLoadingMsg').style.display = 'none';
                paypalRendered = true;
            }).catch(err => {
                console.log('PayPal render info:', err);
                showFallbackPayment();
            });
        } else {
            showFallbackPayment();
        }
    } catch (e) {
        showFallbackPayment();
    }
}

function showFallbackPayment() {
    // Fallback: show a simulated payment button when PayPal SDK is not available
    document.getElementById('paypalLoadingMsg').style.display = 'none';
    const container = document.getElementById('paypal-container');
    container.innerHTML = `
    <div style="text-align:center; padding: 20px;">
      <p style="color: var(--text-light); margin-bottom: 16px; font-size: .9rem;"><i class="fab fa-paypal" style="font-size:2rem;color:#003087;margin-bottom:8px;display:block;"></i>Para activar el pago real con PayPal, reemplaza el <code>hostedButtonId</code> en el código con tu ID de botón de PayPal.</p>
      <button class="btn btn-success btn-lg btn-full" onclick="simulatePaymentSuccess()">
        <i class="fas fa-lock"></i> Simular Pago y Obtener Certificado (Demo)
      </button>
    </div>`;
}

function simulatePaymentSuccess() {
    closePaymentModal();
    document.getElementById('successModal').classList.add('active');
    setTimeout(() => generateCertificate(), 1500);
}

// Called after PayPal confirms payment
function onPaymentApproved() {
    closePaymentModal();
    document.getElementById('successModal').classList.add('active');
    setTimeout(() => generateCertificate(), 1500);
}

function closeSuccessModal() { document.getElementById('successModal').classList.remove('active'); }

// ===== CERTIFICATE =====
function generateCertificate() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    const w = 297, h = 210;
    const certCode = 'IPRV-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substr(2, 4).toUpperCase();

    // Background
    doc.setFillColor(15, 43, 70);
    doc.rect(0, 0, w, h, 'F');

    // Inner white area
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(15, 15, w - 30, h - 30, 3, 3, 'F');

    // Border
    doc.setDrawColor(232, 114, 12);
    doc.setLineWidth(1);
    doc.roundedRect(18, 18, w - 36, h - 36, 2, 2, 'S');
    doc.setDrawColor(15, 43, 70);
    doc.setLineWidth(0.5);
    doc.roundedRect(20, 20, w - 40, h - 40, 2, 2, 'S');

    // Top accent bar
    doc.setFillColor(232, 114, 12);
    doc.rect(20, 20, w - 40, 8, 'F');

    // Header
    doc.setFillColor(15, 43, 70);
    doc.rect(20, 28, w - 40, 25, 'F');

    // Logo text
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(255, 255, 255);
    doc.text('IPREVEN', w / 2, 38, { align: 'center' });
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(200, 200, 200);
    doc.text('INNOVACIÓN Y PREVENCIÓN EN SEGURIDAD', w / 2, 47, { align: 'center' });

    // Certificate title
    doc.setTextColor(15, 43, 70);
    doc.setFontSize(28);
    doc.setFont('helvetica', 'bold');
    doc.text('CERTIFICADO DE CAPACITACIÓN', w / 2, 72, { align: 'center' });

    // Decorative line
    doc.setDrawColor(232, 114, 12);
    doc.setLineWidth(1);
    doc.line(w / 2 - 50, 77, w / 2 + 50, 77);

    // Conferido text
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 100, 100);
    doc.text('Se otorga el presente certificado a:', w / 2, 90, { align: 'center' });

    // Name
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 43, 70);
    doc.text(userData.fullName.toUpperCase(), w / 2, 105, { align: 'center' });

    // Line under name
    doc.setDrawColor(200, 200, 200);
    doc.setLineWidth(0.3);
    doc.line(60, 110, w - 60, 110);

    // Doc ID
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(140, 140, 140);
    doc.text(`Documento de Identidad: ${userData.docId}`, w / 2, 117, { align: 'center' });

    // Course text
    doc.setFontSize(11);
    doc.setTextColor(80, 80, 80);
    doc.text('Por haber completado satisfactoriamente el curso de capacitación:', w / 2, 128, { align: 'center' });

    // Course name
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(232, 114, 12);
    doc.text(currentCourse.name.toUpperCase(), w / 2, 140, { align: 'center' });

    // Details
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(120, 120, 120);
    doc.text(`Empresa: ${userData.company}  |  Cargo: ${userData.position}  |  Ciudad: ${userData.city}`, w / 2, 150, { align: 'center' });
    doc.text(`Duración: ${currentCourse.duration}  |  Modalidad: Virtual  |  Fecha: ${userData.date}`, w / 2, 157, { align: 'center' });

    // Signature area
    doc.setDrawColor(180, 180, 180);
    doc.setLineWidth(0.3);
    doc.line(50, 175, 120, 175);
    doc.line(w - 120, 175, w - 50, 175);

    doc.setFontSize(8);
    doc.setTextColor(100, 100, 100);
    doc.text('Director Académico', 85, 180, { align: 'center' });
    doc.text('IPREVEN', 85, 185, { align: 'center' });
    doc.text('Coordinador SSOMA', w - 85, 180, { align: 'center' });
    doc.text('IPREVEN', w - 85, 185, { align: 'center' });

    // Seal
    doc.setDrawColor(232, 114, 12);
    doc.setLineWidth(0.8);
    doc.circle(w / 2, 178, 12, 'S');
    doc.setFontSize(6);
    doc.setTextColor(232, 114, 12);
    doc.setFont('helvetica', 'bold');
    doc.text('IPREVEN', w / 2, 177, { align: 'center' });
    doc.text('CERTIFICADO', w / 2, 181, { align: 'center' });

    // Bottom bar
    doc.setFillColor(15, 43, 70);
    doc.rect(20, h - 32, w - 40, 12, 'F');
    doc.setFontSize(7);
    doc.setTextColor(200, 200, 200);
    doc.setFont('helvetica', 'normal');
    doc.text(`Código de verificación: ${certCode}  |  Certificado avalado por IPREVEN  |  www.ipreven.com`, w / 2, h - 25, { align: 'center' });

    doc.save(`Certificado_IPREVEN_${currentCourse.name.replace(/\s/g, '_')}_${userData.fullName.replace(/\s/g, '_')}.pdf`);
}

// ===== RENDER COURSES =====
function renderFeaturedCourses() {
    const grid = document.getElementById('featuredGrid');
    const featured = COURSES_DATA.filter(c => c.demo);
    grid.innerHTML = featured.map(c => courseCardHTML(c)).join('');
}

function renderAllCourses() {
    const grid = document.getElementById('coursesGrid');
    grid.innerHTML = COURSES_DATA.map(c => courseCardHTML(c)).join('');
}

function courseCardHTML(c) {
    const hasImage = c.image && c.image !== '';
    return `<div class="course-card" data-category="${c.category}">
    <div class="course-card-image">
      ${hasImage ? `<img src="${c.image}" alt="${c.name}">` : `<div class="course-card-icon-overlay"><i class="${c.icon}"></i></div>`}
      ${c.demo ? '<span class="course-card-badge">Demo Disponible</span>' : ''}
    </div>
    <div class="course-card-body">
      <span class="course-card-category">${c.category.replace('-', ' ')}</span>
      <h3 class="course-card-title">${c.name}</h3>
      <p class="course-card-desc">${c.desc}</p>
      <div class="course-card-meta">
        <span><i class="fas fa-clock"></i> ${c.duration}</span>
        <span><i class="fas fa-question-circle"></i> ${c.questions} preguntas</span>
        <span><i class="fas fa-certificate"></i> Certificado</span>
      </div>
      <div class="course-card-action">
        <button class="course-card-btn ${c.demo ? 'demo-available' : ''}" onclick="startCourse('${c.id}')">
          <i class="fas ${c.demo ? 'fa-play-circle' : 'fa-lock'}"></i> ${c.demo ? 'Iniciar Curso' : 'Próximamente'}
        </button>
      </div>
    </div>
  </div>`;
}

function filterCourses(cat, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.course-card').forEach(card => {
        card.style.display = (cat === 'all' || card.dataset.category === cat) ? '' : 'none';
    });
}

// ===== PARTICLES =====
function initParticles() {
    const container = document.getElementById('heroParticles');
    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 6 + 2;
        p.style.cssText = `width:${size}px;height:${size}px;left:${Math.random() * 100}%;animation-duration:${Math.random() * 10 + 8}s;animation-delay:${Math.random() * 5}s;`;
        container.appendChild(p);
    }
}

// ===== NAVBAR =====
function initNavbar() {
    window.addEventListener('scroll', () => {
        document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
        document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 400);
    });
    document.getElementById('navToggle').addEventListener('click', () => {
        document.getElementById('navLinks').classList.toggle('open');
    });
}

// ===== COUNTERS =====
function initCounters() {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('[data-count]').forEach(el => {
                    const target = parseInt(el.dataset.count);
                    let current = 0;
                    const step = Math.ceil(target / 60);
                    const timer = setInterval(() => {
                        current += step;
                        if (current >= target) { current = target; clearInterval(timer); }
                        el.textContent = current.toLocaleString();
                    }, 30);
                });
                observer.unobserve(entry.target);
            }
        });
    });
    const stats = document.querySelector('.hero-stats');
    if (stats) observer.observe(stats);
}

// ===== FAQ =====
function toggleFaq(btn) {
    const item = btn.closest('.faq-item');
    const wasActive = item.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
    if (!wasActive) item.classList.add('active');
}
