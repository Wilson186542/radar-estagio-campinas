/**
 * Radar do Estágio (Barão Geraldo ↔ Cristália / Cambuí) — v9
 * 100% Autônomo (Decodificador Protobuf Cittamobi direto no navegador + PWA Mobile)
 * Ida:   330 (Pastelaria Tropical) → 386 (Sen. Saraiva → Cristália)
 * Volta: 380 / 260 (Cristália → Savegnago) → 330 (Av. Brasil, 122 → Oxxo Unicamp)
 */

const CAMPINAS_CENTER = [-22.865, -47.062];
const INITIAL_ZOOM = 13;
const CARTO_API_KEY = "cb1_536t_1_d8b1d99997aec27b47268129";
const CITTAMOBI_TOKEN = "$2a$10$aGN1MBopPjiM/97AzcG28ugrkNejBLKz8sJ/.vJ3RNDRENgyUX1t6";
const FETCH_TIMEOUT_MS = 8500;
const POLLING_INTERVAL_MS = 12000;
const STALE_THRESHOLD_MS = 120000;

const COMMUTE_PRESETS = {
  MORNING: {
    id: "MORNING",
    step1: {
      routeId: "330",
      direction: "VOLTA",
      lineLabel: "330",
      color: "#0284c7",
      boardStopId: "af0f7747-4677-11ed-98db-5adc55d213d0",
      boardTitle: "Pastelaria Tropical • Av. Dr. Romeu Tórtima, 1575",
      boardPinLabel: "1. 330 • Pastelaria",
      habitualHtml:
        "Real: <strong>06:46 / 06:56</strong> &bull; Tabela: <strong>06:46, 06:58, 07:10</strong>",
      alightStopId: "af037fee-4677-11ed-98db-5adc55d213d0",
      alightTitle: "Av. Senador Saraiva, 767 / 676 (Centro)",
      alightPinLabel: "2. Descer • Saraiva",
      rideTimeSec: 1680,
      gtfsBaseRideSec: 1336,
      speedScale: 1680 / 1336,
      targetWindow: ["06:46", "06:58", "07:10", "07:22"],
    },
    transfer: {
      title: "Baldeação na Saraiva (~180m • 2 min a pé)",
      walkSeconds: 120,
    },
    step2: {
      routeId: "386",
      direction: "VOLTA",
      lineLabel: "386 / 381",
      color: "#059669",
      boardStopId: "af033e95-4677-11ed-98db-5adc55d213d0",
      boardTitle: "Ilha Senador Saraiva, 510/528 (Centro)",
      boardPinLabel: "3. 386/381 • Saraiva",
      habitualHtml:
        "386 (<strong>07:20–07:45</strong>) &bull; 381 mesma ilha (<strong>07:03, 07:34</strong>)",
      alightStopId: "af05d0b2-4677-11ed-98db-5adc55d213d0",
      alightTitle: "Cristália • Av. José de Sousa Campos / R. Novo Horizonte",
      alightPinLabel: "4. Cristália",
      rideTimeSec: 720,
      gtfsBaseRideSec: 690,
      speedScale: 1.0,
      targetWindow: ["07:24", "07:32", "07:34", "07:40"],
      altLines: [
        {
          routeId: "381",
          direction: "VOLTA",
          color: "#0d9488",
          boardStopId: "af033e95-4677-11ed-98db-5adc55d213d0",
          alightStopId: "af3c54de-4677-11ed-98db-5adc55d213d0", // R. Novo Horizonte, 20 (259m do Cristália)
          rideTimeSec: 790,
          gtfsBaseRideSec: 787,
        },
      ],
    },
  },
  AFTERNOON: {
    id: "AFTERNOON",
    step1: {
      routeId: "380",
      direction: "IDA",
      circularAlightDir: "VOLTA",
      lineLabel: "380 / 260",
      color: "#ea580c",
      boardStopId: "af074621-4677-11ed-98db-5adc55d213d0", // Praça Bartolomeu Bueno (41m do Cristália)
      boardTitle: "Cristália • Av. Norte-Sul / Pça. Bartolomeu Bueno",
      boardPinLabel: "1. 380/260 • Cristália",
      habitualHtml:
        "380 (cada 23m: <strong>~15:00, 15:23</strong>) &bull; 260 (<strong>~15:24, 15:43</strong>)",
      alightStopId: "af06019c-4677-11ed-98db-5adc55d213d0", // Savegnago (Av. Orosimbo Maia, 1295-1373)
      alightTitle: "Savegnago • Av. Orosimbo Maia, 1295 (ou próx. 1057)",
      alightPinLabel: "2. Savegnago",
      rideTimeSec: 260,
      gtfsBaseRideSec: 200,
      speedScale: 1.0,
      targetWindow: ["15:00", "15:23", "15:24", "15:46"],
      altLines: [
        {
          routeId: "260",
          direction: "IDA",
          color: "#7c3aed",
          boardStopId: "af074621-4677-11ed-98db-5adc55d213d0",
          alightStopId: "af06019c-4677-11ed-98db-5adc55d213d0",
          rideTimeSec: 210,
          gtfsBaseRideSec: 200,
        },
      ],
    },
    transfer: {
      title: "Savegnago → Av. Brasil, 122 (~415m • 4 min | ou 290m da Orosimbo 1057)",
      walkSeconds: 270,
    },
    step2: {
      routeId: "330",
      direction: "IDA",
      lineLabel: "330",
      color: "#0284c7",
      boardStopId: "af05a47c-4677-11ed-98db-5adc55d213d0", // Av. Brasil, 122
      boardTitle: "Av. Brasil, 122 (próx. Savegnago)",
      boardPinLabel: "3. 330 • Av. Brasil",
      habitualHtml:
        "Tabela na Av. Brasil: <strong>15:17, 15:34, 15:51, 16:08</strong>",
      alightStopId: "af0f6d7d-4677-11ed-98db-5adc55d213d0", // Oxxo Unicamp
      alightTitle: "Oxxo Unicamp • Av. Dr. Romeu Tórtima, 1550",
      alightPinLabel: "4. Oxxo Unicamp",
      rideTimeSec: 1000,
      gtfsBaseRideSec: 980,
      speedScale: 1.0,
      targetWindow: ["15:17", "15:34", "15:51", "16:08"],
    },
  },
};

// ============================================================================
// DECODIFICADOR PROTOBUF BINÁRIO DIRETO NO NAVEGADOR (ZERO BACKEND)
// ============================================================================
const utf8Decoder = new TextDecoder("utf-8");

function readVarint(buf, pos) {
  let result = 0n;
  let shift = 0n;
  while (pos < buf.length) {
    const b = buf[pos++];
    result |= BigInt(b & 0x7f) << shift;
    if ((b & 0x80) === 0) break;
    shift += 7n;
  }
  if (result >= 1n << 63n) {
    result -= 1n << 64n;
  }
  return { val: Number(result), pos };
}

function decodeVehiclePrediction(buf) {
  let pos = 0;
  const end = buf.length;
  const v = { isRealTime: false };
  while (pos < end) {
    const tagRes = readVarint(buf, pos);
    pos = tagRes.pos;
    const fnum = tagRes.val >> 3;
    const wtype = tagRes.val & 0x07;

    if (wtype === 0) {
      const vr = readVarint(buf, pos);
      pos = vr.pos;
      if (fnum === 3) v.secondsUntilArrival = vr.val;
      else if (fnum === 4) v.minutesUntilArrival = vr.val;
      else if (fnum === 10) v.isRealTime = Boolean(vr.val);
      else if (fnum === 11) v.sequence = vr.val;
    } else if (wtype === 1) {
      const dv = new DataView(buf.buffer, buf.byteOffset + pos, 8);
      const val = dv.getFloat64(0, true);
      pos += 8;
      if (fnum === 8) v.currentLat = val;
      else if (fnum === 9) v.currentLng = val;
    } else if (wtype === 2) {
      const lr = readVarint(buf, pos);
      const len = lr.val;
      pos = lr.pos;
      const sub = buf.subarray(pos, pos + len);
      pos += len;
      const str = utf8Decoder.decode(sub);
      if (fnum === 1) v.vehicleId = str;
      else if (fnum === 2) v.licensePlate = str;
    } else if (wtype === 5) {
      pos += 4;
    } else {
      break;
    }
  }
  return v;
}

function decodeServicePredictions(arrayBuffer) {
  const buf = new Uint8Array(arrayBuffer);
  let pos = 0;
  const end = buf.length;
  const res = { vehicles: [], totalTravelTimeUntilStopSeconds: 0 };

  while (pos < end) {
    const tagRes = readVarint(buf, pos);
    pos = tagRes.pos;
    const fnum = tagRes.val >> 3;
    const wtype = tagRes.val & 0x07;

    if (wtype === 0) {
      const vr = readVarint(buf, pos);
      pos = vr.pos;
      if (fnum === 15) res.totalTravelTimeUntilStopSeconds = Math.max(0, vr.val);
    } else if (wtype === 1) {
      pos += 8;
    } else if (wtype === 2) {
      const lr = readVarint(buf, pos);
      const len = lr.val;
      pos = lr.pos;
      const sub = buf.subarray(pos, pos + len);
      pos += len;
      if (fnum === 12) {
        res.vehicles.push(decodeVehiclePrediction(sub));
      }
    } else if (wtype === 5) {
      pos += 4;
    } else {
      break;
    }
  }
  return res;
}

async function fetchStopPredictionDirect(serviceId, stopId) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const url = `https://core.cittamobi.com.br/linesroutes/service/predictions?serviceId=${serviceId}&stopId=${stopId}`;
    const resp = await fetch(url, {
      headers: {
        username: CITTAMOBI_TOKEN,
        "Content-Type": "application/json; charset=utf-8",
      },
      signal: controller.signal,
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const buf = await resp.arrayBuffer();
    return decodeServicePredictions(buf);
  } finally {
    clearTimeout(timeoutId);
  }
}

