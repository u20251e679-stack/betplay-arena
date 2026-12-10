// =========================================================================
// BETPLAY ARENA - DATOS INICIALES Y ESTADO DE LA APLICACIÓN
// =========================================================================
let balance = 1250.00;

const sportsEvents = [
    { id: 1, sport: 'Fútbol', league: 'Champions League', status: 'LIVE', time: "68'", home: 'Real Madrid', away: 'Manchester City', score: '2 - 2', odds: { home: 2.35, draw: 3.10, away: 2.90 } },
    { id: 2, sport: 'Baloncesto', league: 'NBA', status: 'LIVE', time: 'Q3 04:12', home: 'LA Lakers', away: 'Boston Celtics', score: '84 - 88', odds: { home: 2.15, draw: null, away: 1.72 } },
    { id: 3, sport: 'Fútbol', league: 'LaLiga', status: 'UPCOMING', time: 'Hoy 21:00', home: 'FC Barcelona', away: 'Atlético Madrid', score: 'vs', odds: { home: 1.85, draw: 3.60, away: 4.10 } },
    { id: 4, sport: 'Tenis', league: 'ATP Masters', status: 'LIVE', time: 'Set 2', home: 'Carlos Alcaraz', away: 'Jannik Sinner', score: '6-4, 3-4', odds: { home: 1.90, draw: null, away: 1.90 } },
    { id: 5, sport: 'Béisbol', league: 'MLB', status: 'UPCOMING', time: 'Hoy 19:30', home: 'NY Yankees', away: 'LA Dodgers', score: 'vs', odds: { home: 1.95, draw: null, away: 1.88 } },
    { id: 6, sport: 'Baloncesto', league: 'NBA', status: 'UPCOMING', time: 'Hoy 22:00', home: 'Golden State Warriors', away: 'Denver Nuggets', score: 'vs', odds: { home: 2.05, draw: null, away: 1.80 } }
];

let personalProfiles = [
    { event: 'Real Madrid vs Manchester City', team: 'Real Madrid', player: 'Vinícius Jr.', date: '2026-12-10', market: 'Más de 1.5 tiros a puerta', notes: 'Alta efectividad en contragolpes de Champions' },
    { event: 'LA Lakers vs Boston Celtics', team: 'LA Lakers', player: 'LeBron James', date: '2026-12-10', market: 'Doble-Doble (Puntos/Asistencias)', notes: 'Verificar minutos en el último cuarto' }
];

let scheduledAlerts = [
    { id: 101, event: 'Real Madrid vs Manchester City', date: '2026-12-10', margin: '15 min antes', live: true, status: 'EN VIVO: Minuto 68 (2-2) - Cuota local subió a 2.35' },
    { id: 102, event: 'FC Barcelona vs Atlético Madrid', date: '2026-12-10', margin: '1 hora antes', live: true, status: 'Programado: Aviso automático a las 20:00 hrs' }
];

