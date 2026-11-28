const content = document.getElementById('content');
const pages = {
  home: 'Inicio', courses: 'Cursos', library: 'Biblioteca', clubs: 'Clubes',
  activities: 'Actividades', yokai: 'Yokai IA', progress: 'Mi progreso',
  calendar: 'Calendario', profile: 'Mi perfil', settings: 'Configuración', admin: 'Administración'
};
let currentUser = localStorage.getItem('yokai-demo-user') || 'Estudiante';
let theme = localStorage.getItem('yokai-theme') || 'light';
document.body.classList.toggle('dark', theme === 'dark');
document.getElementById('topUser').textContent = currentUser;

const courseData = [
  {name:'Alight Motion',level:'Principiante',desc:'Conoce la interfaz, las capas y las herramientas esenciales.',icon:'✦'},
  {name:'Alight Motion',level:'Intermedio',desc:'Explora efectos, movimientos y composición visual.',icon:'◈'},
  {name:'ibis Paint',level:'Principiante',desc:'Aprende las herramientas básicas de ilustración digital.',icon:'✎'},
  {name:'ibis Paint',level:'Avanzado',desc:'Perfecciona técnicas, acabados y recursos de ilustración.',icon:'✿'}
];
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2400)}
function go(page){
  if(!pages[page]) return;
  document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
  document.getElementById('crumb').textContent=pages[page];
  document.getElementById('sidebar').classList.remove('open');
  render(page);
}
function card(icon,title,desc,action,label='Explorar'){return `<article class="feature-card"><div class="big">${icon}</div><h3>${title}</h3><p>${desc}</p><button onclick="${action}">${label}</button></article>`}
function home(){return `
  <div class="welcome"><div><span class="pill">TU ESPACIO CREATIVO</span><h1>¡Hola, ${escapeHtml(currentUser)}! ¿Qué aprenderemos hoy?</h1><p>Un nuevo día para aprender, experimentar y crear.</p></div><div class="mascot">🐾<small>Kiro</small></div></div>
  <div class="grid stats">
    <div class="stat"><div class="stat-top">Mis puntos <span class="stat-icon">✧</span></div><strong>120</strong><small>Puntos acumulados · demostración</small></div>
    <div class="stat"><div class="stat-top">Mi nivel <span class="stat-icon">◇</span></div><strong>Aprendiz</strong><small>Tu camino creativo</small></div>
    <div class="stat"><div class="stat-top">Actividades <span class="stat-icon">✓</span></div><strong>3</strong><small>Ejemplo de actividades</small></div>
    <div class="stat"><div class="stat-top">Cursos <span class="stat-icon">▣</span></div><strong>2</strong><small>Áreas disponibles</small></div>
  </div>
  <div class="section-head"><h2>Continuar aprendiendo</h2><button class="text-btn" onclick="go('courses')">Ver cursos →</button></div>
  <div class="card continue"><div class="course-icon">✦</div><div class="grow"><strong>Alight Motion · Introducción</strong><p class="muted small">Tu último curso consultado aparecerá aquí.</p><div class="progress"><span></span></div></div><span class="pill">Demo</span></div>
  <div class="section-head"><h2>Explora Yokai Studio</h2></div>
  <div class="grid quick-grid">
    <button class="quick" onclick="go('library')"><b>▤</b>Biblioteca<small>Materiales y tutoriales</small></button>
    <button class="quick" onclick="go('yokai')"><b>✧</b>Yokai IA<small>Tu asistente académico</small></button>
    <button class="quick" onclick="go('clubs')"><b>♧</b>Clubes<small>Espacios creativos</small></button>
    <button class="quick" onclick="go('progress')"><b>☆</b>Mi progreso<small>Puntos y calificaciones</small></button>
  </div>
  <div class="grid two-col"><div><div class="section-head"><h2>Mis actividades</h2><button class="text-btn" onclick="go('activities')">Ver todas →</button></div><div class="card"><div class="list-row"><span class="course-icon">✓</span><div><strong>Mis entregas y calificaciones</strong><small>Consulta tus resultados y comentarios.</small></div></div><div class="list-row"><span class="course-icon">☆</span><div><strong>Retroalimentación</strong><small>Revisa las observaciones del administrador.</small></div></div></div></div>
  <div><div class="section-head"><h2>Últimos avisos</h2><button class="text-btn" onclick="toast('Los avisos reales se conectarán al panel administrativo.')">Ver todos →</button></div><div class="card"><div class="notice-row"><i class="notice-dot"></i><div><strong>Bienvenido a Yokai Studio</strong><small>Este es un aviso de demostración.</small></div></div><div class="notice-row"><i class="notice-dot"></i><div><strong>Explora tus cursos</strong><small>Alight Motion e ibis Paint.</small></div></div></div></div></div>`}