function isValidGpsCoordinate(lat, lng) {
  return (
    typeof lat === "number" &&
    typeof lng === "number" &&
    !isNaN(lat) &&
    !isNaN(lng) &&
    lat >= -23.2 &&
    lat <= -22.5 &&
    lng >= -47.4 &&
    lng <= -46.7
  );
}

// ============================================================================
// ESTADO GLOBAL & CONTROLE DE POLLING
// ============================================================================
const map = L.map("map", {
  zoomControl: true,
  preferCanvas: true,
}).setView(CAMPINAS_CENTER, INITIAL_ZOOM);

L.tileLayer(
  `https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${CARTO_API_KEY}`,
  {
    maxZoom: 20,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
  }
).addTo(map);

const routeLayerGroup = L.layerGroup().addTo(map);
const pinsLayerGroup = L.layerGroup().addTo(map);
const busesLayerGroup = L.layerGroup().addTo(map);
let userGpsMarker = null;

let transitData = null;
let currentMode = "MORNING";
let exploreRouteId = "330";
let exploreDirection = "IDA";
let realtimeDirections = {};
let lastRealtimeSyncMs = 0;
let deferredPwaPrompt = null;
let boardedRide = null; // { routeId, direction, vehicleId, destStopId, boardedAtMs }
let hasFiredArrivalAlert = false;

let userForcedTracking = null;
let pollingTimer = null;
let smoothTimer = null;
let isFetchingRealtime = false;

// Rastreia a última vez que a previsão (eta) de cada veículo realmente mudou no servidor
const vehicleLastChangeMap = new Map();
const busMarkersByKey = new Map();

// Elementos DOM
const liveStatusText = document.getElementById("live-status-text");
const livePulseDot = document.getElementById("live-pulse-dot");
const liveClockEl = document.getElementById("live-clock");

const tabMorning = document.getElementById("tab-morning");
const tabAfternoon = document.getElementById("tab-afternoon");
const tabExplore = document.getElementById("tab-explore");

const commutePanel = document.getElementById("commute-panel");
const explorePanel = document.getElementById("explore-panel");
const activeRideBanner = document.getElementById("active-ride-banner");

function recordVehicleChange(key, etaSec) {
  const now = Date.now();
  const prev = vehicleLastChangeMap.get(key);
  if (!prev || prev.eta !== etaSec) {
    vehicleLastChangeMap.set(key, { eta: etaSec, changedAtMs: now });
    return now;
  }
  return prev.changedAtMs;
}

function isVehicleTelemetryStale(key, isLive) {
  if (!isLive) return false;
  const now = Date.now();
  if (lastRealtimeSyncMs && now - lastRealtimeSyncMs >= STALE_THRESHOLD_MS) {
    return true;
  }
  const rec = vehicleLastChangeMap.get(key);
  return Boolean(rec && now - rec.changedAtMs >= STALE_THRESHOLD_MS);
}

/**
 * Busca otimizada: consulta apenas os checkpoints essenciais (embarque, descida e fim)
 * reduzindo ~50% o número de requisições por ciclo.
 */
async function fetchDirectionRealtimeClientSide(routeId, dirKey, dirData, essentialStopIds) {
  const serviceId = dirData.service_id;
  const stops = dirData.stops;
  const shape = dirData.shape;
  const cumDist = dirData.shape_cum_dist_m || stops.map(() => 0);
  const totalTravelSec = dirData.total_travel_time_sec;
  const totalDistM = cumDist[cumDist.length - 1] || 1;
  const nStops = stops.length;

  const idxSet = new Set([nStops - 1]);
  stops.forEach((st, idx) => {
    if (essentialStopIds.has(st.stop_id)) idxSet.add(idx);
  });
  if (idxSet.size < 2) {
    idxSet.add(Math.floor(nStops / 2));
  }
  const sampleIndices = Array.from(idxSet).sort((a, b) => a - b);

  const checkpointResults = await Promise.all(
    sampleIndices.map(async (sIdx) => {
      try {
        const pred = await fetchStopPredictionDirect(serviceId, stops[sIdx].stop_id);
        return { sIdx, pred };
      } catch {
        return { sIdx, pred: { vehicles: [] } };
      }
    })
  );

  const vehicleRuns = {};
  checkpointResults.forEach(({ sIdx, pred }) => {
    const tCheck = stops[sIdx].travel_time_sec;
    (pred.vehicles || []).forEach((v) => {
      const vid = v.vehicleId;
      if (!vid) return;
      const sec = v.secondsUntilArrival ?? 0;
      if (sec < -45) return;
      const tau = tCheck - sec;
      const isRt = Boolean(v.isRealTime);

      // Prefere checkpoints futuros (sec >= 0) aos já ultrapassados (sec < 0)
      const score = sec >= 0 ? sec : Math.abs(sec) + 600;

      let matchedKey = null;
      for (const [k, existing] of Object.entries(vehicleRuns)) {
        if (existing.vehicle_id === vid && Math.abs(existing.tau - tau) < 900) {
          matchedKey = k;
          break;
        }
      }

      if (!matchedKey) {
        const runKey = `${vid}_${Math.round(tau / 1000)}`;
        vehicleRuns[runKey] = {
          vehicle_id: vid,
          tau,
          is_realtime: isRt,
          checkpoint_score: score,
          current_lat: v.currentLat,
          current_lng: v.currentLng,
        };
      } else {
        const ex = vehicleRuns[matchedKey];
        if (isValidGpsCoordinate(v.currentLat, v.currentLng)) {
          ex.current_lat = v.currentLat;
          ex.current_lng = v.currentLng;
        }
        if ((isRt && !ex.is_realtime) || (isRt === ex.is_realtime && score < ex.checkpoint_score)) {
          ex.tau = tau;
          ex.is_realtime = isRt || ex.is_realtime;
          ex.checkpoint_score = score;
        }
      }
    });
  });

  const activeVehicles = [];
  let terminalAdded = false;
  const sortedRuns = Object.values(vehicleRuns).sort((a, b) => b.tau - a.tau);

  sortedRuns.forEach((run) => {
    const vid = run.vehicle_id;
    const tau = run.tau;
    const isRt = run.is_realtime;
    const hasDirectGps = isValidGpsCoordinate(run.current_lat, run.current_lng);
    const vehKey = `${routeId}_${dirKey}_${vid}`;

    if (tau >= -60 && tau <= totalTravelSec + 60) {
      const clampedTau = Math.max(0, Math.min(totalTravelSec, tau));
      let segK = 0;
      for (let k = 0; k < stops.length - 1; k++) {
        if (clampedTau >= stops[k].travel_time_sec && clampedTau <= stops[k + 1].travel_time_sec) {
          segK = k;
          break;
        }
      }
      const stPrev = stops[segK];
      const stNext = stops[Math.min(stops.length - 1, segK + 1)];
      const dtSeg = Math.max(1, stNext.travel_time_sec - stPrev.travel_time_sec);
      const alpha = Math.max(0, Math.min(1, (clampedTau - stPrev.travel_time_sec) / dtSeg));
      const distBusM = stPrev.dist_m + alpha * (stNext.dist_m - stPrev.dist_m);

      let busLat, busLon, busBearing;
      if (hasDirectGps) {
        busLat = run.current_lat;
        busLon = run.current_lng;
        busBearing = computeBearing(busLat, busLon, stNext.lat, stNext.lon);
      } else {
        const pos = interpolateAlongShape(shape, cumDist, distBusM);
        busLat = pos.lat;
        busLon = pos.lon;
        busBearing = pos.bearing;
      }

      const etaNextSec = Math.max(0, Math.round(stNext.travel_time_sec - tau));
      const changedAtMs = recordVehicleChange(vehKey, Math.round(tau / 5));

      let statusLabel = "Programado na Tabela";
      if (hasDirectGps) statusLabel = "📍 GPS • Posição Real Transmitida";
      else if (isRt) statusLabel = "Estimado na via • Cálculo";

      activeVehicles.push({
        vehicle_id: vid,
        route_id: routeId,
        direction: dirKey,
        headsign: dirData.headsign,
        state: "IN_TRANSIT",
        is_realtime: isRt,
        has_direct_gps: hasDirectGps,
        last_change_ms: changedAtMs,
        status_label: statusLabel,
        lat: busLat,
        lon: busLon,
        bearing: busBearing,
        tau_sec: Math.round(tau),
        progress_pct: Number(((100 * distBusM) / totalDistM).toFixed(1)),
        dist_traveled_km: Number((distBusM / 1000).toFixed(2)),
        current_stop_sequence: stPrev.sequence,
        next_stop_sequence: stNext.sequence,
        next_stop_name: stNext.name,
        eta_next_stop_sec: etaNextSec,
        eta_final_sec: Math.max(0, Math.round(totalTravelSec - tau)),
      });
    } else if (!terminalAdded && tau >= -1500 && tau < -60) {
      terminalAdded = true;
      const depInSec = Math.round(-tau);
      const depInMin = Math.max(1, Math.round(depInSec / 60));
      const stFirst = stops[0];
      activeVehicles.push({
        vehicle_id: vid,
        route_id: routeId,
        direction: dirKey,
        headsign: dirData.headsign,
        state: "AT_TERMINAL",
        is_realtime: isRt,
        has_direct_gps: hasDirectGps,
        status_label: hasDirectGps
          ? `No Terminal (📍 GPS) • Sai em ${depInMin} min`
          : `No Terminal • Sai em ${depInMin} min`,
        lat: hasDirectGps ? run.current_lat : stFirst.lat,
        lon: hasDirectGps ? run.current_lng : stFirst.lon,
        bearing: 0,
        tau_sec: Math.round(tau),
        progress_pct: 0,
        dist_traveled_km: 0,
        current_stop_sequence: 1,
        next_stop_sequence: 1,
        next_stop_name: stFirst.name,
        eta_next_stop_sec: depInSec,
        eta_final_sec: Math.round(totalTravelSec + depInSec),
      });
    }
  });

  const directPredsByIdx = {};
  checkpointResults.forEach(({ sIdx, pred }) => {
    directPredsByIdx[sIdx] = pred.vehicles || [];
  });

  const stopPredictions = {};
  stops.forEach((st, sIdx) => {
    const direct = directPredsByIdx[sIdx];
    const arrivals = [];
    if (direct && direct.length > 0) {
      direct.forEach((v) => {
        const etaS = v.secondsUntilArrival ?? 0;
        if (etaS >= -20 && etaS <= 7200 && v.vehicleId) {
          const hasDirectGps = isValidGpsCoordinate(v.currentLat, v.currentLng);
          const vehKey = `${routeId}_${dirKey}_${v.vehicleId}`;
          recordVehicleChange(vehKey, Math.round(etaS / 5));
          arrivals.push({
            route_id: routeId,
            direction: dirKey,
            vehicle_id: v.vehicleId,
            eta_sec: Math.max(0, etaS),
            eta_min: Math.max(0, Math.round(etaS / 60)),
            is_realtime: Boolean(v.isRealTime),
            has_direct_gps: hasDirectGps,
          });
        }
      });
    } else {
      const tSt = st.travel_time_sec;
      sortedRuns.forEach((run) => {
        const etaS = Math.round(tSt - run.tau);
        if (etaS >= -20 && etaS <= 7200) {
          const hasDirectGps = isValidGpsCoordinate(run.current_lat, run.current_lng);
          arrivals.push({
            route_id: routeId,
            direction: dirKey,
            vehicle_id: run.vehicle_id,
            eta_sec: Math.max(0, etaS),
            eta_min: Math.max(0, Math.round(etaS / 60)),
            is_realtime: run.is_realtime,
            has_direct_gps: hasDirectGps,
          });
        }
      });
    }
    arrivals.sort((a, b) => a.eta_sec - b.eta_sec);
    stopPredictions[st.stop_id] = arrivals.slice(0, 8);
  });

  return {
    route_id: routeId,
    direction: dirKey,
    active_vehicles: activeVehicles,
    stop_predictions: stopPredictions,
  };
}