const teamsDatabase = {
    realmadrid: {
        name: 'Real Madrid CF',
        sport: 'Fútbol • LaLiga / UCL',
        streak: ['V', 'V', 'E', 'V', 'V'],
        avgGoals: '2.4 goles/partido',
        conceded: '0.8 goles/partido',
        prediction: '74% Probabilidad de Victoria o Empate + Más de 1.5 Goles',
        recommendedPick: 'Gana Real Madrid o Empate & Ambos Anotan (Cuota 2.10)',
        history: [
            { date: '06 Dic', rival: 'Girona FC', result: '3 - 0 (Victoria)', possession: '58%' },
            { date: '02 Dic', rival: 'Athletic Club', result: '2 - 1 (Victoria)', possession: '61%' },
            { date: '28 Nov', rival: 'Liverpool FC', result: '1 - 1 (Empate)', possession: '49%' }
        ]
    },
    lakers: {
        name: 'Los Angeles Lakers',
        sport: 'Baloncesto • NBA',
        streak: ['V', 'D', 'V', 'V', 'D'],
        avgGoals: '116.8 pts/partido',
        conceded: '113.2 pts/partido',
        prediction: '68% Probabilidad de superar la línea de 224.5 puntos totales',
        recommendedPick: 'Over 224.5 Puntos Totales (Cuota 1.91)',
        history: [
            { date: '08 Dic', rival: 'Portland Trail Blazers', result: '122 - 110 (Victoria)', possession: '51% TC' },
            { date: '05 Dic', rival: 'Miami Heat', result: '108 - 114 (Derrota)', possession: '46% TC' },
            { date: '03 Dic', rival: 'Utah Jazz', result: '119 - 112 (Victoria)', possession: '53% TC' }
        ]
    },
    alcaraz: {
        name: 'Carlos Alcaraz',
        sport: 'Tenis • ATP Tour',
        streak: ['V', 'V', 'V', 'D', 'V'],
        avgGoals: '82% Puntos ganados 1er saque',
        conceded: '3.2 quiebres/partido',
        prediction: '79% Probabilidad de ganar al menos 1 set con Hándicap -2.5 juegos',
        recommendedPick: 'Hándicap Juegos -2.5 Alcaraz (Cuota 1.85)',
        history: [
            { date: '07 Dic', rival: 'Daniil Medvedev', result: '6-3, 6-4 (Victoria)', possession: '11 Aces' },
            { date: '04 Dic', rival: 'Alexander Zverev', result: '7-6, 6-3 (Victoria)', possession: '9 Aces' },
            { date: '01 Dic', rival: 'Taylor Fritz', result: '6-2, 6-4 (Victoria)', possession: '14 Aces' }
        ]
    }
};

let activeBetSlip = [
    { id: 1, event: 'Real Madrid vs Manchester City', market: 'Más de 3.5 Goles Totales', odds: 1.85 },
    { id: 3, event: 'FC Barcelona vs Atlético Madrid', market: 'Gana FC Barcelona', odds: 1.85 }
];

let trackingTickets = [
    { id: 'BPA-8841', summary: 'Combinada Champions + NBA (2 selecciones)', stake: 40.00, potentialWin: 136.80, status: 'EN CURSO', paymentStatus: 'Pendiente de cierre (1/2 acertada)', cashout: 64.50 },
    { id: 'BPA-8819', summary: 'Simple: Real Madrid Gana y Más de 2.5 Goles', stake: 50.00, potentialWin: 115.00, status: 'GANADA', paymentStatus: 'Pagado y acreditado en saldo ($115.00)', cashout: null }
];

const dictionaryTerms = [
    { term: 'Cuota (Momio)', category: 'Básico', desc: 'Número decimal que indica cuánto paga BetPlay Arena por cada unidad apostada y refleja la probabilidad implícita del resultado.', example: 'Cuota 2.00 con $10 devuelve $20 ($10 de ganancia neta).' },
    { term: 'Hándicap Asiático', category: 'Mercados', desc: 'Ventaja o desventaja virtual de goles/puntos aplicada a un equipo antes de iniciar para equilibrar las cuotas.', example: 'Real Madrid -1.5 debe ganar por 2 o más goles.' },
    { term: 'Over / Under (Más / Menos)', category: 'Mercados', desc: 'Apuesta sobre si el total de goles, puntos o sets de un partido será superior o inferior a una cifra establecida.', example: 'Over 2.5 goles significa que debe haber 3 o más goles en total.' },
    { term: 'Parlay / Combinada', category: 'Estrategia', desc: 'Unión de dos o más selecciones en un solo ticket. Las cuotas se multiplican entre sí, pero debes acertar todas.', example: 'Cuota 1.80 x Cuota 2.00 = Cuota total 3.60.' },
    { term: 'Cash Out (Cobro Anticipado)', category: 'Gestión', desc: 'Opción que permite cerrar una apuesta antes de que termine el evento para asegurar ganancias o reducir pérdidas.', example: 'Si tu equipo va ganando al min 75, puedes retirar el 80% del premio.' },
    { term: 'Both Teams to Score (BTTS)', category: 'Fútbol', desc: 'Mercado donde se pronostica que ambos equipos anotarán al menos un gol durante el tiempo reglamentario.', example: 'Un resultado 1-1 o 2-1 hace ganadora la apuesta.' }
];

