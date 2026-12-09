    // =========================================================================
    // 1. DOMAIN CATALOGS (Yeasts, Recipes, Preset Cities)
    // =========================================================================
    const YEASTS = [
      {
        id: 'us05',
        name: 'SafAle US-05 (American Ale)',
        category: 'Cerveza',
        isBread: false,
        tRef: 20.0,
        ea: 52000,
        muRef: 0.045,
        ks: 18.0,
        xMax: 8.5,
        yxs: 0.42,
        ms: 0.14,
        lagBase: 8.0,
        attBase: 81,
        desc: 'Cepa Ale neutra y versátil, fermentación limpia entre 15 °C y 24 °C.'
      },
      {
        id: 'w3470',
        name: 'Saflager W-34/70 (Lager)',
        category: 'Cerveza',
        isBread: false,
        tRef: 12.0,
        ea: 56000,
        muRef: 0.028,
        ks: 18.0,
        xMax: 7.8,
        yxs: 0.40,
        ms: 0.08,
        lagBase: 14.0,
        attBase: 83,
        desc: 'Cepa Lager alemana adaptada a bajas temperaturas (9–15 °C).'
      },
      {
        id: 'ec1118',
        name: 'Lalvin EC-1118 (Vino / Sidra / Hidromiel)',
        category: 'Vino e Hidromiel',
        isBread: false,
        tRef: 20.0,
        ea: 49000,
        muRef: 0.050,
        ks: 16.0,
        xMax: 9.2,
        yxs: 0.44,
        ms: 0.16,
        lagBase: 7.0,
        attBase: 92,
        desc: 'Saccharomyces bayanus muy resistente al alcohol, baja presión y cambios térmicos.'
      },
      {
        id: 'd47',
        name: 'Lalvin ICV D-47 (Vino Blanco / Hidromiel)',
        category: 'Vino e Hidromiel',
        isBread: false,
        tRef: 18.0,
        ea: 54000,
        muRef: 0.038,
        ks: 18.0,
        xMax: 8.2,
        yxs: 0.41,
        ms: 0.12,
        lagBase: 10.0,
        attBase: 86,
        desc: 'Realza notas florales y frutales; sensible a falta de nutrientes.'
      },
      {
        id: 'kombucha',
        name: 'Cultivo SCOBY (Kombucha)',
        category: 'Kombucha',
        isBread: false,
        tRef: 24.0,
        ea: 47000,
        muRef: 0.022,
        ks: 20.0,
        xMax: 6.0,
        yxs: 0.36,
        ms: 0.07,
        lagBase: 16.0,
        attBase: 75,
        desc: 'Consorcio simbiótico de levaduras y bacterias acéticas; fermentación aeróbica lenta.'
      },
      {
        id: 'bread_inst',
        name: 'Levadura Seca Instantánea (Panadería)',
        category: 'Panadería',
        isBread: true,
        tRef: 26.0,
        ea: 46000,
        muRef: 0.550,
        ks: 14.0,
        xMax: 10.0,
        yxs: 0.48,
        ms: 1.80,
        lagBase: 0.4,
        attBase: 70,
        breadBase: { act: 0.25, bulk: 1.5, proof: 1.0 },
        desc: 'Alta producción rápida de CO₂ para masas panarias comerciales.'
      },
      {
        id: 'sourdough',
        name: 'Masa Madre Natural (Salvaje + LAB)',
        category: 'Panadería',
        isBread: true,
        tRef: 25.0,
        ea: 50000,
        muRef: 0.180,
        ks: 16.0,
        xMax: 8.0,
        yxs: 0.42,
        ms: 0.55,
        lagBase: 1.2,
        attBase: 72,
        breadBase: { act: 4.0, bulk: 4.5, proof: 3.0 },
        desc: 'Fermentación mixta lenta de levaduras salvajes y bacterias ácido-lácticas.'
      }
    ];

    const RECIPES = [
      { id: 'apa', name: 'American Pale Ale (Altura)', yeastId: 'us05', og: 1.055, att: 78, temp: 18.0, pitch: 1.0, nutr: 1.0, desc: 'Cerveza equilibrada calibrada para fermentación a altitud andina.' },
      { id: 'pils', name: 'Pilsner Clásica', yeastId: 'w3470', og: 1.048, att: 82, temp: 12.0, pitch: 1.2, nutr: 1.0, desc: 'Lager limpia de fermentación fría prolongada.' },
      { id: 'mead', name: 'Hidromiel Tradicional', yeastId: 'ec1118', og: 1.095, att: 88, temp: 20.0, pitch: 1.1, nutr: 1.2, desc: 'Mosto de miel de alta densidad que requiere buen aporte de nutrientes.' },
      { id: 'cider', name: 'Sidra Seca de Manzana', yeastId: 'd47', og: 1.052, att: 85, temp: 17.5, pitch: 1.0, nutr: 0.9, desc: 'Fermentación aromática moderada con preservación de ésteres.' },
      { id: 'komb', name: 'Kombucha Té Verde', yeastId: 'kombucha', og: 1.032, att: 72, temp: 24.0, pitch: 1.0, nutr: 1.0, desc: 'Fermentación primaria aeróbica de 7 a 12 días.' },
      { id: 'pan', name: 'Pan de Molde Artesanal', yeastId: 'bread_inst', og: 1.040, att: 70, temp: 24.0, pitch: 1.0, nutr: 1.0, desc: 'Masa enriquecida con cronograma de levado ajustado por presión.' },
      { id: 'mm', name: 'Hogaza de Masa Madre', yeastId: 'sourdough', og: 1.042, att: 72, temp: 23.0, pitch: 1.0, nutr: 1.0, desc: 'Fermentación lenta en bloque y formado con masa madre activa.' }
    ];

    const PRESET_CITIES = [
      { name: 'La Paz, Bolivia', lat: -16.5000, lon: -68.1500, alt: 3640, temp: 14.0 },
      { name: 'El Alto, Bolivia', lat: -16.5047, lon: -68.1633, alt: 4150, temp: 10.5 },
      { name: 'Ciudad de México', lat: 19.4326, lon: -99.1332, alt: 2240, temp: 19.0 },
      { name: 'Bogotá, Colombia', lat: 4.7110, lon: -74.0721, alt: 2640, temp: 15.0 },
      { name: 'Madrid, España', lat: 40.4168, lon: -3.7038, alt: 667, temp: 18.0 },
      { name: 'Buenos Aires, Arg.', lat: -34.6037, lon: -58.3816, alt: 25, temp: 21.0 }
    ];

    // =========================================================================
    // 2. NUMERICAL ENGINE (ISA, Arrhenius, Monod, RK4, Euler, Newton, Roots)
    // =========================================================================
    const R_GAS = 8.3144626;
    const ISA_P0 = 101325.0;
    const ISA_T0 = 288.15;
    const ISA_L = 0.0065;
    const ISA_EXP = (9.80665 * 0.0289644) / (R_GAS * ISA_L);

    function isaPressurePa(altMeters) {
      const h = Math.max(-500, Math.min(11000, altMeters));
      const base = Math.max(0.1, 1 - (ISA_L * h) / ISA_T0);
      return ISA_P0 * Math.pow(base, ISA_EXP);
    }

    function solveAltitudeFromPressureNR(targetKpa) {
      const targetPa = Math.max(25000, Math.min(108000, targetKpa * 1000));
      let h = 1000;
      const iters = [];
      for (let k = 0; k < 15; k++) {
        const p = isaPressurePa(h);
        const f = p - targetPa;
        const base = 1 - (ISA_L * h) / ISA_T0;
        const dpDh = -ISA_P0 * ISA_EXP * (ISA_L / ISA_T0) * Math.pow(Math.max(0.05, base), ISA_EXP - 1);
        iters.push({ k, h, pKpa: p / 1000, err: Math.abs(f) / 1000 });
        if (Math.abs(f) < 0.05 || Math.abs(dpDh) < 1e-12) break;
        h = Math.max(-500, Math.min(11000, h - f / dpDh));
      }
      return { altitude: h, iters };
    }

    function computePhysics(params, yeast) {
      const pPa = isaPressurePa(params.alt);
      const pRatio = pPa / ISA_P0;
      const tMustC = params.temp + 1.8;
      const tMustK = tMustC + 273.15;
      const tRefK = yeast.tRef + 273.15;
      const arrhenius = Math.exp(-(yeast.ea / R_GAS) * (1 / tMustK - 1 / tRefK));
      const baroFactor = 0.86 + 0.14 * pRatio;
      const gravityFactor = 1.0 / (1.0 + Math.max(0, (params.og - 1.055) * 4.5));
      const pitchFactor = Math.pow(params.pitch, 0.35);
      const nutrFactor = 0.72 + 0.28 * params.nutr;
      const muEff = yeast.muRef * arrhenius * baroFactor * gravityFactor * pitchFactor * nutrFactor;
      const lagHours = Math.max(0.2, (yeast.lagBase / Math.max(0.25, arrhenius)) / pitchFactor);

      return {
        pKpa: pPa / 1000,
        pRatio,
        tMustC,
        arrhenius,
        baroFactor,
        gravityFactor,
        pitchFactor,
        nutrFactor,
        muEff,
        lagHours
      };
    }

    function odeDerivatives(state, phys, yeast) {
      const X = Math.max(0, state.X);
      const S = Math.max(0, state.S);
      const A = Math.max(0, Math.min(1, state.A));

      const kLag = 2.2 / Math.max(0.2, phys.lagHours);
      const dA = S > 1e-5 ? kLag * (1 - A) : 0;

      const monod = S / (yeast.ks + S);
      const logistic = Math.max(0, 1 - X / yeast.xMax);
      const mu = phys.muEff * A * monod * logistic;
      const kd = 0.0012 * phys.arrhenius;

      const dX = mu * X - kd * X;
      const dS = -(mu / yeast.yxs + yeast.ms * A * monod) * X;
      return { dX, dS, dA };
    }

    function rk4Step(state, dt, phys, yeast) {
      const k1 = odeDerivatives(state, phys, yeast);
      const s2 = {
        X: state.X + 0.5 * dt * k1.dX,
        S: Math.max(0, state.S + 0.5 * dt * k1.dS),
        A: Math.min(1, state.A + 0.5 * dt * k1.dA)
      };
      const k2 = odeDerivatives(s2, phys, yeast);
      const s3 = {
        X: state.X + 0.5 * dt * k2.dX,
        S: Math.max(0, state.S + 0.5 * dt * k2.dS),
        A: Math.min(1, state.A + 0.5 * dt * k2.dA)
      };
      const k3 = odeDerivatives(s3, phys, yeast);
      const s4 = {
        X: state.X + dt * k3.dX,
        S: Math.max(0, state.S + dt * k3.dS),
        A: Math.min(1, state.A + dt * k3.dA)
      };
      const k4 = odeDerivatives(s4, phys, yeast);

      return {
        X: Math.max(0, state.X + (dt / 6) * (k1.dX + 2 * k2.dX + 2 * k3.dX + k4.dX)),
        S: Math.max(0, state.S + (dt / 6) * (k1.dS + 2 * k2.dS + 2 * k3.dS + k4.dS)),
        A: Math.max(0, Math.min(1, state.A + (dt / 6) * (k1.dA + 2 * k2.dA + 2 * k3.dA + k4.dA)))
      };
    }

    function eulerStep(state, dt, phys, yeast) {
      const k1 = odeDerivatives(state, phys, yeast);
      return {
        X: Math.max(0, state.X + dt * k1.dX),
        S: Math.max(0, state.S + dt * k1.dS),
        A: Math.max(0, Math.min(1, state.A + dt * k1.dA))
      };
    }

    function buildNewtonDividedDiff(points) {
      const n = points.length;
      const table = Array.from({ length: n }, () => Array(n).fill(0));
      for (let i = 0; i < n; i++) table[i][0] = points[i].y;
      for (let j = 1; j < n; j++) {
        for (let i = 0; i < n - j; i++) {
          const denom = points[i + j].t - points[i].t;
          table[i][j] = Math.abs(denom) > 1e-12 ? (table[i + 1][j - 1] - table[i][j - 1]) / denom : 0;
        }
      }
      const coeffs = table[0];
      const evalPoly = (t) => {
        let res = coeffs[0];
        let prod = 1;
        for (let j = 1; j < n; j++) {
          prod *= (t - points[j - 1].t);
          res += coeffs[j] * prod;
        }
        return res;
      };
      const evalDeriv = (t) => {
        const eps = 1e-5;
        return (evalPoly(t + eps) - evalPoly(t - eps)) / (2 * eps);
      };
      return { points, table, coeffs, evalPoly, evalDeriv };
    }

    function solveRoots(poly, a, b, targetY) {
      const f = (t) => poly.evalPoly(t) - targetY;
      const df = (t) => poly.evalDeriv(t);
      const tol = 1e-7;
      const maxIter = 40;

      const bisIters = [];
      let lo = a, hi = b;
      let flo = f(lo);
      for (let k = 1; k <= maxIter; k++) {
        const mid = 0.5 * (lo + hi);
        const fmid = f(mid);
        const err = 0.5 * (hi - lo);
        bisIters.push({ k, t: mid, f: fmid, err });
        if (Math.abs(fmid) < tol || err < tol) break;
        if (flo * fmid <= 0) {
          hi = mid;
        } else {
          lo = mid;
          flo = fmid;
        }
      }

      const nrIters = [];
      let tNr = 0.5 * (a + b);
      for (let k = 1; k <= maxIter; k++) {
        const fVal = f(tNr);
        const dVal = df(tNr);
        if (Math.abs(dVal) < 1e-12) {
          nrIters.push({ k, t: tNr, f: fVal, err: 0 });
          break;
        }
        const nextT = tNr - fVal / dVal;
        const err = Math.abs(nextT - tNr);
        nrIters.push({ k, t: nextT, f: f(nextT), err });
        tNr = nextT;
        if (Math.abs(f(tNr)) < tol || err < tol) break;
      }

      const secIters = [];
      let t0 = a, t1 = b;
      let f0 = f(t0), f1 = f(t1);
      for (let k = 1; k <= maxIter; k++) {
        const denom = f1 - f0;
        if (Math.abs(denom) < 1e-12) {
          secIters.push({ k, t: t1, f: f1, err: 0 });
          break;
        }
        const t2 = t1 - f1 * (t1 - t0) / denom;
        const err = Math.abs(t2 - t1);
        const f2 = f(t2);
        secIters.push({ k, t: t2, f: f2, err });
        t0 = t1; f0 = f1;
        t1 = t2; f1 = f2;
        if (Math.abs(f1) < tol || err < tol) break;
      }

      return {
        bisection: bisIters,
        newton: nrIters,
        secant: secIters,
        root: nrIters.length ? nrIters[nrIters.length - 1].t : 0.5 * (a + b)
      };
    }

    function runSimulation(params) {
      const yeast = YEASTS.find(y => y.id === params.yeastId) || YEASTS[0];
      const phys = computePhysics(params, yeast);

      const SG_TO_GL = 2450.0;
      const s0 = Math.max(0.015, params.og - 1.0) * SG_TO_GL;
      const targetFrac = 1.0 - (params.att / 100.0);
      const sTarget = s0 * targetFrac;
      const dt = Math.max(0.05, params.dt);
      const maxHours = yeast.isBread ? 72 : 150 * 24;

      let stateRK4 = { X: 0.45 * params.pitch, S: s0, A: 0.05 };
      let stateEuler = { X: 0.45 * params.pitch, S: s0, A: 0.05 };

      const seriesRK4 = [{ t: 0, sg: 1 + stateRK4.S / SG_TO_GL, X: stateRK4.X, A: stateRK4.A }];
      const seriesEuler = [{ t: 0, sg: 1 + stateEuler.S / SG_TO_GL }];

      let crossIdx = -1;
      let t = 0;
      const maxSteps = Math.ceil(maxHours / dt);

      for (let step = 1; step <= maxSteps; step++) {
        t = step * dt;
        stateRK4 = rk4Step(stateRK4, dt, phys, yeast);
        stateEuler = eulerStep(stateEuler, dt, phys, yeast);

        seriesRK4.push({ t, sg: 1 + stateRK4.S / SG_TO_GL, X: stateRK4.X, A: stateRK4.A });
        seriesEuler.push({ t, sg: 1 + stateEuler.S / SG_TO_GL });

        if (crossIdx === -1 && stateRK4.S <= sTarget) {
          crossIdx = step;
        }
        if (crossIdx !== -1 && t > seriesRK4[crossIdx].t * 1.18 + 6) break;
        if (stateRK4.S < 0.5 && step > 20) break;
      }

      const targetSG = 1 + sTarget / SG_TO_GL;
      let interp = null;
      let roots = null;
      let tStar = t;

      if (crossIdx !== -1) {
        const start = Math.max(0, crossIdx - 2);
        const end = Math.min(seriesRK4.length - 1, start + 4);
        const pts = [];
        for (let i = start; i <= end; i++) {
          pts.push({ t: seriesRK4[i].t, y: seriesRK4[i].sg });
        }
        if (pts.length >= 2) {
          interp = buildNewtonDividedDiff(pts);
          const a = seriesRK4[Math.max(0, crossIdx - 1)].t;
          const b = seriesRK4[crossIdx].t;
          roots = solveRoots(interp, a, b, targetSG);
          tStar = roots.root;
        }
      }

      const lagNode = seriesRK4.find(p => p.A >= 0.75 || (params.og - p.sg) >= 0.05 * (params.og - 1.0));
      const lagH = lagNode ? lagNode.t : phys.lagHours;
      const activeH = Math.max(0, tStar - lagH);

      const finalSG = crossIdx !== -1 ? targetSG : seriesRK4[seriesRK4.length - 1].sg;
      const abv = Math.max(0, (params.og - finalSG) * 131.25);

      let bread = null;
      if (yeast.isBread && yeast.breadBase) {
        const q10 = Math.pow(2.0, (params.temp - yeast.tRef) / 10.0);
        const factor = Math.max(0.25, q10 * Math.pow(params.pitch, 0.35) * (0.9 + 0.1 * phys.pRatio));
        bread = {
          act: yeast.breadBase.act / factor,
          bulk: yeast.breadBase.bulk / factor,
          proof: yeast.breadBase.proof / factor
        };
      }

      let conf = 94;
      if (params.temp < yeast.tRef - 7 || params.temp > yeast.tRef + 9) conf -= 14;
      if (params.alt > 3500) conf -= 5;
      if (crossIdx === -1) conf -= 22;
      conf = Math.max(45, Math.min(98, conf));

      let maxEulerDiff = 0;
      for (let i = 0; i < seriesRK4.length; i++) {
        maxEulerDiff = Math.max(maxEulerDiff, Math.abs(seriesRK4[i].sg - seriesEuler[i].sg));
      }

      return {
        yeast,
        phys,
        seriesRK4,
        seriesEuler,
        targetSG,
        tStar,
        lagH,
        activeH,
        finalSG,
        abv,
        conf,
        reached: crossIdx !== -1,
        interp,
        roots,
        bread,
        maxEulerDiff
      };
    }

    // =========================================================================
    // 3. STATE & UI REFERENCES
    // =========================================================================
    const state = {
      yeastId: 'us05',
      recipeId: 'apa',
      temp: 18.0,
      alt: 3640,
      og: 1.055,
      att: 78,
      pitch: 1.0,
      nutr: 1.0,
      dt: 0.2,
      showEuler: true,
      activeRootTab: 'newton',
      yeastFilter: 'Todas',
      locationName: 'La Paz, Bolivia',
      lat: -16.5000,
      lon: -68.1500
    };

    const charts = {};
    let mapInstance = null;
    let mapMarker = null;
    let lastSim = null;

    function formatDuration(hours) {
      if (!isFinite(hours) || hours < 0) return '—';
      if (hours < 24) return `${hours.toFixed(1)} h`;
      const days = hours / 24;
      return `${days.toFixed(1)} d (${Math.round(hours)} h)`;
    }

    // =========================================================================
    // 4. RENDERING & CHARTS
    // =========================================================================
    function downsample(arr, maxPoints = 180) {
      if (arr.length <= maxPoints) return arr;
      const step = Math.ceil(arr.length / maxPoints);
      const out = [];
      for (let i = 0; i < arr.length; i += step) out.push(arr[i]);
      if (out[out.length - 1] !== arr[arr.length - 1]) out.push(arr[arr.length - 1]);
      return out;
    }

    function updateCharts(sim) {
      const rkDown = downsample(sim.seriesRK4, 160);
      const euDown = downsample(sim.seriesEuler, 160);

      const ctxK = document.getElementById('chart-kinetics').getContext('2d');
      if (charts.kinetics) charts.kinetics.destroy();
      const datasetsK = [
        {
          label: `RK4 (Δt=${state.dt.toFixed(1)}h)`,
          data: rkDown.map(p => ({ x: p.t, y: p.sg })),
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.12)',
          borderWidth: 2.5,
          pointRadius: 0,
          tension: 0.25,
          fill: true
        },
        {
          label: `Objetivo (${sim.targetSG.toFixed(3)})`,
          data: [
            { x: 0, y: sim.targetSG },
            { x: rkDown[rkDown.length - 1].t, y: sim.targetSG }
          ],
          borderColor: '#22d3ee',
          borderDash: [5, 5],
          borderWidth: 1.5,
          pointRadius: 0
        }
      ];
      if (state.showEuler) {
        datasetsK.push({
          label: 'Euler (1.er orden)',
          data: euDown.map(p => ({ x: p.t, y: p.sg })),
          borderColor: '#f59e0b',
          borderWidth: 1.8,
          borderDash: [3, 3],
          pointRadius: 0,
          tension: 0.1
        });
      }

      charts.kinetics = new Chart(ctxK, {
        type: 'line',
        data: { datasets: datasetsK },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'nearest', intersect: false },
          plugins: {
            legend: { labels: { color: '#cbd5e1', font: { size: 11 } } },
            tooltip: {
              callbacks: {
                label: (c) => `${c.dataset.label}: SG ${c.parsed.y.toFixed(4)} @ ${c.parsed.x.toFixed(1)} h`
              }
            }
          },
          scales: {
            x: {
              type: 'linear',
              title: { display: true, text: 'Tiempo (horas)', color: '#94a3b8', font: { size: 11 } },
              ticks: { color: '#94a3b8' },
              grid: { color: 'rgba(28, 51, 41, 0.5)' }
            },
            y: {
              title: { display: true, text: 'Gravedad Específica (SG)', color: '#94a3b8', font: { size: 11 } },
              ticks: { color: '#94a3b8' },
              grid: { color: 'rgba(28, 51, 41, 0.5)' }
            }
          }
        }
      });

      const ctxB = document.getElementById('chart-biomass').getContext('2d');
      if (charts.biomass) charts.biomass.destroy();
      charts.biomass = new Chart(ctxB, {
        type: 'line',
        data: {
          datasets: [
            {
              label: 'Biomasa X(t) [g/L]',
              data: rkDown.map(p => ({ x: p.t, y: p.X })),
              borderColor: '#34d399',
              borderWidth: 2,
              pointRadius: 0,
              yAxisID: 'y'
            },
            {
              label: 'Actividad A(t) [0–1]',
              data: rkDown.map(p => ({ x: p.t, y: p.A })),
              borderColor: '#22d3ee',
              borderWidth: 2,
              borderDash: [4, 3],
              pointRadius: 0,
              yAxisID: 'y1'
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: '#cbd5e1', font: { size: 11 } } } },
          scales: {
            x: { type: 'linear', ticks: { color: '#94a3b8' }, grid: { color: 'rgba(28, 51, 41, 0.4)' } },
            y: { position: 'left', ticks: { color: '#34d399' }, grid: { color: 'rgba(28, 51, 41, 0.4)' } },
            y1: { position: 'right', min: 0, max: 1.05, ticks: { color: '#22d3ee' }, grid: { drawOnChartArea: false } }
          }
        }
      });

      const temps = [];
      const seaLevelTimes = [];
      const currentAltTimes = [];
      for (let dT = -6; dT <= 6; dT += 2) {
        const tVal = Math.max(4, Math.min(36, state.temp + dT));
        temps.push(`${tVal.toFixed(0)}°C`);
        const s0 = runSimulation({ ...state, temp: tVal, alt: 0, dt: Math.max(0.4, state.dt) });
        const sA = runSimulation({ ...state, temp: tVal, alt: state.alt, dt: Math.max(0.4, state.dt) });
        seaLevelTimes.push(Number((s0.tStar / 24).toFixed(2)));
        currentAltTimes.push(Number((sA.tStar / 24).toFixed(2)));
      }

      const ctxS = document.getElementById('chart-sensitivity').getContext('2d');
      if (charts.sensitivity) charts.sensitivity.destroy();
      charts.sensitivity = new Chart(ctxS, {
        type: 'bar',
        data: {
          labels: temps,
          datasets: [
            { label: 'Nivel del mar (0 m)', data: seaLevelTimes, backgroundColor: 'rgba(34, 211, 238, 0.55)', borderRadius: 4 },
            { label: `Altitud actual (${state.alt} m)`, data: currentAltTimes, backgroundColor: 'rgba(16, 185, 129, 0.75)', borderRadius: 4 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: '#cbd5e1', font: { size: 11 } } } },
          scales: {
            x: { ticks: { color: '#94a3b8' }, grid: { display: false } },
            y: { title: { display: true, text: 'Días totales', color: '#94a3b8', font: { size: 10 } }, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(28, 51, 41, 0.4)' } }
          }
        }
      });
    }

    function updateMethodsTab(sim) {
      document.getElementById('meth-target-sg').textContent = `${sim.targetSG.toFixed(4)} SG`;

      const interpBody = document.getElementById('newton-interp-table');
      if (sim.interp) {
        const { points, table } = sim.interp;
        interpBody.innerHTML = points.map((pt, i) => `
          <tr>
            <td class="py-1.5 pr-2 text-cyan-300">${pt.t.toFixed(2)}</td>
            <td class="py-1.5 pr-2">${pt.y.toFixed(5)}</td>
            <td class="py-1.5 pr-2">${i < points.length - 1 ? table[i][1].toExponential(2) : '—'}</td>
            <td class="py-1.5">${i < points.length - 2 ? table[i][2].toExponential(2) : '—'}</td>
          </tr>
        `).join('');
      } else {
        interpBody.innerHTML = '<tr><td colspan="4" class="py-3 text-slate-400">No se alcanzó la densidad objetivo dentro del horizonte simulado.</td></tr>';
      }

      const summaryEl = document.getElementById('root-summary-cards');
      if (sim.roots) {
        const list = [
          { key: 'newton', name: 'Newton-Raphson', color: 'emerald', iters: sim.roots.newton, order: 'Cuadrática (p ≈ 2)' },
          { key: 'secant', name: 'Secante', color: 'cyan', iters: sim.roots.secant, order: 'Superlineal (p ≈ 1.618)' },
          { key: 'bisection', name: 'Bisección', color: 'amber', iters: sim.roots.bisection, order: 'Lineal (p = 1)' }
        ];
        summaryEl.innerHTML = list.map(m => {
          const last = m.iters[m.iters.length - 1] || { t: 0, f: 0, err: 0 };
          return `
            <div class="rounded-xl bg-lab-panel border border-lab-border p-3 flex items-center justify-between">
              <div>
                <div class="text-xs font-semibold text-${m.color}-300">${m.name}</div>
                <div class="text-[11px] text-slate-400">Orden: ${m.order}</div>
              </div>
              <div class="text-right font-mono">
                <div class="text-sm font-bold text-white">${last.t.toFixed(4)} h</div>
                <div class="text-[11px] text-slate-400">${m.iters.length} iteraciones</div>
              </div>
            </div>
          `;
        }).join('');

        const ctxC = document.getElementById('chart-convergence').getContext('2d');
        if (charts.convergence) charts.convergence.destroy();
        const maxLen = Math.max(sim.roots.bisection.length, sim.roots.newton.length, sim.roots.secant.length);
        const labels = Array.from({ length: maxLen }, (_, i) => `${i + 1}`);

        charts.convergence = new Chart(ctxC, {
          type: 'line',
          data: {
            labels,
            datasets: [
              {
                label: 'Newton-Raphson',
                data: sim.roots.newton.map(it => Math.max(1e-10, Math.abs(it.f))),
                borderColor: '#10b981',
                borderWidth: 2.2,
                tension: 0.15
              },
              {
                label: 'Secante',
                data: sim.roots.secant.map(it => Math.max(1e-10, Math.abs(it.f))),
                borderColor: '#22d3ee',
                borderWidth: 2,
                tension: 0.15
              },
              {
                label: 'Bisección',
                data: sim.roots.bisection.map(it => Math.max(1e-10, Math.abs(it.f))),
                borderColor: '#f59e0b',
                borderWidth: 2,
                tension: 0.15
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { labels: { color: '#cbd5e1', font: { size: 11 } } } },
            scales: {
              x: { title: { display: true, text: 'Iteración k', color: '#94a3b8', font: { size: 11 } }, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(28, 51, 41, 0.4)' } },
              y: {
                type: 'logarithmic',
                title: { display: true, text: '|f(tₖ)|', color: '#94a3b8', font: { size: 11 } },
                ticks: { color: '#94a3b8' },
                grid: { color: 'rgba(28, 51, 41, 0.4)' }
              }
            }
          }
        });

        renderRootIterTable(sim.roots[state.activeRootTab]);
      } else {
        summaryEl.innerHTML = '<p class="text-xs text-amber-300">No hay raíz en el intervalo actual. Aumenta la temperatura o reduce la atenuación objetivo.</p>';
        renderRootIterTable([]);
      }
    }

    function renderRootIterTable(iters) {
      const tbody = document.getElementById('root-iter-table');
      if (!iters || !iters.length) {
        tbody.innerHTML = '<tr><td colspan="4" class="py-3 px-3 text-slate-400">Sin iteraciones disponibles.</td></tr>';
        return;
      }
      tbody.innerHTML = iters.map(it => `
        <tr>
          <td class="py-1.5 px-3 text-slate-400">${it.k}</td>
          <td class="py-1.5 px-3 text-white font-semibold">${it.t.toFixed(6)}</td>
          <td class="py-1.5 px-3 text-cyan-300">${it.f.toExponential(3)}</td>
          <td class="py-1.5 px-3 text-emerald-300">${it.err.toExponential(3)}</td>
        </tr>
      `).join('');
    }

    function updateUI() {
      const sim = runSimulation(state);
      lastSim = sim;

      document.getElementById('ctx-yeast').textContent = sim.yeast.name;
      document.getElementById('ctx-location').textContent = `${state.locationName} (${state.alt} m)`;
      document.getElementById('ctx-pressure').textContent = `${sim.phys.pKpa.toFixed(1)} kPa`;
      document.getElementById('ctx-dt').textContent = `${state.dt.toFixed(2)} h`;

      document.getElementById('val-temp').textContent = `${state.temp.toFixed(1)} °C`;
      document.getElementById('val-alt').textContent = `${state.alt} m`;
      document.getElementById('val-og').textContent = state.og.toFixed(3);
      document.getElementById('val-att').textContent = `${state.att} %`;
      document.getElementById('val-pitch').textContent = `${state.pitch.toFixed(1)}×`;
      document.getElementById('val-nutr').textContent = `${state.nutr.toFixed(1)}×`;
      document.getElementById('val-dt').textContent = `${state.dt.toFixed(2)} h`;

      document.getElementById('diag-tmust').textContent = `${sim.phys.tMustC.toFixed(1)} °C`;
      document.getElementById('diag-arrh').textContent = `${sim.phys.arrhenius.toFixed(2)}×`;
      document.getElementById('diag-press').textContent = `${sim.phys.pKpa.toFixed(1)} kPa`;
      document.getElementById('diag-baro').textContent = `${(sim.phys.baroFactor * 100).toFixed(1)} %`;

      document.getElementById('kpi-lag').textContent = formatDuration(sim.lagH);
      document.getElementById('kpi-active').textContent = formatDuration(sim.activeH);
      document.getElementById('kpi-total').textContent = sim.reached ? formatDuration(sim.tStar) : '> Límite';
      document.getElementById('kpi-fg-abv').textContent = `${sim.finalSG.toFixed(3)} · ${sim.abv.toFixed(1)}%`;
      document.getElementById('kpi-conf').textContent = `Confianza: ${sim.conf}%`;

      const breadPanel = document.getElementById('bread-panel');
      if (sim.bread) {
        breadPanel.classList.remove('hidden');
        document.getElementById('bread-act').textContent = formatDuration(sim.bread.act);
        document.getElementById('bread-bulk').textContent = formatDuration(sim.bread.bulk);
        document.getElementById('bread-proof').textContent = formatDuration(sim.bread.proof);
      } else {
        breadPanel.classList.add('hidden');
      }

      const notes = [];
      notes.push(`• <strong>Convergencia RK4 vs. Euler:</strong> diferencia máxima observada de <span class="font-mono text-amber-300">${sim.maxEulerDiff.toFixed(5)} SG</span> con paso Δt = ${state.dt.toFixed(2)} h.`);
      if (state.alt >= 2500) {
        notes.push(`• <strong>Efecto de gran altitud (${state.alt} m):</strong> la presión atmosférica baja a <span class="font-mono text-cyan-300">${sim.phys.pKpa.toFixed(1)} kPa</span>, reduciendo el factor barométrico a ${(sim.phys.baroFactor * 100).toFixed(1)} % y favoreciendo el escape rápido de CO₂.`);
      }
      if (state.temp < sim.yeast.tRef - 5) {
        notes.push(`• <strong>Temperatura baja:</strong> el factor de Arrhenius cae a ${sim.phys.arrhenius.toFixed(2)}×, alargando notablemente la fase de latencia.`);
      } else if (state.temp > sim.yeast.tRef + 7) {
        notes.push(`• <strong>Temperatura elevada:</strong> el metabolismo se acelera (${sim.phys.arrhenius.toFixed(2)}×), con posible riesgo de ésteres y alcoholes superiores.`);
      }
      if (!sim.reached) {
        notes.push(`• <strong>Alerta:</strong> la fermentación no alcanzó el ${state.att}% de atenuación en el horizonte simulado.`);
      }
      document.getElementById('solver-notes').innerHTML = notes.map(n => `<li>${n}</li>`).join('');

      updateCharts(sim);
      updateMethodsTab(sim);
    }

    // =========================================================================
    // 5. ISA INVERSE SOLVER & KATEX FORMULAS
    // =========================================================================
    function runIsaInverse() {
      const pVal = parseFloat(document.getElementById('input-isa-pressure').value) || 64.6;
      const res = solveAltitudeFromPressureNR(pVal);
      document.getElementById('isa-inv-result').textContent = `${res.altitude.toFixed(1)} m (${res.iters.length} iteraciones)`;
      document.getElementById('isa-iter-table').innerHTML = res.iters.map(it => `
        <tr>
          <td class="py-1.5 px-3 text-slate-400">${it.k}</td>
          <td class="py-1.5 px-3 text-white font-semibold">${it.h.toFixed(2)}</td>
          <td class="py-1.5 px-3 text-cyan-300">${it.pKpa.toFixed(4)}</td>
          <td class="py-1.5 px-3 text-emerald-300">${it.err.toExponential(2)}</td>
        </tr>
      `).join('');
    }

    function renderFormulas() {
      if (typeof katex === 'undefined') return;
      try {
        katex.render(String.raw`\frac{dX}{dt} = \mu_{\text{eff}} A \frac{S}{K_s + S}\left(1 - \frac{X}{X_{\max}}\right)X`, document.getElementById('formula-ode'), { displayMode: false });
        katex.render(String.raw`y_{n+1} = y_n + \frac{\Delta t}{6}(k_1 + 2k_2 + 2k_3 + k_4)`, document.getElementById('formula-rk4'), { displayMode: false });
        katex.render(String.raw`P(h) = P_0\left(1 - \frac{Lh}{T_0}\right)^{5.256}, \quad t_{k+1} = t_k - \frac{f(t_k)}{f'(t_k)}`, document.getElementById('formula-nr'), { displayMode: false });
      } catch (_) {}
    }

    // =========================================================================
    // 6. LEAFLET MAP & OPEN-METEO LIVE API
    // =========================================================================
    function initMap() {
      if (mapInstance || typeof L === 'undefined') return;
      mapInstance = L.map('leaflet-map').setView([state.lat, state.lon], 6);
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri',
        maxZoom: 18
      }).addTo(mapInstance);

      mapMarker = L.marker([state.lat, state.lon]).addTo(mapInstance);

      mapInstance.on('click', async (e) => {
        const { lat, lng } = e.latlng;
        await fetchLocationClimate(lat, lng, `Punto (${lat.toFixed(2)}, ${lng.toFixed(2)})`);
      });
    }

    async function fetchLocationClimate(lat, lon, label) {
      state.lat = lat;
      state.lon = lon;
      document.getElementById('map-coords').textContent = `${lat.toFixed(4)}, ${lon.toFixed(4)}`;
      document.getElementById('map-loc-name').textContent = label;
      document.getElementById('map-loc-status').textContent = 'Consultando...';

      if (mapMarker && mapInstance) {
        mapMarker.setLatLng([lat, lon]);
        mapInstance.setView([lat, lon], Math.max(mapInstance.getZoom(), 7));
      }

      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}&current=temperature_2m`;
        const resp = await fetch(url);
        if (!resp.ok) throw new Error('HTTP error');
        const data = await resp.json();
        const alt = typeof data.elevation === 'number' ? Math.round(data.elevation) : state.alt;
        const temp = data.current && typeof data.current.temperature_2m === 'number' ? data.current.temperature_2m : state.temp;
        updateMapReadout(label, alt, temp, 'Open-Meteo en vivo');
      } catch (_) {
        updateMapReadout(label, state.alt, state.temp, 'Modo local (sin conexión)');
      }
    }

    function updateMapReadout(name, alt, temp, statusText) {
      state.locationName = name;
      state.alt = Math.max(0, Math.min(5000, Math.round(alt)));
      state.temp = Math.max(2, Math.min(38, Number(temp.toFixed(1))));
      const pKpa = isaPressurePa(state.alt) / 1000;
      document.getElementById('map-loc-name').textContent = name;
      document.getElementById('map-loc-alt').textContent = `${state.alt} m`;
      document.getElementById('map-loc-temp').textContent = `${state.temp.toFixed(1)} °C`;
      document.getElementById('map-loc-press').textContent = `${pKpa.toFixed(1)} kPa`;
      document.getElementById('map-loc-status').textContent = statusText;
    }

    // =========================================================================
    // 7. CATALOGS & EVENT BINDING
    // =========================================================================
    function renderCatalogs() {
      const selRecipe = document.getElementById('select-recipe');
      selRecipe.innerHTML = RECIPES.map(r => `<option value="${r.id}">${r.name}</option>`).join('');
      selRecipe.value = state.recipeId;

      const selYeast = document.getElementById('select-yeast');
      selYeast.innerHTML = YEASTS.map(y => `<option value="${y.id}">${y.name}</option>`).join('');
      selYeast.value = state.yeastId;

      document.getElementById('preset-cities').innerHTML = PRESET_CITIES.map((c, idx) => `
        <button data-city-idx="${idx}" class="city-btn text-left px-2.5 py-2 rounded-xl bg-lab-panel border border-lab-border hover:border-emerald-400/50 transition text-xs">
          <div class="font-medium text-white truncate">${c.name}</div>
          <div class="font-mono text-[10px] text-cyan-300">${c.alt} m · ${c.temp} °C</div>
        </button>
      `).join('');

      const cats = ['Todas', ...new Set(YEASTS.map(y => y.category))];
      document.getElementById('yeast-filters').innerHTML = cats.map(cat => `
        <button data-cat="${cat}" class="yeast-filter-btn px-3 py-1 rounded-lg text-xs font-medium border transition ${state.yeastFilter === cat ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-lab-panel text-slate-300 border-lab-border hover:text-white'}">${cat}</button>
      `).join('');

      renderYeastCards();

      document.getElementById('recipe-cards').innerHTML = RECIPES.map(r => {
        const y = YEASTS.find(item => item.id === r.yeastId);
        return `
          <div class="rounded-xl bg-lab-panel border border-lab-border p-4 flex flex-col justify-between gap-3">
            <div>
              <div class="flex items-center justify-between gap-2">
                <h3 class="text-sm font-semibold text-white">${r.name}</h3>
                <span class="text-[11px] font-mono text-emerald-300">OG ${r.og.toFixed(3)}</span>
              </div>
              <p class="text-xs text-slate-400 mt-1">${r.desc}</p>
              <div class="text-[11px] text-cyan-300 mt-2 font-mono">${y ? y.name : ''} · ${r.temp} °C</div>
            </div>
            <button data-load-recipe="${r.id}" class="load-recipe-btn w-full py-1.5 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-semibold hover:bg-emerald-500/25 transition">
              Cargar en Simulador
            </button>
          </div>
        `;
      }).join('');
    }

    function renderYeastCards() {
      const list = state.yeastFilter === 'Todas' ? YEASTS : YEASTS.filter(y => y.category === state.yeastFilter);
      document.getElementById('yeast-cards').innerHTML = list.map(y => `
        <div class="rounded-xl bg-lab-panel border border-lab-border p-4 flex flex-col justify-between gap-3">
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">${y.category}</span>
              <span class="text-xs font-mono text-slate-400">T<sub>ref</sub> ${y.tRef} °C</span>
            </div>
            <h3 class="text-sm font-semibold text-white mt-2">${y.name}</h3>
            <p class="text-xs text-slate-400 mt-1">${y.desc}</p>
            <div class="grid grid-cols-3 gap-2 mt-3 text-[11px] font-mono bg-lab-bg/60 p-2 rounded-lg border border-lab-border/60">
              <div><span class="text-slate-500 block">μ_ref</span><span class="text-emerald-300">${y.muRef} h⁻¹</span></div>
              <div><span class="text-slate-500 block">E_a</span><span class="text-cyan-300">${(y.ea / 1000).toFixed(0)} kJ</span></div>
              <div><span class="text-slate-500 block">X_max</span><span class="text-amber-300">${y.xMax} g/L</span></div>
            </div>
          </div>
          <button data-select-yeast="${y.id}" class="select-yeast-btn w-full py-1.5 rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 text-xs font-semibold hover:bg-cyan-500/25 transition">
            Usar esta cepa
          </button>
        </div>
      `).join('');
    }

    function switchTab(tabName) {
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
      document.getElementById(`tab-${tabName}`).classList.remove('hidden');

      document.querySelectorAll('.nav-btn').forEach(b => {
        if (b.dataset.tab === tabName) {
          b.classList.add('tab-active');
          b.classList.remove('text-slate-300');
        } else {
          b.classList.remove('tab-active');
          b.classList.add('text-slate-300');
        }
      });

      if (tabName === 'map') {
        setTimeout(() => {
          initMap();
          if (mapInstance) mapInstance.invalidateSize();
        }, 60);
      }
    }

    function syncInputsFromState() {
      document.getElementById('select-recipe').value = state.recipeId;
      document.getElementById('select-yeast').value = state.yeastId;
      document.getElementById('input-temp').value = state.temp;
      document.getElementById('input-alt').value = state.alt;
      document.getElementById('input-og').value = state.og;
      document.getElementById('input-att').value = state.att;
      document.getElementById('input-pitch').value = state.pitch;
      document.getElementById('input-nutr').value = state.nutr;
      document.getElementById('input-dt').value = state.dt;
    }

    function bindEvents() {
      document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
      });

      const sliderMap = [
        ['input-temp', 'temp', parseFloat],
        ['input-alt', 'alt', parseInt],
        ['input-og', 'og', parseFloat],
        ['input-att', 'att', parseInt],
        ['input-pitch', 'pitch', parseFloat],
        ['input-nutr', 'nutr', parseFloat],
        ['input-dt', 'dt', parseFloat]
      ];
      sliderMap.forEach(([id, key, parser]) => {
        document.getElementById(id).addEventListener('input', (e) => {
          state[key] = parser(e.target.value);
          updateUI();
        });
      });

      document.getElementById('select-recipe').addEventListener('change', (e) => {
        const rec = RECIPES.find(r => r.id === e.target.value);
        if (!rec) return;
        state.recipeId = rec.id;
        state.yeastId = rec.yeastId;
        state.og = rec.og;
        state.att = rec.att;
        state.temp = rec.temp;
        state.pitch = rec.pitch;
        state.nutr = rec.nutr;
        syncInputsFromState();
        updateUI();
      });

      document.getElementById('select-yeast').addEventListener('change', (e) => {
        state.yeastId = e.target.value;
        updateUI();
      });

      document.getElementById('btn-reset').addEventListener('click', () => {
        Object.assign(state, {
          yeastId: 'us05', recipeId: 'apa', temp: 18.0, alt: 3640,
          og: 1.055, att: 78, pitch: 1.0, nutr: 1.0, dt: 0.2
        });
        syncInputsFromState();
        updateUI();
      });

      document.getElementById('toggle-euler').addEventListener('click', (e) => {
        state.showEuler = !state.showEuler;
        e.target.textContent = state.showEuler ? 'Ocultar Euler' : 'Comparar Euler';
        updateUI();
      });

      document.querySelectorAll('.root-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.activeRootTab = btn.dataset.rootMethod;
          document.querySelectorAll('.root-tab-btn').forEach(b => {
            b.className = b === btn
              ? 'root-tab-btn px-2.5 py-1 rounded-lg text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
              : 'root-tab-btn px-2.5 py-1 rounded-lg text-xs font-medium bg-lab-panel text-slate-300 border border-lab-border';
          });
          if (lastSim && lastSim.roots) renderRootIterTable(lastSim.roots[state.activeRootTab]);
        });
      });

      document.getElementById('btn-solve-isa').addEventListener('click', runIsaInverse);

      document.getElementById('city-search-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const q = document.getElementById('city-search-input').value.trim();
        if (!q) return;
        document.getElementById('map-loc-status').textContent = 'Buscando ciudad...';
        try {
          const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&language=es`);
          const data = await res.json();
          if (data.results && data.results.length) {
            const c = data.results[0];
            await fetchLocationClimate(c.latitude, c.longitude, `${c.name}${c.country ? ', ' + c.country : ''}`);
          } else {
            document.getElementById('map-loc-status').textContent = 'Ciudad no encontrada';
          }
        } catch (_) {
          document.getElementById('map-loc-status').textContent = 'Error de búsqueda';
        }
      });

      document.getElementById('preset-cities').addEventListener('click', (e) => {
        const btn = e.target.closest('.city-btn');
        if (!btn) return;
        const c = PRESET_CITIES[parseInt(btn.dataset.cityIdx, 10)];
        if (mapMarker && mapInstance) {
          mapMarker.setLatLng([c.lat, c.lon]);
          mapInstance.setView([c.lat, c.lon], 8);
        }
        updateMapReadout(c.name, c.alt, c.temp, 'Preajustado');
      });

      document.getElementById('btn-apply-location').addEventListener('click', () => {
        syncInputsFromState();
        updateUI();
        switchTab('simulator');
      });

      document.getElementById('yeast-filters').addEventListener('click', (e) => {
        const btn = e.target.closest('.yeast-filter-btn');
        if (!btn) return;
        state.yeastFilter = btn.dataset.cat;
        renderCatalogs();
      });

      document.getElementById('yeast-cards').addEventListener('click', (e) => {
        const btn = e.target.closest('.select-yeast-btn');
        if (!btn) return;
        state.yeastId = btn.dataset.selectYeast;
        syncInputsFromState();
        updateUI();
        switchTab('simulator');
      });

      document.getElementById('recipe-cards').addEventListener('click', (e) => {
        const btn = e.target.closest('.load-recipe-btn');
        if (!btn) return;
        const rec = RECIPES.find(r => r.id === btn.dataset.loadRecipe);
        if (!rec) return;
        state.recipeId = rec.id;
        state.yeastId = rec.yeastId;
        state.og = rec.og;
        state.att = rec.att;
        state.temp = rec.temp;
        state.pitch = rec.pitch;
        state.nutr = rec.nutr;
        syncInputsFromState();
        updateUI();
        switchTab('simulator');
      });
    }

    // =========================================================================
    // 8. INIT
    // =========================================================================
    window.addEventListener('DOMContentLoaded', () => {
      if (typeof lucide !== 'undefined') lucide.createIcons();
      renderCatalogs();
      bindEvents();
      syncInputsFromState();
      renderFormulas();
      runIsaInverse();
      updateUI();
    });