// ============================================================================
// ECONOMIA DE LIMITES, HORÁRIO DE PICO & BACKGROUND PAUSE
// ============================================================================
function isAutoCommuteWindow(date = new Date()) {
  const day = date.getDay();
  if (day === 0 || day === 6) return false;
  const minutes = date.getHours() * 60 + date.getMinutes();
  const isMorning = minutes >= 385 && minutes <= 495; // 06:25 - 08:15
  const isAfternoon = minutes >= 900 && minutes <= 990; // 15:00 - 16:30
  return isMorning || isAfternoon;
}

function isTrackingActive() {
  if (boardedRide) return true;
  if (userForcedTracking !== null) return userForcedTracking;
  return isAutoCommuteWindow();
}

function updateEcoBarAndStatus() {
  const ecoBar = document.getElementById("eco-bar");
  const ecoIcon = document.getElementById("eco-icon");
  const ecoTitle = document.getElementById("eco-title");
  const ecoSubtitle = document.getElementById("eco-subtitle");
  const btnToggle = document.getElementById("btn-toggle-tracking");

  const active = isTrackingActive();
  const inWindow = isAutoCommuteWindow();

  if (active) {
    ecoBar?.classList.add("is-live-mode");
    if (boardedRide) {
      if (ecoIcon) ecoIcon.textContent = "🚍";
      if (ecoTitle) ecoTitle.textContent = `Embarcado no ${boardedRide.routeId} #${boardedRide.vehicleId}`;
      if (ecoSubtitle) ecoSubtitle.textContent = "Acompanhando trajeto ao vivo";
    } else if (inWindow && userForcedTracking === null) {
      if (ecoIcon) ecoIcon.textContent = "🟢";
      if (ecoTitle) ecoTitle.textContent = "Radar Ativo • Horário de Pico";
      if (ecoSubtitle) ecoSubtitle.textContent = "Seg–Sex 6h25–8h15 e 15h–16h30 (a cada 12s)";
    } else {
      if (ecoIcon) ecoIcon.textContent = "⚡";
      if (ecoTitle) ecoTitle.textContent = "Radar Ligado Manualmente";
      if (ecoSubtitle) ecoSubtitle.textContent = "Atualização ativa a cada 12s";
    }

    if (btnToggle) {
      btnToggle.textContent = "⏸️ Pausar";
      btnToggle.classList.add("active");
    }
    if (liveStatusText) liveStatusText.textContent = "Ao Vivo";
    if (livePulseDot) livePulseDot.style.display = "inline-block";
  } else {
    ecoBar?.classList.remove("is-live-mode");
    if (ecoIcon) ecoIcon.textContent = "⏸️";
    if (ecoTitle) ecoTitle.textContent = "Radar em Pausa (Economia)";
    if (ecoSubtitle) ecoSubtitle.textContent = "Fora do horário para poupar limites e bateria";
    if (btnToggle) {
      btnToggle.textContent = "▶️ Ligar";
      btnToggle.classList.remove("active");
    }
    if (liveStatusText) liveStatusText.textContent = "Pausado";
    if (livePulseDot) livePulseDot.style.display = "none";
  }
}

function syncPollingState() {
  updateEcoBarAndStatus();
  const shouldRun = isTrackingActive() && !document.hidden;

  if (shouldRun) {
    if (!pollingTimer) {
      pollingTimer = setInterval(fetchRealtimeData, POLLING_INTERVAL_MS);
    }
    if (!smoothTimer) {
      smoothTimer = setInterval(tickSmoothVehicles, 1000);
    }
  } else {
    if (pollingTimer) {
      clearInterval(pollingTimer);
      pollingTimer = null;
    }
    if (smoothTimer) {
      clearInterval(smoothTimer);
      smoothTimer = null;
    }
  }
}

function toggleTracking() {
  userForcedTracking = !isTrackingActive();
  syncPollingState();
  if (userForcedTracking) {
    fetchRealtimeData();
  }
}

// ============================================================================
// MODO EMBARCADO ("ENTREI NESTE ÔNIBUS")
// ============================================================================
function loadBoardedRideFromStorage() {
  try {
    const raw = localStorage.getItem("radar_estagio_boarded_ride");
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.vehicleId && Date.now() - (parsed.boardedAtMs || 0) < 3 * 3600 * 1000) {
      boardedRide = parsed;
    } else {
      localStorage.removeItem("radar_estagio_boarded_ride");
    }
  } catch {
    boardedRide = null;
  }
}

function saveBoardedRideToStorage() {
  try {
    if (boardedRide) {
      localStorage.setItem("radar_estagio_boarded_ride", JSON.stringify(boardedRide));
    } else {
      localStorage.removeItem("radar_estagio_boarded_ride");
    }
  } catch {}
}

function getDefaultDestStopForLine(routeId, direction) {
  if (routeId === "330" && direction === "VOLTA") return "af037fee-4677-11ed-98db-5adc55d213d0"; // Saraiva
  if (routeId === "386" && direction === "VOLTA") return "af05d0b2-4677-11ed-98db-5adc55d213d0"; // Cristália
  if (routeId === "381" && direction === "VOLTA") return "af3c54de-4677-11ed-98db-5adc55d213d0"; // R. Novo Horizonte, 20 (Cristália)
  if (routeId === "380" && direction === "VOLTA") return "af06019c-4677-11ed-98db-5adc55d213d0"; // Savegnago
  if (routeId === "260" && direction === "IDA") return "af06019c-4677-11ed-98db-5adc55d213d0"; // Savegnago
  if (routeId === "330" && direction === "IDA") return "af0f6d7d-4677-11ed-98db-5adc55d213d0"; // Oxxo Unicamp
  const dirData = transitData?.routes?.[routeId]?.directions?.[direction];
  return dirData?.stops?.length ? dirData.stops[dirData.stops.length - 1].stop_id : "";
}

function getSpeedScaleForRide(routeId, direction) {
  for (const preset of Object.values(COMMUTE_PRESETS)) {
    for (const st of [preset.step1, preset.step2]) {
      if (st.routeId === routeId && st.direction === direction && st.speedScale) {
        return st.speedScale;
      }
    }
  }
  return 1.0;
}

function boardBus(routeId, direction, vehicleId, destStopId) {
  hasFiredArrivalAlert = false;
  if ("Notification" in window && Notification.permission === "default") {
    Notification.requestPermission().catch(() => {});
  }

  // Para a circular 380: se embarcou na IDA (Cristália), acompanha a descida na VOLTA (Savegnago)
  let trackDir = String(direction);
  if (String(routeId) === "380" && trackDir === "IDA" && destStopId === "af06019c-4677-11ed-98db-5adc55d213d0") {
    trackDir = "VOLTA";
  }

  const targetDest = destStopId || getDefaultDestStopForLine(routeId, trackDir);
  boardedRide = {
    routeId: String(routeId),
    direction: trackDir,
    vehicleId: String(vehicleId),
    destStopId: targetDest,
    boardedAtMs: Date.now(),
  };
  saveBoardedRideToStorage();
  populateRideDestDropdown();
  syncPollingState();
  updateActiveRideBanner();
  updateRealtimeCardsAndMarkers();
  fetchRealtimeData();

  const key = `${routeId}_${direction}_${vehicleId}`;
  const marker = busMarkersByKey.get(key) || busMarkersByKey.get(`${routeId}_${trackDir}_${vehicleId}`);
  if (marker) {
    map.flyTo(marker.getLatLng(), 15, { duration: 0.6 });
  }
}

function leaveBus() {
  hasFiredArrivalAlert = false;
  boardedRide = null;
  saveBoardedRideToStorage();
  if (activeRideBanner) activeRideBanner.style.display = "none";
  syncPollingState();
  updateRealtimeCardsAndMarkers();
}

window.boardBusFromPopup = (routeId, direction, vehicleId) => {
  const dest =
    routeId === "380"
      ? "af06019c-4677-11ed-98db-5adc55d213d0"
      : getDefaultDestStopForLine(routeId, direction);
  boardBus(routeId, direction, vehicleId, dest);
  map.closePopup();
};