// =========================================================================
// NAVEGACIÓN ENTRE MÓDULOS (VISTA MODULAR ENFOCADA)
// =========================================================================
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => {
            b.classList.remove('active', 'bg-emerald-500', 'text-slate-950');
            b.classList.add('bg-slate-800', 'text-slate-300');
        });
        btn.classList.add('active', 'bg-emerald-500', 'text-slate-950');
        btn.classList.remove('bg-slate-800', 'text-slate-300');

        const targetId = btn.getAttribute('data-target');
        const desc = btn.getAttribute('data-desc');
        document.getElementById('active-module-desc').textContent = `Mostrando únicamente: ${desc}`;

        document.querySelectorAll('.module-panel').forEach(panel => {
            panel.classList.add('hidden');
        });
        document.getElementById(targetId).classList.remove('hidden');
    });
});

// =========================================================================
// MÓDULO 1: FILTRADO INSTANTÁNEO DE EVENTOS
// =========================================================================
function filterEvents() {
    const sport = document.getElementById('filter-sport').value;
    const status = document.getElementById('filter-status').value;
    const league = document.getElementById('filter-league').value;
    const search = document.getElementById('filter-search').value.toLowerCase();

    const filtered = sportsEvents.filter(ev => {
        const matchSport = sport === 'ALL' || ev.sport === sport;
        const matchStatus = status === 'ALL' || ev.status === status;
        const matchLeague = league === 'ALL' || ev.league === league;
        const matchSearch = ev.home.toLowerCase().includes(search) || ev.away.toLowerCase().includes(search) || ev.league.toLowerCase().includes(search);
        return matchSport && matchStatus && matchLeague && matchSearch;
    });

    const grid = document.getElementById('events-grid');
    if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full p-8 text-center bg-slate-900 border border-slate-800 rounded-2xl text-slate-400 text-sm">No se encontraron eventos con los filtros seleccionados.</div>`;
        return;
    }

    grid.innerHTML = filtered.map(ev => `
        <div class="bg-slate-900 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-4 transition flex flex-col justify-between gap-3">
            <div class="flex items-center justify-between text-xs">
                <span class="font-semibold text-slate-400">${ev.sport} • ${ev.league}</span>
                ${ev.status === 'LIVE' 
                    ? `<span class="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400 font-bold flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping"></span> EN VIVO ${ev.time}</span>`
                    : `<span class="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-medium">${ev.time}</span>`
                }
            </div>
            <div class="flex items-center justify-between my-1">
                <div>
                    <div class="font-bold text-white text-base">${ev.home}</div>
                    <div class="font-bold text-white text-base">${ev.away}</div>
                </div>
                <div class="text-right font-mono font-extrabold text-lg text-emerald-400 bg-slate-950 px-3 py-1 rounded-xl border border-slate-800">
                    ${ev.score}
                </div>
            </div>
            <div class="grid ${ev.odds.draw ? 'grid-cols-3' : 'grid-cols-2'} gap-2 pt-2 border-t border-slate-800/80">
                <button onclick="quickAddSelection('${ev.home} vs ${ev.away}', 'Gana ${ev.home}', ${ev.odds.home})" class="bg-slate-950 hover:bg-emerald-500/20 border border-slate-800 hover:border-emerald-500/50 rounded-xl py-1.5 px-2 text-center transition">
                    <span class="block text-[10px] text-slate-400">Local</span>
                    <span class="font-bold text-xs text-emerald-400">${ev.odds.home.toFixed(2)}</span>
                </button>
                ${ev.odds.draw ? `
                <button onclick="quickAddSelection('${ev.home} vs ${ev.away}', 'Empate', ${ev.odds.draw})" class="bg-slate-950 hover:bg-emerald-500/20 border border-slate-800 hover:border-emerald-500/50 rounded-xl py-1.5 px-2 text-center transition">
                    <span class="block text-[10px] text-slate-400">Empate</span>
                    <span class="font-bold text-xs text-emerald-400">${ev.odds.draw.toFixed(2)}</span>
                </button>` : ''}
                <button onclick="quickAddSelection('${ev.home} vs ${ev.away}', 'Gana ${ev.away}', ${ev.odds.away})" class="bg-slate-950 hover:bg-emerald-500/20 border border-slate-800 hover:border-emerald-500/50 rounded-xl py-1.5 px-2 text-center transition">
                    <span class="block text-[10px] text-slate-400">Visita</span>
                    <span class="font-bold text-xs text-emerald-400">${ev.odds.away.toFixed(2)}</span>
                </button>
            </div>
        </div>
    `).join('');
}