function pageIntro(title,desc){return `<div class="page-intro"><h1>${title}</h1><p>${desc}</p></div>`}
function render(page){
 let html='';
 switch(page){
 case 'home': html=home(); break;
 case 'courses': html=pageIntro('Cursos','Aprende edición y desarrolla tus habilidades a tu propio ritmo.')+`<div class="grid cards-3">${courseData.map(c=>card(c.icon,c.name+' · '+c.level,c.desc,"toast('Los contenidos del curso se añadirán en la siguiente fase.')")).join('')}</div>`;break;
 case 'library': html=pageIntro('Biblioteca','Guarda recursos útiles y encuentra materiales para tus proyectos.')+`<div class="field"><input id="libSearch" placeholder="Buscar materiales..."></div><div class="grid cards-3">${card('▤','Guías y apuntes','Materiales de apoyo para aprender edición.',"toast('La biblioteca se conectará al almacenamiento.')")}${card('▶','Tutoriales en vídeo','Aprende mediante recursos audiovisuales.',"toast('Los tutoriales se añadirán aquí.')")}${card('♡','Mis favoritos','Accede rápidamente a tus recursos guardados.',"toast('Todavía no tienes favoritos guardados.')")}</div>`;break;
 case 'clubs': html=pageIntro('Clubes creativos','Explora los clubes y participa libremente en sus actividades.')+`<div class="grid cards-3">${card('✎','Club de edición','Un espacio para experimentar con proyectos de edición.',"toast('La inscripción a clubes se conectará próximamente.')")}${card('✿','Club de ilustración','Comparte tu interés por el dibujo digital.',"toast('La inscripción a clubes se conectará próximamente.')")}${card('✧','Desafíos creativos','Concursos y retos organizados por la academia.',"toast('Los desafíos se publicarán aquí.')")}</div>`;break;
 case 'activities': html=pageIntro('Actividades','Consulta tus entregas, calificaciones y comentarios.')+`<div class="card"><div class="empty">Todavía no hay actividades publicadas.<br>Cuando el administrador publique una, aparecerá aquí.</div></div>`;break;
 case 'yokai': html=pageIntro('Yokai IA','Tu asistente académico para aprender edición y diseño.')+`<div class="card"><div class="welcome"><div><span class="pill">ASISTENTE ACADÉMICO</span><h2>¡Holaaa! Soy Kiro 🐾</h2><p>¿Qué aprenderemos hoy?</p></div><div class="mascot">✧<small>Kiro</small></div></div><div class="empty" style="margin-top:18px">La conexión con el servicio de inteligencia artificial se configurará en una fase posterior.</div><div class="field"><label>Tu pregunta</label><textarea rows="3" placeholder="Escribe tu duda sobre Alight Motion o ibis Paint..." disabled></textarea></div><button class="primary" disabled>Enviar pregunta</button></div>`;break;
 case 'progress': html=pageIntro('Mi progreso','Un resumen de tu recorrido académico en Yokai Studio.')+`<div class="grid stats"><div class="stat"><div class="stat-top">Puntos</div><strong>120</strong><small>Ejemplo de demostración</small></div><div class="stat"><div class="stat-top">Nivel</div><strong>Aprendiz</strong><small>Insignia de ejemplo</small></div><div class="stat"><div class="stat-top">Calificación media</div><strong>—</strong><small>Aún sin calificaciones</small></div><div class="stat"><div class="stat-top">Ranking</div><strong>—</strong><small>Se activará al conectar cuentas</small></div></div><div class="card"><h2>Mis calificaciones</h2><div class="empty">Tus calificaciones y comentarios aparecerán aquí.</div></div>`;break;
 case 'calendar': html=pageIntro('Calendario académico','Consulta fechas de entrega, concursos y eventos importantes.')+`<div class="card"><div class="empty">Aún no hay eventos programados.</div></div>`;break;
 case 'profile': html=pageIntro('Mi perfil','Tu espacio personal dentro de Yokai Studio.')+`<div class="card"><div class="continue"><div class="avatar" style="width:64px;height:64px;font-size:24px">Y</div><div><h2 style="margin:0">${escapeHtml(currentUser)}</h2><p class="muted small">ID de estudiante: se asignará al conectar el registro real.</p></div></div><div class="grid stats"><div class="stat"><div class="stat-top">Puntos</div><strong>120</strong></div><div class="stat"><div class="stat-top">Nivel</div><strong>Aprendiz</strong></div></div><p class="muted small">La foto de perfil es opcional. Los datos personales no son necesarios para la cuenta.</p></div>`;break;
 case 'settings': html=pageIntro('Configuración','Personaliza tu experiencia en Yokai Studio.')+`<div class="card"><h2>Cuenta de demostración</h2><div class="field"><label>Nombre de usuario</label><input id="usernameInput" value="${escapeAttr(currentUser)}" maxlength="24"></div><button class="primary" onclick="saveUsername()">Guardar usuario</button><div class="section-head"><h2>Apariencia</h2></div><button class="secondary" onclick="toggleTheme()">Cambiar modo claro / oscuro</button><p class="muted small" style="margin-top:18px">La gestión real de contraseña y recuperación se activará al conectar el sistema seguro de cuentas.</p></div>`;break;
 case 'admin': html=pageIntro('Panel de administración','Centro de control de Yokai Studio. Esta vista es una maqueta y todavía no tiene permisos ni datos reales.')+`<div class="grid stats"><div class="stat"><div class="stat-top">Estudiantes registrados</div><strong>—</strong><small>Esperando base de datos</small></div><div class="stat"><div class="stat-top">Por calificar</div><strong>—</strong><small>Esperando actividades</small></div><div class="stat"><div class="stat-top">Calificadas</div><strong>—</strong><small>Esperando entregas</small></div><div class="stat"><div class="stat-top">Puntos repartidos</div><strong>—</strong><small>Esperando registros</small></div></div><div class="grid cards-3">${card('♙','Estudiantes','Buscar y administrar perfiles.',"toast('Gestión de estudiantes pendiente de conexión.')")}${card('✓','Actividades','Crear actividades y calificar entregas.',"toast('Gestión de actividades pendiente de conexión.')")}${card('▤','Biblioteca','Publicar y organizar recursos.',"toast('Gestión de biblioteca pendiente de conexión.')")}${card('♧','Clubes','Crear y administrar clubes.',"toast('Gestión de clubes pendiente de conexión.')")}${card('▣','Avisos y calendario','Programar comunicaciones y eventos.',"toast('Avisos pendientes de conexión.')")}${card('🏅','Certificados','Diseñar y emitir certificados PDF.',"toast('Editor de certificados pendiente de conexión.')")}</div>`;break;
 }
 content.innerHTML=html;
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function escapeAttr(s){return escapeHtml(s)}
function saveUsername(){const v=document.getElementById('usernameInput')?.value.trim();if(!v){toast('Escribe un nombre de usuario.');return}currentUser=v;localStorage.setItem('yokai-demo-user',v);document.getElementById('topUser').textContent=v;toast('Usuario guardado solo en este dispositivo (demo).');go('profile')}
function toggleTheme(){theme=theme==='dark'?'light':'dark';document.body.classList.toggle('dark',theme==='dark');localStorage.setItem('yokai-theme',theme)}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.page)));
document.getElementById('themeBtn').addEventListener('click',toggleTheme);
document.getElementById('noticeBtn').addEventListener('click',()=>toast('Aquí aparecerán tus avisos académicos.'));
document.getElementById('menuBtn').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
render('home');
if('serviceWorker' in navigator && location.protocol.startsWith('http')) window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