function populateRideDestDropdown() {
  const selectEl = document.getElementById("ride-dest-select");
  if (!selectEl || !boardedRide || !transitData) return;
  const dirData = transitData.routes?.[boardedRide.routeId]?.directions?.[boardedRide.direction];
  if (!dirData?.stops) return;

  selectEl.innerHTML = dirData.stops
    .map(
      (st) =>
        `<option value="${st.stop_id}" ${
          st.stop_id === boardedRide.destStopId ? "selected" : ""
        }>${st.sequence}. ${st.name}</option>`
    )
    .join("");
}

function computeDynamicDestEtaSec(vehicleId, etaBoardSec, lineCfg, rtDir, dirData) {
  const destStopId = lineCfg.alightStopId;
  const alightDirKey = lineCfg.circularAlightDir || lineCfg.direction;
  const alightRtDir =
    alightDirKey !== lineCfg.direction
      ? realtimeDirections[`${lineCfg.routeId}_${alightDirKey}`] || {}
      : rtDir;
  const alightDirData =
    alightDirKey !== lineCfg.direction
      ? transitData?.routes?.[lineCfg.routeId]?.directions?.[alightDirKey]
      : dirData;

  const boardStop = dirData?.stops?.find((s) => s.stop_id === lineCfg.boardStopId);
  const destStop = alightDirData?.stops?.find((s) => s.stop_id === destStopId);

  const gtfsSegSec =
    alightDirKey === lineCfg.direction && boardStop && destStop
      ? Math.max(60, destStop.travel_time_sec - boardStop.travel_time_sec)
      : lineCfg.gtfsBaseRideSec || lineCfg.rideTimeSec;
  const trafficRatio = lineCfg.rideTimeSec / Math.max(1, gtfsSegSec);

  const directDestList = alightRtDir?.stop_predictions?.[destStopId] || [];
  const directMatch = directDestList.find((p) => p.vehicle_id === vehicleId);

  if (directMatch) {
    if (etaBoardSec !== null && etaBoardSec > 0) {
      if (directMatch.eta_sec > etaBoardSec + 30) {
        const rawSeg = Math.max(60, directMatch.eta_sec - etaBoardSec);
        return etaBoardSec + Math.round(rawSeg * Math.max(1, trafficRatio));
      }
      return etaBoardSec + lineCfg.rideTimeSec;
    }
    return Math.max(0, Math.round(directMatch.eta_sec * Math.max(1, trafficRatio * 0.95)));
  }

  const activeVeh = (alightRtDir?.active_vehicles || []).find((v) => v.vehicle_id === vehicleId);
  if (activeVeh && destStop) {
    const elapsedSec = lastRealtimeSyncMs ? Math.max(0, (Date.now() - lastRealtimeSyncMs) / 1000.0) : 0;
    const curTau = activeVeh.tau_sec + elapsedSec;
    if (etaBoardSec !== null && etaBoardSec > 0) {
      return etaBoardSec + lineCfg.rideTimeSec;
    }
    return Math.round(Math.max(0, destStop.travel_time_sec - curTau) * Math.max(1, trafficRatio));
  }

  return (etaBoardSec || 0) + lineCfg.rideTimeSec;
}

function updateActiveRideBanner() {
  if (!activeRideBanner) return;
  if (!boardedRide || !transitData) {
    activeRideBanner.style.display = "none";
    return;
  }

  activeRideBanner.style.display = "flex";
  const { routeId, direction, vehicleId, destStopId } = boardedRide;
  const dirKey = `${routeId}_${direction}`;
  const dirData = transitData.routes?.[routeId]?.directions?.[direction];
  const rtDir = realtimeDirections[dirKey];

  const titleEl = document.getElementById("ride-title-tag");
  const nextStopNameEl = document.getElementById("ride-next-stop-name");
  const nextStopEtaEl = document.getElementById("ride-next-stop-eta");
  const progressFillEl = document.getElementById("ride-progress-fill");
  const stopsLeftEl = document.getElementById("ride-stops-left");
  const destClockEl = document.getElementById("ride-dest-clock");
  const destCountdownEl = document.getElementById("ride-dest-countdown");

  if (!dirData) return;

  const selectEl = document.getElementById("ride-dest-select");
  if (selectEl && selectEl.options.length === 0) {
    populateRideDestDropdown();
  }

  const destStop =
    dirData.stops.find((s) => s.stop_id === destStopId) || dirData.stops[dirData.stops.length - 1];
  const elapsedSec = lastRealtimeSyncMs
    ? Math.min(25, Math.max(0, (Date.now() - lastRealtimeSyncMs) / 1000.0))
    : 0;

  const veh = (rtDir?.active_vehicles || []).find((v) => v.vehicle_id === vehicleId);
  const directDestPred = (rtDir?.stop_predictions?.[destStop.stop_id] || []).find(
    (p) => p.vehicle_id === vehicleId
  );

  const speedScale = getSpeedScaleForRide(routeId, direction);
  const vehKey = `${routeId}_${direction}_${vehicleId}`;
  const isStale = isVehicleTelemetryStale(vehKey, Boolean(veh?.is_realtime || directDestPred?.is_realtime));
  const staleTag = isStale ? " ⚠️ Sinal pausado (+2m)" : "";

  if (veh) {
    const curTau = veh.tau_sec + elapsedSec;
    const hasGps = Boolean(veh.has_direct_gps);
    const statusDesc = isStale
      ? "sinal pausado +2m"
      : hasGps
      ? "📍 GPS Real"
      : veh.is_realtime
      ? "Posição Estimada"
      : "Tabela";
    titleEl.textContent = `🚌 Ônibus ${routeId} • #${vehicleId} (${statusDesc})${staleTag}`;

    let nextStopObj = dirData.stops.find((s) => s.sequence === veh.next_stop_sequence) || dirData.stops[0];
    for (let k = 0; k < dirData.stops.length; k++) {
      if (dirData.stops[k].travel_time_sec >= curTau) {
        nextStopObj = dirData.stops[k];
        break;
      }
    }

    const etaNextSec = Math.max(0, Math.round(nextStopObj.travel_time_sec - curTau));
    nextStopNameEl.textContent = `${nextStopObj.sequence}. ${nextStopObj.name}`;
    nextStopEtaEl.textContent = `${formatEtaSeconds(etaNextSec)} (${formatArrivalClockTime(etaNextSec)})`;

    const etaDestSec = directDestPred
      ? Math.max(0, Math.round((directDestPred.eta_sec - elapsedSec) * speedScale))
      : Math.max(0, Math.round((destStop.travel_time_sec - curTau) * speedScale));

    const stopsRemaining = Math.max(0, destStop.sequence - nextStopObj.sequence + 1);
    const pct = Math.max(5, Math.min(100, Math.round((nextStopObj.sequence / Math.max(1, destStop.sequence)) * 100)));
    progressFillEl.style.width = `${pct}%`;

    if (stopsRemaining <= 1 || etaDestSec <= 120) {
      if (!hasFiredArrivalAlert) {
        hasFiredArrivalAlert = true;
        if ("vibrate" in navigator) {
          try {
            navigator.vibrate([400, 250, 400, 250, 600]);
          } catch {}
        }
        if ("Notification" in window && Notification.permission === "granted") {
          try {
            new Notification("🔔 Prepare-se para descer!", {
              body: `Seu ônibus ${routeId} (#${vehicleId}) está chegando em ${destStop.name}.`,
              silent: true,
            });
          } catch {}
        }
      }
      stopsLeftEl.textContent = "🔔 Desça na próxima parada!";
      if (stopsRemaining === 0 || etaDestSec <= 25) {
        destClockEl.textContent = "Agora";
        destCountdownEl.textContent = "(no ponto)";
      } else {
        destClockEl.textContent = `~${formatArrivalClockTime(etaDestSec)}`;
        destCountdownEl.textContent = `(${formatEtaSeconds(etaDestSec)})`;
      }
    } else {
      stopsLeftEl.textContent = `Faltam ${stopsRemaining} ${stopsRemaining === 1 ? "parada" : "paradas"}`;
      destClockEl.textContent = `~${formatArrivalClockTime(etaDestSec)}`;
      destCountdownEl.textContent = `(${formatEtaSeconds(etaDestSec)})`;
    }
  } else if (directDestPred) {
    const etaDestSec = Math.max(0, Math.round((directDestPred.eta_sec - elapsedSec) * speedScale));
    const hasGps = Boolean(directDestPred.has_direct_gps);
    const statusDesc = isStale ? "sinal pausado +2m" : hasGps ? "📍 GPS Real" : "Estimado";
    titleEl.textContent = `🚌 Ônibus ${routeId} • #${vehicleId} (${statusDesc})${staleTag}`;
    nextStopNameEl.textContent = `Rumo a ${destStop.name}`;
    nextStopEtaEl.textContent = formatEtaSeconds(etaDestSec);
    progressFillEl.style.width = "65%";
    stopsLeftEl.textContent = "Em trânsito até sua descida";
    destClockEl.textContent = `~${formatArrivalClockTime(etaDestSec)}`;
    destCountdownEl.textContent = `(${formatEtaSeconds(etaDestSec)})`;
  } else {
    titleEl.textContent = `🚌 Ônibus ${routeId} • #${vehicleId}${staleTag}`;
    nextStopNameEl.textContent = "Sincronizando posição na via...";
    nextStopEtaEl.textContent = "Aguarde";
  }
}