function resetFilters() {
    document.getElementById('filter-sport').value = 'ALL';
    document.getElementById('filter-status').value = 'ALL';
    document.getElementById('filter-league').value = 'ALL';
    document.getElementById('filter-search').value = '';
    filterEvents();
}

function quickAddSelection(event, market, odds) {
    activeBetSlip.push({ id: Date.now(), event, market, odds });
    updateSlipBadge();
    renderBetTable();
    showToast(`Agregado a Tabla de Opciones: ${market} (@${odds.toFixed(2)})`);
}

// =========================================================================
// MÓDULO 2: SELECTOR DE INTERÉS PERSONAL
// =========================================================================
function renderPersonalProfiles() {
    const container = document.getElementById('personal-profiles-list');
    container.innerHTML = personalProfiles.map((p, idx) => `
        <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="space-y-1">
                <div class="flex items-center gap-2">
                    <span class="font-bold text-sm text-white">${p.event}</span>
                    <span class="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">${p.date}</span>
                </div>
                <p class="text-xs text-slate-300">Equipo: <strong class="text-white">${p.team}</strong> • Jugador: <strong class="text-emerald-400">${p.player}</strong></p>
                <p class="text-xs text-slate-400">Mercado objetivo: <span class="text-amber-400 font-medium">${p.market}</span></p>
                ${p.notes ? `<p class="text-[11px] text-slate-500 italic">"${p.notes}"</p>` : ''}
            </div>
            <button onclick="quickAddSelection('${p.event}', '${p.player} - ${p.market}', 2.15)" class="px-3 py-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 text-xs font-bold border border-emerald-500/30 transition whitespace-nowrap">
                Cotizar Jugada (@2.15)
            </button>
        </div>
    `).join('');
}

function savePersonalInterest(e) {
    e.preventDefault();
    const newProfile = {
        event: document.getElementById('pi-event').value,
        team: document.getElementById('pi-team').value,
        player: document.getElementById('pi-player').value,
        date: document.getElementById('pi-date').value,
        market: document.getElementById('pi-market').value,
        notes: document.getElementById('pi-notes').value
    };
    personalProfiles.unshift(newProfile);
    renderPersonalProfiles();
    e.target.reset();
    showToast('Perfil de interés guardado y optimizado.');
}