// ============================================================================
// UTILITÁRIOS DE TEMPO, GEOMETRIA E TEMA
// ============================================================================
function updateClock() {
  if (!liveClockEl) return;
  liveClockEl.textContent = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

function formatEtaSeconds(sec) {
  if (sec <= 30) return "Agora";
  if (sec < 90) return `${sec}s`;
  return `${Math.round(sec / 60)} min`;
}

function formatArrivalClockTime(offsetSeconds) {
  return new Date(Date.now() + offsetSeconds * 1000).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function computeBearing(lat1, lon1, lat2, lon2) {
  const toRad = (d) => (d * Math.PI) / 180;
  const toDeg = (r) => (r * 180) / Math.PI;
  const p1 = toRad(lat1);
  const p2 = toRad(lat2);
  const dl = toRad(lon2 - lon1);
  const y = Math.sin(dl) * Math.cos(p2);
  const x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

function interpolateAlongShape(shape, cumDist, targetDistM) {
  if (!shape || shape.length === 0) return { lat: CAMPINAS_CENTER[0], lon: CAMPINAS_CENTER[1], bearing: 0 };
  const totalD = cumDist[cumDist.length - 1] || 1;
  if (targetDistM <= 0) return { lat: shape[0][0], lon: shape[0][1], bearing: 0 };
  if (targetDistM >= totalD) {
    const last = shape[shape.length - 1];
    return { lat: last[0], lon: last[1], bearing: 0 };
  }
  for (let i = 0; i < cumDist.length - 1; i++) {
    const d0 = cumDist[i];
    const d1 = cumDist[i + 1];
    if (targetDistM >= d0 && targetDistM <= d1) {
      const frac = d1 > d0 ? (targetDistM - d0) / (d1 - d0) : 0;
      const lat = shape[i][0] + frac * (shape[i + 1][0] - shape[i][0]);
      const lon = shape[i][1] + frac * (shape[i + 1][1] - shape[i][1]);
      return { lat, lon, bearing: computeBearing(shape[i][0], shape[i][1], shape[i + 1][0], shape[i + 1][1]) };
    }
  }
  const last = shape[shape.length - 1];
  return { lat: last[0], lon: last[1], bearing: 0 };
}

function applyAutoDarkMode() {
  const curHour = new Date().getHours();
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.body.classList.toggle("dark-theme", prefersDark || curHour < 7 || curHour >= 18);
}

// ============================================================================
// INICIALIZAÇÃO & FETCH DE TEMPO REAL
// ============================================================================
async function initApp() {
  updateClock();
  setInterval(updateClock, 1000);

  applyAutoDarkMode();
  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyAutoDarkMode);
  }

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  loadBoardedRideFromStorage();

  const curHour = new Date().getHours();
  currentMode = curHour >= 12 && curHour < 19 ? "AFTERNOON" : "MORNING";

  try {
    const res = await fetch("data/transit_data.json");
    transitData = await res.json();

    setupEventListeners();
    if (boardedRide) {
      populateRideDestDropdown();
      updateActiveRideBanner();
    }
    syncActiveModeTabs();
    renderActiveView(true);

    await fetchRealtimeData();
    syncPollingState();

    // Reavalia janela automática a cada 20s
    setInterval(() => {
      if (!document.hidden) syncPollingState();
    }, 20000);

    // Pausa automaticamente quando tela apaga / vai para background e atualiza ao voltar
    document.addEventListener("visibilitychange", () => {
      syncPollingState();
      if (!document.hidden && isTrackingActive()) {
        fetchRealtimeData();
      }
    });
  } catch (err) {
    console.error("Erro ao carregar dados:", err);
    if (liveStatusText) liveStatusText.textContent = "Erro";
  }
}

function collectDirectionsToFetch() {
  const mapPairs = new Map(); // "routeId_dirKey" -> { routeId, dirKey, stopIds: Set }
  const addTarget = (rId, dKey, stopIds = []) => {
    if (!transitData?.routes?.[rId]?.directions?.[dKey]) return;
    const k = `${rId}_${dKey}`;
    if (!mapPairs.has(k)) {
      mapPairs.set(k, { routeId: rId, dirKey: dKey, stopIds: new Set() });
    }
    const entry = mapPairs.get(k);
    stopIds.forEach((id) => {
      if (id) entry.stopIds.add(id);
    });
  };

  if (currentMode === "EXPLORE") {
    addTarget(exploreRouteId, exploreDirection);
  } else {
    const preset = COMMUTE_PRESETS[currentMode];
    [preset.step1, preset.step2].forEach((st) => {
      addTarget(st.routeId, st.direction, [st.boardStopId, st.circularAlightDir ? null : st.alightStopId]);
      if (st.circularAlightDir) {
        addTarget(st.routeId, st.circularAlightDir, [st.alightStopId]);
      }
      (st.altLines || []).forEach((alt) => {
        addTarget(alt.routeId, alt.direction, [alt.boardStopId, alt.alightStopId]);
      });
    });
  }

  if (boardedRide) {
    addTarget(boardedRide.routeId, boardedRide.direction, [boardedRide.destStopId]);
  }

  return Array.from(mapPairs.values());
}

async function fetchRealtimeData() {
  if (!transitData?.routes || isFetchingRealtime) return;
  isFetchingRealtime = true;
  try {
    if (liveStatusText) liveStatusText.textContent = "Sincronizando...";

    const targets = collectDirectionsToFetch();
    const results = await Promise.all(
      targets.map(({ routeId, dirKey, stopIds }) => {
        const dData = transitData.routes[routeId].directions[dirKey];
        return fetchDirectionRealtimeClientSide(routeId, dirKey, dData, stopIds);
      })
    );

    results.forEach((r) => {
      realtimeDirections[`${r.route_id}_${r.direction}`] = r;
    });

    lastRealtimeSyncMs = Date.now();
    updateEcoBarAndStatus();
    updateActiveRideBanner();
    updateRealtimeCardsAndMarkers();
  } catch (e) {
    console.warn("Falha ao sincronizar com Cittamobi:", e);
    if (liveStatusText) liveStatusText.textContent = "Sem rede";
  } finally {
    isFetchingRealtime = false;
  }
}

// ============================================================================
// RENDERIZAÇÃO DE ABAS, MAPA E PINS COMPACTOS
// ============================================================================
function syncActiveModeTabs() {
  tabMorning.classList.toggle("active", currentMode === "MORNING");
  tabAfternoon.classList.toggle("active", currentMode === "AFTERNOON");
  tabExplore.classList.toggle("active", currentMode === "EXPLORE");

  if (currentMode === "EXPLORE") {
    commutePanel.style.display = "none";
    explorePanel.style.display = "flex";
  } else {
    commutePanel.style.display = "flex";
    explorePanel.style.display = "none";
  }
}

function renderActiveView(shouldFitBounds = false) {
  if (!transitData) return;
  routeLayerGroup.clearLayers();
  pinsLayerGroup.clearLayers();

  if (currentMode === "EXPLORE") {
    renderExploreView(shouldFitBounds);
  } else {
    renderCommutePreset(COMMUTE_PRESETS[currentMode], shouldFitBounds);
  }
  updateRealtimeCardsAndMarkers();
}

function renderCommutePreset(preset, shouldFitBounds) {
  const s1 = preset.step1;
  const s1Chip = document.getElementById("step1-line-chip");
  if (s1Chip) {
    s1Chip.textContent = s1.lineLabel;
    s1Chip.style.backgroundColor = s1.color;
  }
  const s1Board = document.getElementById("step1-board-title");
  if (s1Board) s1Board.textContent = s1.boardTitle;
  const s1Habitual = document.getElementById("step1-habitual");
  if (s1Habitual) s1Habitual.innerHTML = s1.habitualHtml;
  const s1Alight = document.getElementById("step1-alight-title");
  if (s1Alight) s1Alight.textContent = s1.alightTitle;

  const tTitle = document.getElementById("transfer-title");
  if (tTitle) tTitle.textContent = preset.transfer.title;

  const s2 = preset.step2;
  const s2Chip = document.getElementById("step2-line-chip");
  if (s2Chip) {
    s2Chip.textContent = s2.lineLabel;
    s2Chip.style.backgroundColor = s2.color;
  }
  const s2Board = document.getElementById("step2-board-title");
  if (s2Board) s2Board.textContent = s2.boardTitle;
  const s2Habitual = document.getElementById("step2-habitual");
  if (s2Habitual) s2Habitual.innerHTML = s2.habitualHtml;
  const s2Alight = document.getElementById("step2-alight-title");
  if (s2Alight) s2Alight.textContent = s2.alightTitle;

  const boundsGroup = L.featureGroup();
  const leg1Coords = drawCommuteLegOnMap(s1, "1", "2", boundsGroup);
  const leg2Coords = drawCommuteLegOnMap(s2, "3", "4", boundsGroup);

  if (leg1Coords.alightLatLng && leg2Coords.boardLatLng) {
    const walkLine = L.polyline([leg1Coords.alightLatLng, leg2Coords.boardLatLng], {
      color: "#f59e0b",
      weight: 3.5,
      dashArray: "4, 6",
      opacity: 0.95,
    }).addTo(routeLayerGroup);
    walkLine.bindPopup(`<strong>${preset.transfer.title}</strong>`);
  }

  if (shouldFitBounds && boundsGroup.getLayers().length > 0) {
    map.fitBounds(boundsGroup.getBounds(), { padding: [32, 32] });
  }
}

function drawCommuteLegOnMap(stepCfg, numBoard, numAlight, boundsGroup) {
  const route = transitData.routes[stepCfg.routeId];
  if (!route) return {};
  const boardDirData = route.directions[stepCfg.direction];
  const alightDirData = stepCfg.circularAlightDir
    ? route.directions[stepCfg.circularAlightDir]
    : boardDirData;
  if (!boardDirData || !alightDirData) return {};

  const boardStop = boardDirData.stops.find((s) => s.stop_id === stepCfg.boardStopId) || boardDirData.stops[0];
  const alightStop =
    alightDirData.stops.find((s) => s.stop_id === stepCfg.alightStopId) ||
    alightDirData.stops[alightDirData.stops.length - 1];

  if (stepCfg.circularAlightDir) {
    // Linha circular (ex: 380): trecho final da IDA + trecho inicial da VOLTA até a descida
    const approachShape = boardDirData.shape.slice(0, boardStop.shape_index + 1);
    if (approachShape.length > 1) {
      L.polyline(approachShape, {
        color: stepCfg.color,
        weight: 3,
        opacity: 0.35,
        dashArray: "6, 8",
      }).addTo(routeLayerGroup);
    }
    const rideShape = [
      ...boardDirData.shape.slice(boardStop.shape_index),
      ...alightDirData.shape.slice(0, alightStop.shape_index + 1),
    ];
    if (rideShape.length > 1) {
      L.polyline(rideShape, { color: "#ffffff", weight: 8.5, opacity: 0.9 }).addTo(routeLayerGroup);
      const activeLine = L.polyline(rideShape, {
        color: stepCfg.color,
        weight: 5,
        opacity: 0.96,
      }).addTo(routeLayerGroup);
      boundsGroup.addLayer(activeLine);
    }
  } else {
    const iStart = Math.min(boardStop.shape_index, alightStop.shape_index);
    const iEnd = Math.max(boardStop.shape_index, alightStop.shape_index);
    if (iStart > 0) {
      L.polyline(boardDirData.shape.slice(0, iStart + 1), {
        color: stepCfg.color,
        weight: 3,
        opacity: 0.35,
        dashArray: "6, 8",
      }).addTo(routeLayerGroup);
    }
    const rideShape = boardDirData.shape.slice(iStart, iEnd + 1);
    if (rideShape.length > 1) {
      L.polyline(rideShape, { color: "#ffffff", weight: 8.5, opacity: 0.9 }).addTo(routeLayerGroup);
      const activeLine = L.polyline(rideShape, {
        color: stepCfg.color,
        weight: 5,
        opacity: 0.96,
      }).addTo(routeLayerGroup);
      boundsGroup.addLayer(activeLine);
    }
  }

  const boardLatLng = [boardStop.lat, boardStop.lon];
  const alightLatLng = [alightStop.lat, alightStop.lon];

  addNumberedCommutePin(boardLatLng, numBoard, stepCfg.boardPinLabel, stepCfg.color, stepCfg.boardTitle);
  addNumberedCommutePin(alightLatLng, numAlight, stepCfg.alightPinLabel, "#0f172a", stepCfg.alightTitle);

  return { boardLatLng, alightLatLng };
}

function addNumberedCommutePin(latlng, numberStr, badgeText, bgColor, fullAddress) {
  const icon = L.divIcon({
    className: "commute-pin-icon",
    iconSize: null,
    iconAnchor: [12, 12],
    html: `
      <div class="commute-pin-wrap">
        <div class="commute-pin-circle" style="background:${bgColor}">${numberStr}</div>
        <span class="commute-pin-label">${badgeText}</span>
      </div>
    `,
  });

  const m = L.marker(latlng, { icon, zIndexOffset: 750 }).addTo(pinsLayerGroup);
  m.bindPopup(`<strong>${badgeText}</strong><br><span style="font-size:0.78rem;color:#475569">${fullAddress}</span>`);
}

// ============================================================================
// CARDS DE PREVISÃO (COM SUPORTE A MÚLTIPLAS LINHAS NO MESMO PONTO: 380 + 260)
// ============================================================================
function updateRealtimeCardsAndMarkers() {
  if (!transitData) return;

  if (currentMode === "EXPLORE") {
    const dirKey = `${exploreRouteId}_${exploreDirection}`;
    const rtDir = realtimeDirections[dirKey];
    renderExploreActiveBuses(rtDir?.active_vehicles || []);
    renderBusMarkersOnMap(rtDir?.active_vehicles || []);
    return;
  }

  const preset = COMMUTE_PRESETS[currentMode];
  const s1Preds = collectStepPredictions(preset.step1);
  const s2Preds = collectStepPredictions(preset.step2);

  renderStepLiveEtas("step1-live-etas", s1Preds, preset.step1);
  renderStepLiveEtas("step2-live-etas", s2Preds, preset.step2);
  updateTransferSyncStatus(s1Preds, s2Preds, preset);

  // Coleta ônibus ativos de todas as linhas exibidas no modo atual (sem duplicar)
  const combinedBuses = [];
  const seenKeys = new Set();
  const addVehiclesFrom = (rId, dKey) => {
    const rt = realtimeDirections[`${rId}_${dKey}`];
    (rt?.active_vehicles || []).forEach((v) => {
      const k = `${v.route_id}_${v.direction}_${v.vehicle_id}`;
      if (!seenKeys.has(k)) {
        seenKeys.add(k);
        combinedBuses.push(v);
      }
    });
  };

  [preset.step1, preset.step2].forEach((st) => {
    addVehiclesFrom(st.routeId, st.direction);
    if (st.circularAlightDir) addVehiclesFrom(st.routeId, st.circularAlightDir);
    (st.altLines || []).forEach((alt) => addVehiclesFrom(alt.routeId, alt.direction));
  });

  renderBusMarkersOnMap(combinedBuses);
}

function collectStepPredictions(stepCfg) {
  const all = [];
  const lineConfigs = [
    stepCfg,
    ...(stepCfg.altLines || []).map((alt) => ({
      ...stepCfg,
      ...alt,
      circularAlightDir: null,
    })),
  ];

  lineConfigs.forEach((cfg) => {
    const rtDir = realtimeDirections[`${cfg.routeId}_${cfg.direction}`] || {};
    const preds = rtDir.stop_predictions?.[cfg.boardStopId] || [];
    preds.forEach((p) => {
      all.push({ ...p, _cfg: cfg, _rtDir: rtDir });
    });
  });

  all.sort((a, b) => a.eta_sec - b.eta_sec);
  return all;
}

function renderStepLiveEtas(containerId, preds, stepCfg) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const hasMultipleLines = Boolean(stepCfg.altLines && stepCfg.altLines.length > 0);
  const rowsHtml = [];

  // 1) Ônibus já em trânsito entre embarque e descida (ex: você acabou de embarcar)
  const approachingIds = new Set(preds.map((p) => `${p.route_id}_${p.vehicle_id}`));
  const primaryDirKey = stepCfg.circularAlightDir || stepCfg.direction;
  const primaryDirData = transitData?.routes?.[stepCfg.routeId]?.directions?.[primaryDirKey];
  const primaryRtDir = realtimeDirections[`${stepCfg.routeId}_${primaryDirKey}`] || {};
  const boardStop = primaryDirData?.stops?.find((s) => s.stop_id === stepCfg.boardStopId);
  const alightStop = primaryDirData?.stops?.find((s) => s.stop_id === stepCfg.alightStopId);

  if (alightStop && primaryRtDir.active_vehicles) {
    const minTau = boardStop ? boardStop.travel_time_sec - 45 : -10;
    primaryRtDir.active_vehicles
      .filter(
        (v) =>
          v.state === "IN_TRANSIT" &&
          !approachingIds.has(`${v.route_id}_${v.vehicle_id}`) &&
          v.tau_sec >= minTau &&
          v.tau_sec <= alightStop.travel_time_sec - 20
      )
      .slice(0, 1)
      .forEach((v) => {
        const hasGps = Boolean(v.has_direct_gps);
        const isLive = Boolean(v.is_realtime);
        const vehKey = `${v.route_id}_${v.direction}_${v.vehicle_id}`;
        const isStale = isVehicleTelemetryStale(vehKey, hasGps || isLive);
        const isBoardedThis =
          boardedRide &&
          boardedRide.routeId === v.route_id &&
          boardedRide.vehicleId === v.vehicle_id;

        const etaDestSec = computeDynamicDestEtaSec(
          v.vehicle_id,
          null,
          { ...stepCfg, direction: primaryDirKey, circularAlightDir: null },
          primaryRtDir,
          primaryDirData
        );
        const arrivalAtDestClock = formatArrivalClockTime(etaDestSec);

        const statusText = isBoardedThis
          ? isStale
            ? "✅ Embarcado (⚠️ +2m)"
            : hasGps
            ? "✅ Embarcado (📍 GPS)"
            : "✅ Embarcado (na via)"
          : isStale
          ? "⚠️ Sinal pausado (+2m)"
          : hasGps
          ? "📍 GPS • Rumo à descida"
          : isLive
          ? "Na via • Rumo à descida"
          : "Programado na via";

        const badgeClass = `eta-bus-badge${hasGps ? " gps" : isLive ? " calc" : ""}`;
        const linePillHtml = hasMultipleLines
          ? `<span class="eta-line-mini" style="background:${stepCfg.color}">${v.route_id}</span>`
          : "";

        rowsHtml.push(`
          <div class="eta-row-card ${hasGps ? "is-gps-real" : ""} ${isStale ? "is-stale" : ""} ${
          isBoardedThis ? "is-boarded" : ""
        }" data-bus-key="${vehKey}">
            <div class="eta-bus-left">
              ${linePillHtml}
              <span class="${badgeClass}">#${v.vehicle_id}${hasGps ? " GPS" : ""}</span>
              <div class="eta-bus-desc">
                <span class="eta-bus-status">${statusText}</span>
                <span class="eta-bus-sub">Próx: <strong>${v.next_stop_name}</strong> &rarr; Desce <strong>~${arrivalAtDestClock}</strong></span>
              </div>
            </div>
            <div class="eta-right-stack">
              <button type="button" class="btn-board-bus ${isBoardedThis ? "boarded-active" : ""}"
                data-board-route="${v.route_id}" data-board-dir="${v.direction}"
                data-board-vid="${v.vehicle_id}" data-board-dest="${stepCfg.alightStopId}">
                ${isBoardedThis ? "✓ Embarcado" : "🚍 Entrei"}
              </button>
            </div>
          </div>
        `);
      });
  }

  // 2) Próximos ônibus chegando no ponto de embarque (380 + 260 ordenados por ETA)
  preds.slice(0, hasMultipleLines ? 4 : 3).forEach((p) => {
    const cfg = p._cfg;
    const rtDir = p._rtDir;
    const dirData = transitData?.routes?.[cfg.routeId]?.directions?.[cfg.direction];
    const matchingVeh = (rtDir.active_vehicles || []).find((v) => v.vehicle_id === p.vehicle_id);
    const hasGps = Boolean(p.has_direct_gps || matchingVeh?.has_direct_gps);
    const isLive = Boolean(p.is_realtime);
    const vehKey = `${cfg.routeId}_${cfg.direction}_${p.vehicle_id}`;
    const isStale = isVehicleTelemetryStale(vehKey, hasGps || isLive);
    const isBoardedThis =
      boardedRide &&
      boardedRide.routeId === cfg.routeId &&
      boardedRide.vehicleId === p.vehicle_id;

    const etaDestSec = computeDynamicDestEtaSec(p.vehicle_id, p.eta_sec, cfg, rtDir, dirData);
    const arrivalAtBoardClock = formatArrivalClockTime(p.eta_sec);
    const arrivalAtDestClock = formatArrivalClockTime(etaDestSec);

    const statusText = isBoardedThis
      ? isStale
        ? "✅ Embarcado (⚠️ +2m)"
        : hasGps
        ? "✅ Embarcado (📍 GPS)"
        : "✅ Embarcado"
      : isStale
      ? "⚠️ Sinal pausado (+2m)"
      : hasGps
      ? "📍 GPS • Posição Real"
      : isLive
      ? "Tempo Real • Calculado"
      : "Programado na Tabela";

    const clockTag = isStale ? "Pausado" : hasGps ? "GPS" : isLive ? "Cálc." : "Tabela";
    const clockTagClass = hasGps ? "tag-gps" : isLive ? "tag-calc" : "tag-sched";
    const badgeClass = `eta-bus-badge${hasGps ? " gps" : isLive ? " calc" : ""}`;
    const linePillHtml = hasMultipleLines
      ? `<span class="eta-line-mini" style="background:${cfg.color}">${cfg.routeId}</span>`
      : "";

    rowsHtml.push(`
      <div class="eta-row-card ${hasGps ? "is-gps-real" : ""} ${isStale ? "is-stale" : ""} ${
      isBoardedThis ? "is-boarded" : ""
    }" data-bus-key="${vehKey}">
        <div class="eta-bus-left">
          ${linePillHtml}
          <span class="${badgeClass}">#${p.vehicle_id}${hasGps ? " GPS" : ""}</span>
          <div class="eta-bus-desc">
            <span class="eta-bus-status">${statusText}</span>
            <span class="eta-bus-sub">Passa <strong>${arrivalAtBoardClock}</strong> &rarr; Desce <strong>~${arrivalAtDestClock}</strong></span>
          </div>
        </div>
        <div class="eta-right-stack">
          <div class="eta-time-right">
            <span class="eta-countdown">${formatEtaSeconds(p.eta_sec)}</span>
            <span class="eta-clock-arrival ${clockTagClass}">${clockTag}</span>
          </div>
          <button type="button" class="btn-board-bus ${isBoardedThis ? "boarded-active" : ""}"
            data-board-route="${cfg.routeId}" data-board-dir="${cfg.direction}"
            data-board-vid="${p.vehicle_id}" data-board-dest="${cfg.alightStopId}">
            ${isBoardedThis ? "✓ Embarcado" : "🚍 Entrei"}
          </button>
        </div>
      </div>
    `);
  });

  if (rowsHtml.length === 0) {
    container.innerHTML = `
      <div class="eta-row-card">
        <div class="eta-bus-desc">
          <span class="eta-bus-status">Sem veículo próximo agora</span>
          <span class="eta-bus-sub">Horários base: ${stepCfg.targetWindow.join(" • ")}</span>
        </div>
      </div>
    `;
    return;
  }

  container.innerHTML = rowsHtml.join("");

  container.querySelectorAll(".btn-board-bus").forEach((btn) => {
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const { boardRoute, boardDir, boardVid, boardDest } = btn.dataset;
      if (boardedRide && boardedRide.routeId === boardRoute && boardedRide.vehicleId === boardVid) {
        leaveBus();
      } else {
        boardBus(boardRoute, boardDir, boardVid, boardDest);
      }
    });
  });

  container.querySelectorAll(".eta-row-card[data-bus-key]").forEach((row) => {
    row.addEventListener("click", () => {
      const marker = busMarkersByKey.get(row.dataset.busKey);
      if (marker) {
        map.flyTo(marker.getLatLng(), 16, { duration: 0.7 });
        marker.openPopup();
      }
    });
  });
}

function updateTransferSyncStatus(preds1, preds2, preset) {
  const radarEl = document.getElementById("transfer-radar-status");
  if (!radarEl) return;

  let readyAtTransferSec = null;
  let step1Label = null;

  const step1Routes = new Set([preset.step1.routeId, ...(preset.step1.altLines || []).map((a) => a.routeId)]);

  if (boardedRide && step1Routes.has(boardedRide.routeId)) {
    const dirData = transitData?.routes?.[boardedRide.routeId]?.directions?.[boardedRide.direction];
    const rtDir = realtimeDirections[`${boardedRide.routeId}_${boardedRide.direction}`] || {};
    const cfgForBoarded =
      boardedRide.routeId === preset.step1.routeId
        ? { ...preset.step1, direction: boardedRide.direction, circularAlightDir: null }
        : (preset.step1.altLines || []).find((a) => a.routeId === boardedRide.routeId) || preset.step1;

    const etaDestSec = computeDynamicDestEtaSec(boardedRide.vehicleId, null, cfgForBoarded, rtDir, dirData);
    readyAtTransferSec = etaDestSec + preset.transfer.walkSeconds;
    step1Label = `${boardedRide.routeId} #${boardedRide.vehicleId}`;
  } else if (preds1.length > 0) {
    const first = preds1[0];
    const dirData = transitData?.routes?.[first._cfg.routeId]?.directions?.[first._cfg.direction];
    const etaDestSec = computeDynamicDestEtaSec(first.vehicle_id, first.eta_sec, first._cfg, first._rtDir, dirData);
    readyAtTransferSec = etaDestSec + preset.transfer.walkSeconds;
    step1Label = `${first.route_id} #${first.vehicle_id}`;
  }

  if (readyAtTransferSec === null || !preds2.length) {
    radarEl.textContent = `Horários do ${preset.step2.routeId}: ${preset.step2.targetWindow.join(" • ")}`;
    return;
  }

  const readyClock = formatArrivalClockTime(readyAtTransferSec);
  const reachable = preds2.find((p2) => p2.eta_sec >= readyAtTransferSec - 45);

  if (reachable) {
    const waitMin = Math.max(0, Math.round((reachable.eta_sec - readyAtTransferSec) / 60));
    const bus2Clock = formatArrivalClockTime(reachable.eta_sec);
    const icon = waitMin <= 4 ? "⚡" : "✅";
    radarEl.innerHTML = `${icon} <strong>${step1Label}:</strong> Chega no ponto às <strong>${readyClock}</strong> &rarr; pega <strong>${reachable.route_id} #${reachable.vehicle_id}</strong> às <strong>${bus2Clock}</strong> (espera ~${waitMin} min)`;
  } else {
    const nextImm = preds2[0];
    radarEl.innerHTML = `ℹ️ Próximo <strong>${nextImm.route_id} (#${nextImm.vehicle_id})</strong> passa em <strong>${formatEtaSeconds(nextImm.eta_sec)}</strong> (${formatArrivalClockTime(nextImm.eta_sec)})`;
  }
}