// =========================================================================
// MÓDULO 3: PANEL DE JUGADA DEL DÍA (REPORTE AUTOMÁTICO)
// =========================================================================
function generateDailyReport(e) {
    if (e) e.preventDefault();
    const match = document.getElementById('jd-match').value || 'Real Madrid vs Manchester City';
    const sport = document.getElementById('jd-sport').value || 'Fútbol';

    const plays = [
        { type: 'Jugada Segura (Baja Volatilidad)', pick: `${match}: Doble Oportunidad Local o Empate`, odds: 1.42, conf: '86%' },
        { type: 'Jugada de Valor (Recomendada del Día)', pick: `${match}: Más de 2.5 Goles/Puntos Totales`, odds: 1.88, conf: '74%' },
        { type: 'Jugada Combinada del Evento (Bet Builder)', pick: `${match}: Ambos Marcan + Más de 8.5 Córners`, odds: 2.45, conf: '63%' },
        { type: 'Jugada de Alta Cuota', pick: `${match}: Resultado Exacto / Margen +2`, odds: 4.20, conf: '41%' }
    ];

    document.getElementById('daily-report-output').innerHTML = `
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-800">
            <div>
                <span class="text-[11px] uppercase font-bold text-emerald-400">Reporte Automático BetPlay Arena • ${sport}</span>
                <h3 class="text-base font-bold text-white">Todas las Jugadas Disponibles para: ${match}</h3>
            </div>
            <span class="text-xs text-slate-400">Actualizado al instante</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${plays.map(pl => `
                <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between gap-3">
                    <div>
                        <div class="flex items-center justify-between text-[11px] mb-1">
                            <span class="text-amber-400 font-semibold">${pl.type}</span>
                            <span class="text-slate-400">Probabilidad: <strong class="text-white">${pl.conf}</strong></span>
                        </div>
                        <p class="text-sm font-bold text-white">${pl.pick}</p>
                    </div>
                    <div class="flex items-center justify-between pt-2 border-t border-slate-800/80">
                        <span class="text-xs text-slate-400">Cuota Oficial: <strong class="text-emerald-400 text-sm">${pl.odds.toFixed(2)}</strong></span>
                        <button onclick="quickAddSelection('${match}', '${pl.pick}', ${pl.odds})" class="px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition">
                            + Añadir a Tabla
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// =========================================================================
// MÓDULO 4: AVISOS DEPORTIVOS Y NOTIFICACIONES EN VIVO
// =========================================================================
function renderAlerts() {
    document.getElementById('alert-badge').textContent = scheduledAlerts.length;
    document.getElementById('alerts-list').innerHTML = scheduledAlerts.map(al => `
        <div class="p-4 rounded-xl bg-slate-950 border ${al.status.includes('EN VIVO') ? 'border-amber-500/40' : 'border-slate-800'} flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
                <div class="flex items-center gap-2">
                    <span class="font-bold text-sm text-white">${al.event}</span>
                    <span class="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">${al.date} (${al.margin})</span>
                </div>
                <p class="text-xs mt-1 ${al.status.includes('EN VIVO') ? 'text-amber-400 font-medium' : 'text-slate-400'}">${al.status}</p>
            </div>
            ${al.live ? `<span class="text-[10px] px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold self-start sm:self-center">Alertas en Vivo ON</span>` : ''}
        </div>
    `).join('');
}

function addAlertSchedule(e) {
    e.preventDefault();
    const ev = document.getElementById('al-event').value;
    const dt = document.getElementById('al-date').value;
    const mg = document.getElementById('al-margin').value;
    const lv = document.getElementById('al-live').checked;

    scheduledAlerts.unshift({
        id: Date.now(),
        event: ev,
        date: dt,
        margin: mg,
        live: lv,
        status: `Programado: Notificación se enviará ${mg} del evento`
    });
    renderAlerts();
    e.target.reset();
    showToast(`Aviso activado en BetPlay Arena para ${ev} (${mg})`);
}

function triggerLiveAlertDemo() {
    const msg = '⚽ ¡GOL EN VIVO! Real Madrid 3 - 2 Man. City (Min 74) — Tu apuesta "Más de 3.5 Goles" ha sido ACERTADA.';
    showToast(msg);
    scheduledAlerts.unshift({
        id: Date.now(),
        event: 'Real Madrid vs Man. City',
        date: '2026-12-10',
        margin: 'Tiempo Real',
        live: true,
        status: msg
    });
    renderAlerts();
}

function showToast(message) {
    const container = document.getElementById('live-toast-container');
    const toast = document.createElement('div');
    toast.className = 'pointer-events-auto bg-slate-900 border border-emerald-500/50 text-white p-3.5 rounded-xl shadow-2xl text-xs flex items-start justify-between gap-3 animate-bounce';
    toast.innerHTML = `
        <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-emerald-400 shrink-0"></span>
            <span>${message}</span>
        </div>
        <button onclick="this.parentElement.remove()" class="text-slate-400 hover:text-white font-bold">✕</button>
    `;
    container.appendChild(toast);
    setTimeout(() => { if (toast.parentElement) toast.remove(); }, 5000);
}

// =========================================================================
// MÓDULO 5: MIS EQUIPOS (ESTADÍSTICAS Y PREDICCIONES)
// =========================================================================
function renderTeamStats() {
    const key = document.getElementById('team-selector').value;
    const t = teamsDatabase[key];

    document.getElementById('team-stats-container').innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
            <div class="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <span class="text-[11px] text-slate-400 uppercase">Racha Últimos 5 Días</span>
                <div class="flex gap-1.5 mt-2">
                    ${t.streak.map(r => `<span class="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${r === 'V' ? 'bg-emerald-500 text-slate-950' : r === 'E' ? 'bg-amber-500 text-slate-950' : 'bg-rose-500 text-white'}">${r}</span>`).join('')}
                </div>
            </div>
            <div class="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <span class="text-[11px] text-slate-400 uppercase">Promedio Ofensivo / Defensivo</span>
                <p class="text-sm font-bold text-white mt-1">${t.avgGoals}</p>
                <p class="text-xs text-slate-400">Recibido: ${t.conceded}</p>
            </div>
            <div class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                <span class="text-[11px] text-emerald-400 uppercase font-bold">Predicción Próxima Apuesta</span>
                <p class="text-xs text-white font-medium mt-1">${t.prediction}</p>
                <button onclick="quickAddSelection('${t.name} (Próximo Partido)', '${t.recommendedPick}', 2.10)" class="mt-2 text-[11px] font-bold text-emerald-400 hover:underline">
                    + Usar: ${t.recommendedPick}
                </button>
            </div>
        </div>
        <h4 class="text-xs font-bold text-slate-400 uppercase mb-2">Historial Reciente de Partidos</h4>
        <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
                <thead class="border-b border-slate-800 text-slate-400">
                    <tr><th class="py-2 px-3">Fecha</th><th class="py-2 px-3">Rival</th><th class="py-2 px-3">Resultado</th><th class="py-2 px-3">Métrica Clave</th></tr>
                </thead>
                <tbody class="divide-y divide-slate-800/60">
                    ${t.history.map(h => `<tr><td class="py-2 px-3 text-slate-400">${h.date}</td><td class="py-2 px-3 font-semibold text-white">${h.rival}</td><td class="py-2 px-3 text-emerald-400 font-bold">${h.result}</td><td class="py-2 px-3 text-slate-300">${h.possession}</td></tr>`).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// =========================================================================
// MÓDULO 6: TABLA DE OPCIONES DE JUEGO Y CÁLCULO DE PRECIO TOTAL
// =========================================================================
function updateSlipBadge() {
    document.getElementById('slip-count').textContent = activeBetSlip.length;
}

function renderBetTable() {
    const tbody = document.getElementById('bet-table-body');
    if (activeBetSlip.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="py-6 text-center text-slate-400 text-xs">No hay selecciones en la tabla. Agrega jugadas desde cualquier módulo.</td></tr>`;
        calculateBetSummary();
        return;
    }

    tbody.innerHTML = activeBetSlip.map((item, index) => {
        const impliedProb = ((1 / item.odds) * 100).toFixed(1);
        return `
            <tr>
                <td class="py-3 px-3 font-medium text-white text-xs">${item.event}</td>
                <td class="py-3 px-3 text-emerald-400 text-xs font-semibold">${item.market}</td>
                <td class="py-3 px-3 text-right font-mono font-bold text-white">${item.odds.toFixed(2)}</td>
                <td class="py-3 px-3 text-right text-slate-400 text-xs">${impliedProb}%</td>
                <td class="py-3 px-3 text-center">
                    <button onclick="removeSelection(${index})" class="text-rose-400 hover:text-rose-300 text-xs font-bold">Quitar</button>
                </td>
            </tr>
        `;
    }).join('');

    calculateBetSummary();
}

function removeSelection(idx) {
    activeBetSlip.splice(idx, 1);
    updateSlipBadge();
    renderBetTable();
}

function addSampleSelection() {
    activeBetSlip.push({ id: Date.now(), event: 'LA Lakers vs Boston Celtics', market: 'Over 220.5 Puntos', odds: 1.91 });
    updateSlipBadge();
    renderBetTable();
}

function calculateBetSummary() {
    const stake = parseFloat(document.getElementById('bet-stake').value) || 0;
    const insured = document.getElementById('bet-insurance').checked;
    const breakdownEl = document.getElementById('calculation-breakdown');
    const suggestionsEl = document.getElementById('bet-suggestions');

    if (activeBetSlip.length === 0) {
        breakdownEl.innerHTML = `<p class="text-slate-500">Agrega al menos 1 selección para ver el origen del cálculo.</p>`;
        suggestionsEl.innerHTML = `<p class="text-slate-400">Añade jugadas para recibir sugerencias de cobertura o bonos.</p>`;
        return;
    }

    let rawOdds = activeBetSlip.reduce((acc, item) => acc * item.odds, 1);
    let comboBonus = activeBetSlip.length >= 3 ? 1.05 : 1.00; // +5% bono por 3+ selecciones
    let insuranceFactor = insured ? 0.90 : 1.00;
    let finalOdds = rawOdds * comboBonus * insuranceFactor;
    let totalReturn = stake * finalOdds;
    let netProfit = totalReturn - stake;

    breakdownEl.innerHTML = `
        <div class="flex justify-between text-slate-400">
            <span>1. Multiplicación de cuotas (${activeBetSlip.length} sel.):</span>
            <span class="font-mono text-white">${rawOdds.toFixed(2)}x</span>
        </div>
        <div class="flex justify-between text-slate-400">
            <span>2. Bono Multi-Jugada (3+ sel.):</span>
            <span class="font-mono ${comboBonus > 1 ? 'text-emerald-400' : 'text-slate-500'}">${comboBonus > 1 ? '+5% Activo' : 'No aplica'}</span>
        </div>
        <div class="flex justify-between text-slate-400">
            <span>3. Ajuste Seguro Protect+:</span>
            <span class="font-mono ${insured ? 'text-amber-400' : 'text-slate-500'}">${insured ? '-10% (Cubierto)' : 'Sin seguro'}</span>
        </div>
        <div class="flex justify-between text-sm font-bold text-white pt-2 border-t border-slate-800">
            <span>Cuota Final Aplicada:</span>
            <span class="font-mono text-emerald-400">${finalOdds.toFixed(2)}</span>
        </div>
        <div class="flex justify-between text-xs text-slate-300">
            <span>Ganancia Neta Estimada:</span>
            <span class="font-bold text-emerald-400">+$${netProfit.toFixed(2)}</span>
        </div>
        <div class="flex justify-between text-base font-extrabold text-white bg-slate-950 p-2.5 rounded-xl border border-slate-800 mt-2">
            <span>Retorno Total:</span>
            <span class="text-emerald-400">$${totalReturn.toFixed(2)}</span>
        </div>
    `;

    suggestionsEl.innerHTML = `
        <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
            <strong class="text-white block mb-1">🛡️ Asegurar Apuesta:</strong>
            <span class="text-slate-400">${insured ? 'Seguro Protect+ activado. Si fallas 1 selección recuperas tus $' + stake.toFixed(2) + '.' : 'Activa "Seguro de Apuesta" a la derecha para proteger tu capital ante 1 fallo.'}</span>
        </div>
        <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
            <strong class="text-white block mb-1">🚀 Potenciar Ganancia:</strong>
            <span class="text-slate-400">${activeBetSlip.length < 3 ? 'Agrega ' + (3 - activeBetSlip.length) + ' jugada(s) más para desbloquear el Bono Combinada del +5%.' : '¡Ya tienes activo el Bono Combinada del +5% en tu retorno total!'}</span>
        </div>
    `;
}

function placeCalculatedBet() {
    const stake = parseFloat(document.getElementById('bet-stake').value) || 0;
    if (activeBetSlip.length === 0 || stake <= 0 || stake > balance) {
        showToast('Verifica tu saldo o agrega selecciones válidas.');
        return;
    }
    balance -= stake;
    document.getElementById('user-balance').textContent = `$${balance.toFixed(2)}`;

    let finalOdds = activeBetSlip.reduce((acc, item) => acc * item.odds, 1);
    const newTicket = {
        id: 'BPA-' + Math.floor(1000 + Math.random() * 9000),
        summary: `Combinada Personalizada (${activeBetSlip.length} selecciones)`,
        stake: stake,
        potentialWin: stake * finalOdds,
        status: 'EN CURSO',
        paymentStatus: 'Activo en juego • Liquidación automática al finalizar',
        cashout: stake * 0.92
    };
    trackingTickets.unshift(newTicket);
    activeBetSlip = [];
    updateSlipBadge();
    renderBetTable();
    renderTrackingTickets();
    showToast(`¡Apuesta ${newTicket.id} registrada en BetPlay Arena! Revisa "Seguimiento y Cobros".`);
}

// =========================================================================
// MÓDULO 7: SEGUIMIENTO DE APUESTA, PAGOS Y COBROS
// =========================================================================
function renderTrackingTickets() {
    document.getElementById('tracking-tickets-list').innerHTML = trackingTickets.map((t, idx) => `
        <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <div class="flex items-center justify-between">
                <span class="font-mono text-xs font-bold text-emerald-400">${t.id}</span>
                <span class="text-[10px] px-2 py-0.5 rounded-full font-bold ${t.status === 'GANADA' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}">${t.status}</span>
            </div>
            <p class="text-sm font-bold text-white">${t.summary}</p>
            <div class="flex flex-wrap gap-4 text-xs text-slate-400">
                <span>Apostado: <strong class="text-white">$${t.stake.toFixed(2)}</strong></span>
                <span>Retorno Potencial: <strong class="text-emerald-400">$${t.potentialWin.toFixed(2)}</strong></span>
            </div>
            <div class="pt-2 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span class="text-[11px] text-slate-300">Estado de Pago: <strong>${t.paymentStatus}</strong></span>
                ${t.cashout ? `
                    <button onclick="executeCashout(${idx})" class="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition">
                        Cobrar Ahora (Cash Out $${t.cashout.toFixed(2)})
                    </button>
                ` : ''}
            </div>
        </div>
    `).join('');
}

function executeCashout(idx) {
    const ticket = trackingTickets[idx];
    if (!ticket || !ticket.cashout) return;
    balance += ticket.cashout;
    document.getElementById('user-balance').textContent = `$${balance.toFixed(2)}`;
    ticket.status = 'COBRADA (CASH OUT)';
    ticket.paymentStatus = `Cobro anticipado acreditado ($${ticket.cashout.toFixed(2)})`;
    ticket.cashout = null;
    renderTrackingTickets();
    showToast(`Cash Out ejecutado en BetPlay Arena. Saldo actualizado.`);
}

function answerPaymentFAQ(topic) {
    const answers = {
        tiempo: '⏱️ <strong>Acreditación Inmediata:</strong> Una vez que el árbitro o juez oficial confirma el resultado del evento, BetPlay Arena liquida y deposita tus ganancias en tu saldo en menos de 60 segundos.',
        cashout: '💸 <strong>Cálculo de Cash Out:</strong> Se determina en tiempo real según la probabilidad actual de que tu apuesta gane y el tiempo restante del partido. Te permite asegurar ganancias sin esperar al pitazo final.',
        suspendido: '🌧️ <strong>Eventos Suspendidos o Aplazados:</strong> Si un evento no se reanuda dentro de las siguientes 24 horas oficiales, esa selección se anula (cuota 1.00): en apuestas simples se te devuelve el 100% del dinero, y en combinadas el ticket sigue activo con las demás selecciones.',
        impuestos: '🧾 <strong>Cero Comisiones Ocultas:</strong> El monto mostrado como "Retorno Total" en la Tabla de Opciones es el valor neto exacto que recibirás en tu saldo al ganar.'
    };
    document.getElementById('faq-answer-box').innerHTML = answers[topic];
}

// =========================================================================
// MÓDULO 8: DICCIONARIO DE CONCEPTOS DEPORTIVOS
// =========================================================================
function renderDictionary() {
    const q = document.getElementById('dict-search').value.toLowerCase();
    const filtered = dictionaryTerms.filter(d => d.term.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q));

    document.getElementById('dictionary-grid').innerHTML = filtered.map(d => `
        <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between gap-2">
            <div>
                <span class="text-[10px] uppercase font-bold text-emerald-400">${d.category}</span>
                <h3 class="text-base font-bold text-white mt-0.5">${d.term}</h3>
                <p class="text-xs text-slate-300 mt-1.5 leading-relaxed">${d.desc}</p>
            </div>
            <div class="p-2.5 rounded-lg bg-slate-900 border border-slate-800/80 text-[11px] text-slate-400 mt-2">
                <strong class="text-slate-200">Ejemplo:</strong> ${d.example}
            </div>
        </div>
    `).join('');
}

// Inicialización general al cargar
window.addEventListener('DOMContentLoaded', () => {
    filterEvents();
    renderPersonalProfiles();
    generateDailyReport();
    renderAlerts();
    renderTeamStats();
    renderBetTable();
    renderTrackingTickets();
    renderDictionary();
});