// ============================================================================
// MARCADORES NO MAPA & SUAVIZAÇÃO (RESPEITANDO GPS REAL)
// ============================================================================
function renderBusMarkersOnMap(vehicles) {
  busesLayerGroup.clearLayers();
  busMarkersByKey.clear();

  vehicles.forEach((v) => {
    const key = `${v.route_id}_${v.direction}_${v.vehicle_id}`;
    const hasGps = Boolean(v.has_direct_gps);
    const isLive = Boolean(v.is_realtime);
    const isBoardedThis =
      boardedRide &&
      boardedRide.routeId === v.route_id &&
      boardedRide.vehicleId === v.vehicle_id;

    let markerTagHtml = `<span class="marker-tag-sched">tab.</span>`;
    let markerBubbleClass = "bus-marker-bubble is-sched";

    if (hasGps) {
      markerTagHtml = `<span class="marker-tag-gps">GPS</span>`;
      markerBubbleClass = "bus-marker-bubble is-gps";
    } else if (isLive) {
      markerTagHtml = `<span class="marker-tag-est">cálc.</span>`;
      markerBubbleClass = "bus-marker-bubble is-calc";
    }

    const icon = L.divIcon({
      className: "bus-map-marker",
      iconSize: null,
      iconAnchor: [48, 15],
      html: `
        <div class="bus-marker-container">
          <div class="${markerBubbleClass}" style="${
        isBoardedThis
          ? "background:#2563eb !important;border-color:#fde047 !important;box-shadow:0 0 0 5px rgba(37,99,235,0.45) !important;"
          : ""
      }">
            <span>${isBoardedThis ? "🚍" : "🚌"} ${v.route_id} • #${v.vehicle_id}</span>
            ${markerTagHtml}
          </div>
        </div>
      `,
    });

    const marker = L.marker([v.lat, v.lon], {
      icon,
      zIndexOffset: isBoardedThis ? 1500 : hasGps ? 1100 : isLive ? 850 : 500,
    });

    const statusPopupHtml = hasGps
      ? `<span style="font-size:0.75rem;color:#059669;font-weight:700;">📍 GPS • Posição Real Transmitida</span>`
      : isLive
      ? `<span style="font-size:0.75rem;color:#0284c7;font-weight:600;">📐 Posição Estimada (Cálculo na via)</span>`
      : `<span style="font-size:0.75rem;color:#64748b;font-weight:600;">🕒 Programado na Tabela Horária</span>`;

    marker.bindPopup(`
      <div style="min-width:205px;">
        <strong>Ônibus ${v.route_id} • #${v.vehicle_id}</strong><br>
        ${statusPopupHtml}
        <div style="font-size:0.74rem;color:#334155;margin-top:5px;">
          <strong>Próxima:</strong> ${v.next_stop_name}<br>
          <strong>Chegada:</strong> ${formatEtaSeconds(v.eta_next_stop_sec)} (${formatArrivalClockTime(v.eta_next_stop_sec)})
        </div>
        <button type="button"
          onclick="window.boardBusFromPopup('${v.route_id}', '${v.direction}', '${v.vehicle_id}')"
          style="margin-top:7px;width:100%;background:#0f172a;color:#fff;border:none;padding:6px 10px;border-radius:5px;font-size:0.73rem;font-weight:700;cursor:pointer;">
          🚍 Entrei neste ônibus (#${v.vehicle_id})
        </button>
      </div>
    `);

    busesLayerGroup.addLayer(marker);
    busMarkersByKey.set(key, marker);
  });
}

function tickSmoothVehicles() {
  if (!transitData || !lastRealtimeSyncMs || document.hidden) return;
  const elapsedSec = (Date.now() - lastRealtimeSyncMs) / 1000.0;
  if (elapsedSec <= 0 || elapsedSec > 30) return;

  if (boardedRide) {
    updateActiveRideBanner();
  }

  Object.values(realtimeDirections).forEach((rtDir) => {
    const dirData = transitData.routes?.[rtDir.route_id]?.directions?.[rtDir.direction];
    if (!dirData?.stops || !dirData?.shape) return;

    const { stops, shape, shape_cum_dist_m: cumDist, total_travel_time_sec: totalTravelSec } = dirData;

    (rtDir.active_vehicles || []).forEach((v) => {
      if (v.state !== "IN_TRANSIT" || v.has_direct_gps) return;
      const curTau = Math.min(totalTravelSec, Math.max(0, v.tau_sec + elapsedSec));

      let segK = 0;
      for (let k = 0; k < stops.length - 1; k++) {
        if (curTau >= stops[k].travel_time_sec && curTau <= stops[k + 1].travel_time_sec) {
          segK = k;
          break;
        }
      }
      const stPrev = stops[segK];
      const stNext = stops[Math.min(stops.length - 1, segK + 1)];
      const dtSeg = Math.max(1, stNext.travel_time_sec - stPrev.travel_time_sec);
      const alpha = Math.max(0, Math.min(1, (curTau - stPrev.travel_time_sec) / dtSeg));
      const pos = interpolateAlongShape(shape, cumDist, stPrev.dist_m + alpha * (stNext.dist_m - stPrev.dist_m));

      const marker = busMarkersByKey.get(`${v.route_id}_${v.direction}_${v.vehicle_id}`);
      if (marker) marker.setLatLng([pos.lat, pos.lon]);
    });
  });
}

// ============================================================================
// ABA EXPLORAR LINHAS
// ============================================================================
function renderExploreActiveBuses(vehicles) {
  const box = document.getElementById("explore-active-buses");
  if (!box) return;
  if (!vehicles?.length) {
    box.innerHTML = `<div style="font-size:0.72rem;color:#64748b;">Nenhum ônibus em trânsito neste sentido agora.</div>`;
    return;
  }

  box.innerHTML = vehicles
    .slice(0, 4)
    .map((v) => {
      const isBoardedThis =
        boardedRide &&
        boardedRide.routeId === v.route_id &&
        boardedRide.vehicleId === v.vehicle_id;
      const hasGps = Boolean(v.has_direct_gps);
      const isLive = Boolean(v.is_realtime);
      const badgeClass = `eta-bus-badge${hasGps ? " gps" : isLive ? " calc" : ""}`;

      return `
        <div class="eta-row-card ${hasGps ? "is-gps-real" : ""} ${isBoardedThis ? "is-boarded" : ""}" style="padding:6px 8px;">
          <div class="eta-bus-left">
            <span class="${badgeClass}">#${v.vehicle_id}${hasGps ? " GPS" : ""}</span>
            <div class="eta-bus-desc">
              <span class="eta-bus-status">Próx: ${v.next_stop_name} (${formatEtaSeconds(v.eta_next_stop_sec)})</span>
              <span class="eta-bus-sub">${v.status_label}</span>
            </div>
          </div>
          <button type="button" class="btn-board-bus ${isBoardedThis ? "boarded-active" : ""}"
            data-exp-route="${v.route_id}" data-exp-dir="${v.direction}" data-exp-vid="${v.vehicle_id}">
            ${isBoardedThis ? "✓ Embarcado" : "🚍 Entrei"}
          </button>
        </div>
      `;
    })
    .join("");

  box.querySelectorAll(".btn-board-bus").forEach((btn) => {
    btn.addEventListener("click", () => {
      boardBus(btn.dataset.expRoute, btn.dataset.expDir, btn.dataset.expVid, null);
    });
  });
}

function renderExploreView(shouldFitBounds) {
  const route = transitData.routes[exploreRouteId];
  if (!route) return;
  const dirData = route.directions[exploreDirection] || Object.values(route.directions)[0];
  if (!dirData) return;

  const poly = L.polyline(dirData.shape, {
    color: route.color,
    weight: 5,
    opacity: 0.9,
  }).addTo(routeLayerGroup);

  if (shouldFitBounds) {
    map.fitBounds(poly.getBounds(), { padding: [36, 36] });
  }

  const listEl = document.getElementById("stops-timeline");
  const q = (document.getElementById("stop-search").value || "").trim().toLowerCase();
  listEl.innerHTML = "";

  const rtDir = realtimeDirections[`${exploreRouteId}_${exploreDirection}`];

  dirData.stops.forEach((st) => {
    const m = L.circleMarker([st.lat, st.lon], {
      radius: 5,
      fillColor: "#ffffff",
      color: route.color,
      weight: 2.5,
      fillOpacity: 1,
    }).addTo(pinsLayerGroup);

    const stopPreds = rtDir?.stop_predictions?.[st.stop_id] || [];
    const liveHtml =
      stopPreds.length > 0
        ? `<div style="margin-top:3px;color:#059669;font-weight:700;font-size:0.71rem;">⚡ Próximo: #${stopPreds[0].vehicle_id} em ${formatEtaSeconds(stopPreds[0].eta_sec)} (${formatArrivalClockTime(stopPreds[0].eta_sec)})</div>`
        : "";

    m.bindPopup(
      `<strong>${st.sequence}. ${st.name}</strong>${liveHtml}<br><small>Tabela: ${st.departures.slice(0, 8).join(", ")}</small>`
    );

    if (q && !st.name.toLowerCase().includes(q)) return;

    const li = document.createElement("li");
    li.className = "stop-item";
    li.innerHTML = `
      <div class="stop-name">${st.sequence}. ${st.name}</div>
      ${liveHtml}
      <div class="stop-sched">Tabela: ${st.departures.join(", ")}</div>
    `;
    li.onclick = () => {
      map.flyTo([st.lat, st.lon], 17, { duration: 0.6 });
      m.openPopup();
    };
    listEl.appendChild(li);
  });
}

// ============================================================================
// LISTENERS DE UI
// ============================================================================
function setupEventListeners() {
  [tabMorning, tabAfternoon, tabExplore].forEach((tab) => {
    tab.addEventListener("click", () => {
      currentMode = tab.dataset.mode;
      syncActiveModeTabs();
      renderActiveView(true);
      fetchRealtimeData();
    });
  });

  document.getElementById("btn-toggle-tracking")?.addEventListener("click", toggleTracking);
  document.getElementById("btn-leave-bus")?.addEventListener("click", leaveBus);

  document.getElementById("ride-dest-select")?.addEventListener("change", (e) => {
    if (!boardedRide) return;
    boardedRide.destStopId = e.target.value;
    saveBoardedRideToStorage();
    updateActiveRideBanner();
    fetchRealtimeData();
  });

  document.getElementById("btn-fit-commute").addEventListener("click", () => renderActiveView(true));
  document.getElementById("btn-refresh-rt").addEventListener("click", () => fetchRealtimeData());

  document.getElementById("btn-my-gps").addEventListener("click", () => {
    if (!navigator.geolocation) {
      alert("Geolocalização não suportada neste navegador.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const latlng = [pos.coords.latitude, pos.coords.longitude];
        if (!userGpsMarker) {
          const icon = L.divIcon({
            className: "user-gps-marker",
            iconSize: [22, 22],
            iconAnchor: [11, 11],
            html: `<div class="user-gps-dot"></div>`,
          });
          userGpsMarker = L.marker(latlng, { icon, zIndexOffset: 1200 }).addTo(map);
          userGpsMarker.bindPopup("<strong>📍 Você está aqui</strong>");
        } else {
          userGpsMarker.setLatLng(latlng);
        }
        map.flyTo(latlng, 16, { duration: 0.8 });
        userGpsMarker.openPopup();
      },
      () => alert("Ative a localização (GPS) do celular e permita o acesso no navegador."),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });

  const appLayout = document.getElementById("app-layout");
  document.getElementById("btn-toggle-mobile-map").addEventListener("click", () => {
    appLayout.classList.toggle("map-expanded");
    setTimeout(() => map.invalidateSize(), 280);
  });

  const btnInstall = document.getElementById("btn-install-pwa");
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPwaPrompt = e;
    btnInstall.style.display = "inline-block";
  });

  btnInstall.addEventListener("click", async () => {
    if (!deferredPwaPrompt) return;
    deferredPwaPrompt.prompt();
    await deferredPwaPrompt.userChoice;
    deferredPwaPrompt = null;
    btnInstall.style.display = "none";
  });

  document.querySelectorAll(".line-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".line-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      exploreRouteId = btn.dataset.route;
      // Se a linha selecionada só tiver IDA (ex: 260), força IDA
      const dirs = Object.keys(transitData?.routes?.[exploreRouteId]?.directions || {});
      if (dirs.length && !dirs.includes(exploreDirection)) {
        exploreDirection = dirs[0];
        document.querySelectorAll(".dir-btn").forEach((b) =>
          b.classList.toggle("active", b.dataset.dir === exploreDirection)
        );
      }
      renderActiveView(true);
      fetchRealtimeData();
    });
  });

  document.querySelectorAll(".dir-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetDir = btn.dataset.dir;
      if (!transitData?.routes?.[exploreRouteId]?.directions?.[targetDir]) return;
      document.querySelectorAll(".dir-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      exploreDirection = targetDir;
      renderActiveView(true);
      fetchRealtimeData();
    });
  });

  document.getElementById("stop-search").addEventListener("input", () => {
    if (currentMode === "EXPLORE") renderExploreView(false);
  });
}

initApp();
