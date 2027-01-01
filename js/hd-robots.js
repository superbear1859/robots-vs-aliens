// Robots vs Aliens — HD Futuristic Style: All 30 Defender Robots (IDs 0–29)
// Pure layered Canvas 2D renderer — sleek white-titanium, gunmetal & glowing visor faction.
// Each robot draws centered at (0, 0) at scale s (1.0 = grid cell 100x100).

(function (global) {
    'use strict';

    const INK = '#111827';

    function ink(ctx, w) {
        ctx.strokeStyle = INK;
        ctx.lineWidth = w || 2.3;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
    }

    function shadow(ctx, x, y, rx, ry, alpha) {
        ctx.save();
        ctx.fillStyle = 'rgba(6, 12, 22, ' + (alpha == null ? 0.34 : alpha) + ')';
        ctx.beginPath();
        ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    function glint(ctx, x, y, rx, ry, rot, alpha) {
        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, ' + (alpha == null ? 0.5 : alpha) + ')';
        ctx.beginPath();
        ctx.ellipse(x, y, rx, ry, rot || -0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    // Reusable sleek rail-blaster barrel pointing RIGHT
    function drawRailBarrel(ctx, x, y, scale, accentColor, recoil) {
        ctx.save();
        ctx.translate(x - (recoil || 0) * 4, y);
        ctx.scale(scale, scale);
        ink(ctx, 2.2);
        ctx.fillStyle = '#334155';
        ctx.beginPath(); ctx.roundRect(-6, -5, 20, 10, 3); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath(); ctx.roundRect(8, -6, 17, 4.5, 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(8, 1.5, 17, 4, 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = accentColor;
        ctx.fillRect(9, -1.2, 16, 2.4);
        if (recoil > 0.25) {
            ctx.fillStyle = 'rgba(224, 242, 254, 0.85)';
            ctx.beginPath();
            ctx.moveTo(26, 0);
            ctx.lineTo(26 + 15 * recoil, -6 * recoil);
            ctx.lineTo(26 + 10 * recoil, 0);
            ctx.lineTo(26 + 15 * recoil, 6 * recoil);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
    }

    // Reusable titanium trooper torso + helmet base
    function drawTrooperChassis(ctx, opts) {
        const primary = opts.primary || '#f8fafc';
        const mid = opts.mid || '#cbd5e1';
        const dark = opts.dark || '#64748b';
        const visor = opts.visor || '#38bdf8';
        const accent = opts.accent || '#0ea5e9';
        const crest = opts.crest || null;

        // Legs
        ctx.fillStyle = '#475569';
        ctx.beginPath(); ctx.roundRect(-14, 13, 10, 14, 3); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(3, 13, 10, 14, 3); ctx.fill(); ctx.stroke();
        ctx.fillStyle = mid;
        ctx.beginPath(); ctx.roundRect(-16, 22, 14, 9, 4); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(2, 22, 15, 9, 4); ctx.fill(); ctx.stroke();

        // Torso
        const cg = ctx.createLinearGradient(-14, -5, 15, 17);
        cg.addColorStop(0, primary);
        cg.addColorStop(0.6, mid);
        cg.addColorStop(1, dark);
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.moveTo(-14, -4); ctx.lineTo(14, -4); ctx.lineTo(12, 16); ctx.lineTo(-12, 16);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Chest core vent
        ctx.fillStyle = accent;
        ctx.beginPath(); ctx.roundRect(-6, 1, 13, 5, 2); ctx.fill();

        // Antenna / crest
        if (crest === 'fin') {
            ctx.fillStyle = accent;
            ctx.beginPath(); ctx.moveTo(-6, -29); ctx.lineTo(2, -39); ctx.lineTo(8, -29); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (crest === 'tri') {
            ctx.fillStyle = accent;
            ctx.beginPath(); ctx.moveTo(-12, -28); ctx.lineTo(-8, -36); ctx.lineTo(-3, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(2, -28); ctx.lineTo(6, -37); ctx.lineTo(11, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (crest === 'ice') {
            ctx.fillStyle = '#7dd3fc';
            ctx.beginPath(); ctx.moveTo(-5, -29); ctx.lineTo(1, -38); ctx.lineTo(7, -29); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else {
            ctx.fillStyle = '#94a3b8';
            ctx.beginPath(); ctx.moveTo(-10, -24); ctx.lineTo(-16, -35); ctx.lineTo(-6, -26); ctx.closePath(); ctx.fill(); ctx.stroke();
        }

        // Sleek Helmet
        const hg = ctx.createLinearGradient(-15, -31, 15, -4);
        hg.addColorStop(0, primary);
        hg.addColorStop(0.55, mid);
        hg.addColorStop(1, dark);
        ctx.fillStyle = hg;
        ctx.beginPath(); ctx.roundRect(-16, -30, 32, 26, 10); ctx.fill(); ctx.stroke();
        glint(ctx, -6, -25, 6, 2, -0.2, 0.65);

        // Tactical Visor
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.roundRect(-6, -23, 21, 11, 4); ctx.fill(); ctx.stroke();
        ctx.fillStyle = visor;
        ctx.beginPath(); ctx.roundRect(-3, -21, 16, 7, 2.5); ctx.fill();
        glint(ctx, 1, -19.5, 4.5, 1.1, 0, 0.75);

        // Shoulder pauldron
        ctx.fillStyle = mid;
        ctx.beginPath(); ctx.arc(-6, 3, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Reusable Fusion Battery Cylinder (used by ID 0 and ID 28)
    function drawFusionCore(ctx, x, y, sc, t, surge) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(sc, sc);
        ink(ctx, 2.3);
        const pulse = 0.8 + Math.sin(t * 0.14) * 0.2;

        // Tripod alloy pedestal
        const bg = ctx.createLinearGradient(-22, 16, 22, 30);
        bg.addColorStop(0, '#94a3b8');
        bg.addColorStop(1, '#334155');
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.moveTo(-22, 29); ctx.lineTo(-16, 15); ctx.lineTo(16, 15); ctx.lineTo(22, 29); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = surge ? '#ffffff' : '#f59e0b';
        ctx.beginPath(); ctx.roundRect(-13, 22, 7, 4, 2); ctx.roundRect(6, 22, 7, 4, 2); ctx.fill();

        // Back orbiting plasma ring
        ctx.save();
        ctx.strokeStyle = surge ? 'rgba(255, 255, 255, 0.8)' : 'rgba(251, 191, 36, ' + (0.55 * pulse).toFixed(2) + ')';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.ellipse(0, -1, 28, 8.5, Math.sin(t * 0.05) * 0.18, Math.PI, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Plasma cylinder
        const cg = ctx.createRadialGradient(0, -2, 3, 0, -2, 21);
        cg.addColorStop(0, '#ffffff');
        cg.addColorStop(0.38, surge ? '#fef9c3' : '#fde047');
        cg.addColorStop(0.75, '#f59e0b');
        cg.addColorStop(1, '#92400e');
        ctx.fillStyle = cg;
        ctx.beginPath(); ctx.roundRect(-14, -23, 28, 40, 5); ctx.fill(); ctx.stroke();

        // Titanium vertical struts
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath(); ctx.roundRect(-17, -22, 5, 38, 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(12, -22, 5, 38, 2); ctx.fill(); ctx.stroke();

        // Bolt glyph
        ctx.fillStyle = '#fffbeb';
        ctx.beginPath();
        ctx.moveTo(2, -13); ctx.lineTo(-5.5, 0); ctx.lineTo(0, 0); ctx.lineTo(-3, 12); ctx.lineTo(6, -2); ctx.lineTo(0, -2);
        ctx.closePath(); ctx.fill();
        glint(ctx, -7, -11, 2.2, 10, 0, 0.55);

        // Top emitter cap
        const cap = ctx.createLinearGradient(-17, -32, 17, -20);
        cap.addColorStop(0, '#e2e8f0');
        cap.addColorStop(1, '#475569');
        ctx.fillStyle = cap;
        ctx.beginPath(); ctx.roundRect(-17, -31, 34, 10, 4); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fde047';
        ctx.beginPath(); ctx.roundRect(-8, -35, 16, 5, 2); ctx.fill(); ctx.stroke();

        // Front orbiting energy ring + node
        ctx.save();
        const tilt = Math.sin(t * 0.05) * 0.18;
        ctx.strokeStyle = surge ? '#ffffff' : '#fde047';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.ellipse(0, -1, 28, 8.5, tilt, 0, Math.PI);
        ctx.stroke();
        const ang = (t * 0.09) % (Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(Math.cos(ang) * 28, -1 + Math.sin(ang) * 8.5, 3, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        ctx.restore();
    }

    // Reusable Aegis Shield Mech (ID 2 = Shield Bot, ID 11 = Mega Shield)
    function drawShieldMech(ctx, isMega, t, hpRatio, isCard) {
        const breathe = Math.sin(t * 0.08) * 1.4;
        if (!isCard) shadow(ctx, 4, 35, isMega ? 34 : 30, 8);
        ctx.translate(0, -breathe);

        const stage = hpRatio <= 0.3 ? 2 : (hpRatio <= 0.65 ? 1 : 0);

        // Legs
        ctx.fillStyle = isMega ? '#1e3a5f' : '#475569';
        ctx.beginPath(); ctx.roundRect(-20, 14, 13, 18, 4); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(-2, 14, 13, 18, 4); ctx.fill(); ctx.stroke();
        ctx.fillStyle = isMega ? '#93c5fd' : '#cbd5e1';
        ctx.beginPath(); ctx.roundRect(-22, 24, 16, 9, 3); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(-3, 24, 16, 9, 3); ctx.fill(); ctx.stroke();

        // Heavy Chassis
        const bg = ctx.createLinearGradient(-22, -16, 16, 18);
        bg.addColorStop(0, isMega ? '#dbeafe' : '#f1f5f9');
        bg.addColorStop(0.55, isMega ? '#60a5fa' : '#94a3b8');
        bg.addColorStop(1, isMega ? '#1e3a8a' : '#475569');
        ctx.fillStyle = bg;
        ctx.beginPath(); ctx.roundRect(-23, -13, 35, 31, 8); ctx.fill(); ctx.stroke();

        // Pauldrons
        ctx.fillStyle = isMega ? '#3b82f6' : '#cbd5e1';
        ctx.beginPath(); ctx.roundRect(-28, -15, 13, 17, 5); ctx.fill(); ctx.stroke();
        if (isMega) {
            // Twin shoulder projector pods
            ctx.fillStyle = '#e0f2fe';
            ctx.beginPath(); ctx.roundRect(-26, -24, 10, 9, 3); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#38bdf8';
            ctx.beginPath(); ctx.arc(-21, -20, 3, 0, Math.PI * 2); ctx.fill();
        }

        // Helmet
        ctx.fillStyle = isMega ? '#bfdbfe' : '#e2e8f0';
        ctx.beginPath(); ctx.roundRect(-16, -31, 24, 20, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.roundRect(-8, -25, 15, 8, 3); ctx.fill(); ctx.stroke();
        ctx.fillStyle = stage === 2 ? '#f87171' : (stage === 1 ? '#fbbf24' : '#38bdf8');
        ctx.fillRect(-5, -22.5, 10, 3.5);

        // Forearm shield emitter
        ctx.fillStyle = '#334155';
        ctx.beginPath(); ctx.roundRect(6, -3, 12, 11, 3); ctx.fill(); ctx.stroke();

        // Holographic Hex Barrier
        const shCol = stage === 2 ? [239, 68, 68] : (stage === 1 ? [245, 158, 11] : (isMega ? [96, 165, 250] : [56, 189, 248]));
        const flicker = stage === 2 ? (0.55 + Math.sin(t * 0.7) * 0.35) : (0.84 + Math.sin(t * 0.14) * 0.1);

        ctx.save();
        ctx.globalAlpha = flicker;
        if (isMega) {
            // Outer energy forcefield dome aura
            ctx.strokeStyle = 'rgba(' + shCol[0] + ',' + shCol[1] + ',' + shCol[2] + ', 0.45)';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.ellipse(6, 0, 36, 38, 0, -Math.PI * 0.55, Math.PI * 0.55);
            ctx.stroke();
        }
        const sg = ctx.createLinearGradient(14, -32, 37, 32);
        sg.addColorStop(0, 'rgba(' + shCol[0] + ',' + shCol[1] + ',' + shCol[2] + ', 0.62)');
        sg.addColorStop(0.5, 'rgba(' + shCol[0] + ',' + shCol[1] + ',' + shCol[2] + ', 0.25)');
        sg.addColorStop(1, 'rgba(' + shCol[0] + ',' + shCol[1] + ',' + shCol[2] + ', 0.68)');
        ctx.fillStyle = sg;
        ctx.strokeStyle = 'rgb(' + shCol[0] + ',' + shCol[1] + ',' + shCol[2] + ')';
        ctx.lineWidth = isMega ? 3.2 : 2.6;
        const pad = isMega ? 3 : 0;
        ctx.beginPath();
        ctx.moveTo(22, -31 - pad); ctx.lineTo(35 + pad, -18 - pad); ctx.lineTo(35 + pad, 16 + pad);
        ctx.lineTo(22, 31 + pad); ctx.lineTo(13, 17 + pad); ctx.lineTo(13, -17 - pad);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Internal hex grid lines
        ctx.strokeStyle = 'rgba(255,255,255,0.42)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(15, -9); ctx.lineTo(33 + pad, -9);
        ctx.moveTo(15, 9); ctx.lineTo(33 + pad, 9);
        ctx.moveTo(24, -27 - pad); ctx.lineTo(24, 27 + pad);
        ctx.stroke();

        if (isMega) {
            // Central crystal diamond emblem
            ctx.fillStyle = '#e0f2fe';
            ctx.beginPath();
            ctx.moveTo(24, -7); ctx.lineTo(30, 0); ctx.lineTo(24, 7); ctx.lineTo(18, 0); ctx.closePath();
            ctx.fill();
        }

        if (stage >= 1) {
            ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(28, -14); ctx.lineTo(21, -3); ctx.lineTo(27, 4); ctx.stroke();
        }
        if (stage >= 2) {
            ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(16, -12); ctx.lineTo(24, 0); ctx.lineTo(18, 14);
            ctx.moveTo(24, 0); ctx.lineTo(33, 9);
            ctx.stroke();
        }
        ctx.restore();
    }

    // Reusable Howitzer Cannon (ID 25 = Cannon Bot, ID 26 = Freeze Cannon)
    function drawHowitzer(ctx, isFreeze, t, isCard) {
        if (!isCard) shadow(ctx, 0, 32, 30, 8);
        const trim = isFreeze ? '#38bdf8' : '#f59e0b';
        const bodyLight = isFreeze ? '#bae6fd' : '#94a3b8';
        const bodyDark = isFreeze ? '#0c4a6e' : '#1e293b';

        // Armored Tripod Mount
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.moveTo(-28, 28); ctx.lineTo(-18, 6); ctx.lineTo(18, 6); ctx.lineTo(28, 28); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = bodyLight;
        ctx.beginPath(); ctx.roundRect(-20, 4, 40, 12, 4); ctx.fill(); ctx.stroke();

        // Heavy Mortar Barrel tilted upward-right
        ctx.save();
        ctx.translate(-4, 6);
        ctx.rotate(-Math.PI * 0.34);
        const bg = ctx.createLinearGradient(0, -14, 0, 14);
        bg.addColorStop(0, bodyLight);
        bg.addColorStop(0.5, bodyDark);
        bg.addColorStop(1, '#0f172a');
        ctx.fillStyle = bg;
        ctx.beginPath(); ctx.roundRect(-10, -13, 44, 26, 5); ctx.fill(); ctx.stroke();

        // Barrel reinforcement bands
        ctx.fillStyle = isFreeze ? '#e0f2fe' : '#64748b';
        ctx.beginPath(); ctx.roundRect(6, -15, 6, 30, 2); ctx.roundRect(22, -15, 6, 30, 2); ctx.fill(); ctx.stroke();

        // Barrel muzzle bore
        ctx.fillStyle = isFreeze ? '#e0f2fe' : '#020617';
        ctx.beginPath(); ctx.ellipse(34, 0, 5.5, 11.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (isFreeze) {
            ctx.fillStyle = '#38bdf8';
            ctx.beginPath(); ctx.ellipse(34, 0, 3, 7, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();

        // Side energy reservoir + status indicator
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(-9, 12, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        const pulse = 0.75 + Math.sin(t * 0.14) * 0.25;
        ctx.fillStyle = trim;
        ctx.globalAlpha = pulse;
        ctx.beginPath(); ctx.arc(-9, 12, 4.8, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
    }

    const drawMap = {
        // 0: Battery Bot — Fusion Core Generator
        0: function (ctx, opts) {
            const t = opts.frame || 0;
            const surge = !opts.isCard && opts.timer != null && (400 - (opts.timer % 400)) < 60;
            if (!opts.isCard) shadow(ctx, 0, 32, 26, 7.5, 0.36);
            drawFusionCore(ctx, 0, 0, 1.0, t, surge);
        },

        // 1: Blaster Bot — Sleek White-Titanium Pulse Trooper
        1: function (ctx, opts) {
            const t = opts.frame || 0;
            const recoil = opts.recoil || 0;
            const breathe = Math.sin(t * 0.1) * 1.5;
            if (!opts.isCard) shadow(ctx, 0, 34, 24, 7);
            ctx.translate(-recoil * 5, -breathe);
            drawTrooperChassis(ctx, { visor: '#38bdf8', accent: '#0ea5e9' });
            drawRailBarrel(ctx, 6, 6, 1.0, '#38bdf8', recoil);
        },

        // 2: Shield Bot — Heavy Titanium Aegis Mech
        2: function (ctx, opts) {
            drawShieldMech(ctx, false, opts.frame || 0, opts.hpRatio != null ? opts.hpRatio : 1, opts.isCard);
        },

        // 3: Plasma Bot — Heavy Violet Plasma Artillery Mech
        3: function (ctx, opts) {
            const t = opts.frame || 0;
            const recoil = opts.recoil || 0;
            const breathe = Math.sin(t * 0.09) * 1.5;
            if (!opts.isCard) shadow(ctx, 0, 34, 26, 7.5);
            ctx.translate(-recoil * 6, -breathe);
            drawTrooperChassis(ctx, {
                primary: '#f3e8ff', mid: '#c084fc', dark: '#581c87',
                visor: '#e879f9', accent: '#a855f7', crest: 'fin'
            });
            // Heavy wide-bore plasma accelerator cannon
            ctx.save();
            ctx.translate(4 - recoil * 4, 6);
            ctx.fillStyle = '#3b0764';
            ctx.beginPath(); ctx.roundRect(-8, -8, 22, 17, 4); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#e2e8f0';
            ctx.beginPath(); ctx.roundRect(10, -9, 19, 6, 2); ctx.roundRect(10, 3, 19, 6, 2); ctx.fill(); ctx.stroke();
            // Pulsing plasma orb in accelerator
            const p = 0.8 + Math.sin(t * 0.2) * 0.2;
            ctx.fillStyle = '#c084fc';
            ctx.beginPath(); ctx.arc(16, 0, 6 * p, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(16, 0, 2.8 * p, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
        },

        // 4: Bomb Bot — Crimson Thermal Charge Drone
        4: function (ctx, opts) {
            const t = opts.frame || 0;
            const prog = opts.isCard ? 0.2 : Math.min(1, (opts.timer || 0) / 45);
            const swell = 1 + prog * 0.22;
            if (!opts.isCard) shadow(ctx, 0, 30, 24 * swell, 7);
            ctx.scale(swell, swell);

            // Tripod legs
            ctx.fillStyle = '#475569';
            ctx.beginPath(); ctx.moveTo(-18, 24); ctx.lineTo(-9, 10); ctx.lineTo(-3, 14); ctx.lineTo(-10, 26); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(18, 24); ctx.lineTo(9, 10); ctx.lineTo(3, 14); ctx.lineTo(10, 26); ctx.closePath(); ctx.fill(); ctx.stroke();

            // Armored spherical thermal core
            const sg = ctx.createRadialGradient(-7, -7, 3, 0, 0, 24);
            sg.addColorStop(0, '#475569');
            sg.addColorStop(0.55, '#1e293b');
            sg.addColorStop(1, '#0f172a');
            ctx.fillStyle = sg;
            ctx.beginPath(); ctx.arc(0, 2, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

            // Crimson danger ring & glowing core
            const flash = 0.65 + Math.abs(Math.sin(t * (0.2 + prog * 0.5))) * 0.35;
            ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(0, 2, 13, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = 'rgba(239, 68, 68, ' + flash.toFixed(2) + ')';
            ctx.beginPath(); ctx.arc(0, 2, 8.5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fef08a';
            ctx.beginPath(); ctx.arc(0, 2, 4, 0, Math.PI * 2); ctx.fill();

            // Top plasma igniter coil + spark
            ink(ctx, 2.2);
            ctx.fillStyle = '#94a3b8';
            ctx.beginPath(); ctx.roundRect(-6, -24, 12, 7, 2); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = '#f97316'; ctx.lineWidth = 2.6;
            ctx.beginPath(); ctx.moveTo(0, -24); ctx.quadraticCurveTo(8, -32, 14, -27); ctx.stroke();
            ctx.fillStyle = '#fef08a';
            ctx.beginPath(); ctx.arc(14, -27, 4 + Math.sin(t * 0.6) * 1.5, 0, Math.PI * 2); ctx.fill();
        },

        // 5: Mine Bot — Proximity Landmine Pod
        5: function (ctx, opts) {
            const t = opts.frame || 0;
            const armed = opts.isCard ? true : !!opts.armed;
            if (!opts.isCard) shadow(ctx, 0, 22, 26, 8, armed ? 0.35 : 0.2);

            if (!armed) ctx.globalAlpha = 0.55 + Math.abs(Math.sin(t * 0.08)) * 0.35;

            // Low-profile octagonal base
            const bg = ctx.createLinearGradient(0, -4, 0, 22);
            bg.addColorStop(0, '#64748b');
            bg.addColorStop(1, '#1e293b');
            ctx.fillStyle = bg;
            ctx.beginPath(); ctx.ellipse(0, 12, 25, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

            // 4 Orange hazard prongs
            ctx.fillStyle = '#f97316';
            const prongs = [[-22, 8], [22, 8], [-14, 18], [14, 18]];
            for (let i = 0; i < prongs.length; i++) {
                ctx.beginPath(); ctx.arc(prongs[i][0], prongs[i][1], 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            }

            // Sensor dome (pops up higher when armed!)
            const lift = armed ? 0 : 7;
            ctx.fillStyle = '#334155';
            ctx.beginPath(); ctx.arc(0, 6 + lift, 14, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();

            // Glowing laser beacon antenna
            if (armed) {
                ctx.strokeStyle = INK; ctx.lineWidth = 2.5;
                ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(0, -18); ctx.stroke();
                const blink = 0.55 + Math.abs(Math.sin(t * 0.16)) * 0.45;
                ctx.fillStyle = 'rgba(249, 115, 22, ' + blink.toFixed(2) + ')';
                ctx.beginPath(); ctx.arc(0, -19, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#fef08a';
                ctx.beginPath(); ctx.arc(0, -19, 2.8, 0, Math.PI * 2); ctx.fill();
            } else {
                ctx.fillStyle = '#94a3b8';
                ctx.beginPath(); ctx.arc(0, 6, 4.5, 0, Math.PI * 2); ctx.fill();
            }
        },

        // 6: Dig Tool — Titanium Plasma Salvage Claw
        6: function (ctx) {
            ctx.rotate(-0.35);
            // Ergonomic handle
            const hg = ctx.createLinearGradient(-5, 0, 5, 26);
            hg.addColorStop(0, '#94a3b8');
            hg.addColorStop(1, '#334155');
            ctx.fillStyle = hg;
            ctx.beginPath(); ctx.roundRect(-5, 0, 10, 26, 4); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#38bdf8';
            ctx.fillRect(-2.5, 6, 5, 13);

            // Salvage claw head
            ctx.fillStyle = '#e2e8f0';
            ctx.beginPath();
            ctx.moveTo(-16, -20); ctx.lineTo(-7, -26); ctx.lineTo(-5, -10);
            ctx.lineTo(5, -10); ctx.lineTo(7, -26); ctx.lineTo(16, -20);
            ctx.lineTo(14, 2); ctx.lineTo(-14, 2);
            ctx.closePath();
            ctx.fill(); ctx.stroke();

            // Glowing plasma extraction arc between prongs
            ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.moveTo(-8, -19); ctx.lineTo(0, -14); ctx.lineTo(8, -19); ctx.stroke();
        },

        // 7: Spike Bot — Armored Emerald Plasma Floor Trap
        7: function (ctx, opts) {
            const ext = opts.isCard ? 0.9 : (opts.spikeExt != null ? opts.spikeExt : 0);
            const yBase = opts.isCard ? 16 : 28;

            // Recessed floor pad
            const pg = ctx.createLinearGradient(-34, yBase - 8, 34, yBase + 10);
            pg.addColorStop(0, '#475569');
            pg.addColorStop(1, '#1e293b');
            ctx.fillStyle = pg;
            ctx.beginPath(); ctx.roundRect(-34, yBase - 8, 68, 16, 4); ctx.fill(); ctx.stroke();
            // Emerald hazard trim
            ctx.fillStyle = '#10b981';
            ctx.fillRect(-30, yBase + 2, 60, 3);

            // 4 sharp plasma-edged spikes shooting upward
            if (ext > 0.02) {
                const h = 32 * ext;
                for (let i = 0; i < 4; i++) {
                    const sx = -22 + i * 14.6;
                    ctx.fillStyle = '#10b981';
                    ctx.beginPath();
                    ctx.moveTo(sx - 6, yBase - 6); ctx.lineTo(sx, yBase - 6 - h); ctx.lineTo(sx + 6, yBase - 6);
                    ctx.closePath();
                    ctx.fill(); ctx.stroke();
                    ctx.fillStyle = '#a7f3d0';
                    ctx.beginPath();
                    ctx.moveTo(sx - 2, yBase - 6); ctx.lineTo(sx, yBase - 6 - h * 0.85); ctx.lineTo(sx + 1, yBase - 6);
                    ctx.closePath();
                    ctx.fill();
                }
            }
        },

        // 8: Mega Spike — Reinforced Cryo-Titanium 5-Blade Floor Array
        8: function (ctx, opts) {
            const ext = opts.isCard ? 0.95 : (opts.spikeExt != null ? opts.spikeExt : 0);
            const yBase = opts.isCard ? 18 : 28;

            const pg = ctx.createLinearGradient(-36, yBase - 10, 36, yBase + 10);
            pg.addColorStop(0, '#64748b');
            pg.addColorStop(1, '#0f172a');
            ctx.fillStyle = pg;
            ctx.beginPath(); ctx.roundRect(-37, yBase - 10, 74, 18, 4); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#22d3ee';
            ctx.fillRect(-33, yBase + 2, 66, 3.5);

            if (ext > 0.02) {
                for (let i = 0; i < 5; i++) {
                    const sx = -26 + i * 13;
                    const h = (i === 2 ? 46 : (i === 1 || i === 3 ? 40 : 34)) * ext;
                    ctx.fillStyle = '#06b6d4';
                    ctx.beginPath();
                    ctx.moveTo(sx - 6.5, yBase - 7); ctx.lineTo(sx, yBase - 7 - h); ctx.lineTo(sx + 6.5, yBase - 7);
                    ctx.closePath();
                    ctx.fill(); ctx.stroke();
                    ctx.fillStyle = '#ecfeff';
                    ctx.beginPath();
                    ctx.moveTo(sx - 2.2, yBase - 7); ctx.lineTo(sx, yBase - 7 - h * 0.88); ctx.lineTo(sx + 1.5, yBase - 7);
                    ctx.closePath();
                    ctx.fill();
                }
            }
        },

        // 9: Double Bot — Twin-Barrel Tactical Pulse Mech
        9: function (ctx, opts) {
            const t = opts.frame || 0;
            const recoil = opts.recoil || 0;
            const big = !!opts.isBigDouble;
            const breathe = Math.sin(t * 0.1) * 1.5;
            if (!opts.isCard) shadow(ctx, 0, 34, 25, 7);
            ctx.translate(-recoil * 5.5, -breathe);

            drawTrooperChassis(ctx, {
                primary: big ? '#fee2e2' : '#e0f2fe',
                mid: big ? '#f87171' : '#7dd3fc',
                dark: big ? '#991b1b' : '#0369a1',
                visor: big ? '#fef08a' : '#38bdf8',
                accent: big ? '#ef4444' : '#0284c7',
                crest: 'fin'
            });

            if (big) {
                drawRailBarrel(ctx, 6, 5, 1.35, '#ef4444', recoil);
            } else {
                drawRailBarrel(ctx, 6, -1, 0.85, '#0ea5e9', recoil);
                drawRailBarrel(ctx, 6, 11, 0.85, '#0ea5e9', recoil);
            }
        },

        // 10: Triple Bot — Tri-Vector Tactical Turret Mech
        10: function (ctx, opts) {
            const t = opts.frame || 0;
            const recoil = opts.recoil || 0;
            const breathe = Math.sin(t * 0.1) * 1.4;
            if (!opts.isCard) shadow(ctx, 0, 34, 27, 7.5);
            ctx.translate(-recoil * 4.5, -breathe);

            drawTrooperChassis(ctx, {
                primary: '#eef2ff', mid: '#a5b4fc', dark: '#3730a3',
                visor: '#818cf8', accent: '#6366f1', crest: 'tri'
            });

            // 3 Fanned Indigo Rail-Barrels (upper, mid, lower lanes)
            ctx.save(); ctx.translate(6, -5); ctx.rotate(-0.22); drawRailBarrel(ctx, 0, 0, 0.72, '#818cf8', recoil); ctx.restore();
            drawRailBarrel(ctx, 7, 5, 0.78, '#818cf8', recoil);
            ctx.save(); ctx.translate(6, 15); ctx.rotate(0.22); drawRailBarrel(ctx, 0, 0, 0.72, '#818cf8', recoil); ctx.restore();
        },

        // 11: Mega Shield — Titan-Class Aegis Fortress Mech
        11: function (ctx, opts) {
            drawShieldMech(ctx, true, opts.frame || 0, opts.hpRatio != null ? opts.hpRatio : 1, opts.isCard);
        },

        // 12: Smash Bot — Crimson Hydraulic Kinetic Pile-Driver Mech
        12: function (ctx, opts) {
            const t = opts.frame || 0;
            const jumping = opts.squashState === 'jumping';
            if (!opts.isCard && !jumping) shadow(ctx, 0, 33, 28, 8);

            // Booster jets while leaping!
            if (jumping) {
                const fl = 14 + Math.sin(t * 0.9) * 6;
                ctx.fillStyle = '#f97316';
                ctx.beginPath(); ctx.moveTo(-14, 24); ctx.lineTo(-9, 26 + fl); ctx.lineTo(-4, 24); ctx.closePath(); ctx.fill();
                ctx.beginPath(); ctx.moveTo(4, 24); ctx.lineTo(9, 26 + fl); ctx.lineTo(14, 24); ctx.closePath(); ctx.fill();
            }

            // Squat hydraulic slam legs
            ctx.fillStyle = '#475569';
            ctx.beginPath(); ctx.roundRect(-20, 14, 14, 15, 4); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.roundRect(6, 14, 14, 15, 4); ctx.fill(); ctx.stroke();

            // Massive crimson kinetic anvil head/chassis
            const hg = ctx.createLinearGradient(-24, -26, 24, 18);
            hg.addColorStop(0, '#fda4af');
            hg.addColorStop(0.4, '#e11d48');
            hg.addColorStop(1, '#881337');
            ctx.fillStyle = hg;
            ctx.beginPath();
            ctx.moveTo(-25, -18); ctx.lineTo(-16, -28); ctx.lineTo(16, -28); ctx.lineTo(25, -18);
            ctx.lineTo(22, 16); ctx.lineTo(-22, 16);
            ctx.closePath();
            ctx.fill(); ctx.stroke();

            // Hydraulic shock pistons on sides
            ctx.fillStyle = '#cbd5e1';
            ctx.beginPath(); ctx.roundRect(-29, -10, 7, 22, 2); ctx.roundRect(22, -10, 7, 22, 2); ctx.fill(); ctx.stroke();

            // Fierce narrow glowing visor slit
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.roundRect(-14, -14, 28, 10, 3); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#fef08a';
            ctx.beginPath();
            ctx.moveTo(-11, -12); ctx.lineTo(-1, -8); ctx.lineTo(-11, -6); ctx.closePath();
            ctx.moveTo(11, -12); ctx.lineTo(1, -8); ctx.lineTo(11, -6); ctx.closePath();
            ctx.fill();

            // Impact chevron stripes on lower slam plate
            ctx.fillStyle = '#fda4af';
            ctx.fillRect(-14, 4, 28, 4);
            ctx.fillRect(-9, 10, 18, 3);
        },

        // 13: Multi Bot — Modular 1x–5x Micro-Turret Array
        13: function (ctx, opts) {
            const t = opts.frame || 0;
            const recoil = opts.recoil || 0;
            const big = !!opts.isBigDouble;
            const count = Math.max(1, Math.min(5, opts.multiCount || 1));
            const hover = Math.sin(t * 0.12) * 2;
            if (!opts.isCard) shadow(ctx, 0, 33, 27, 7.5);
            ctx.translate(0, hover);

            // Sleek hovering hexagonal drone platform
            const pg = ctx.createLinearGradient(-22, -22, 22, 22);
            pg.addColorStop(0, big ? '#fecdd3' : '#fbcfe8');
            pg.addColorStop(0.55, big ? '#ef4444' : '#db2777');
            pg.addColorStop(1, '#334155');
            ctx.fillStyle = pg;
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
                const a = (Math.PI / 3) * i;
                const px = Math.cos(a) * 24, py = Math.sin(a) * 22;
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill(); ctx.stroke();

            // Central core optic
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = big ? '#fef08a' : '#f472b6';
            ctx.beginPath(); ctx.arc(0, 0, 5.5, 0, Math.PI * 2); ctx.fill();

            if (big) {
                drawRailBarrel(ctx, 4, 0, 1.35, '#ef4444', recoil);
            } else {
                const layouts = [
                    [],
                    [[0, 0]],
                    [[0, -11], [0, 11]],
                    [[-2, -16], [4, 0], [-2, 16]],
                    [[-10, -12], [8, -12], [-10, 12], [8, 12]],
                    [[-11, -16], [7, -14], [4, 0], [-11, 16], [7, 14]]
                ];
                const pts = layouts[count];
                for (let i = 0; i < pts.length; i++) {
                    drawRailBarrel(ctx, pts[i][0], pts[i][1], count >= 4 ? 0.52 : 0.65, '#f472b6', recoil);
                }
            }
        },

        // 14: Freeze Bot — Cryo-Trooper Mech with Liquid-Nitrogen Tanks
        14: function (ctx, opts) {
            const t = opts.frame || 0;
            const recoil = opts.recoil || 0;
            const breathe = Math.sin(t * 0.09 + 2) * 1.5;
            if (!opts.isCard) shadow(ctx, 0, 34, 25, 7.5);
            ctx.translate(-recoil * 5, -breathe);

            // Liquid-nitrogen backpack tank
            const tg = ctx.createLinearGradient(-26, -24, -12, 12);
            tg.addColorStop(0, '#e0f2fe');
            tg.addColorStop(0.6, '#38bdf8');
            tg.addColorStop(1, '#0369a1');
            ctx.fillStyle = tg;
            ctx.beginPath(); ctx.roundRect(-25, -22, 12, 30, 5); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#cbd5e1';
            ctx.beginPath(); ctx.roundRect(-23, -26, 8, 5, 2); ctx.fill(); ctx.stroke();
            glint(ctx, -21, -12, 2, 7, 0, 0.7);

            drawTrooperChassis(ctx, {
                primary: '#f0f9ff', mid: '#bae6fd', dark: '#0284c7',
                visor: '#e0f2fe', accent: '#38bdf8', crest: 'ice'
            });

            // Heavy Cryo-Emitter Cannon
            ctx.save();
            ctx.translate(4 - recoil * 4, 6);
            ctx.fillStyle = '#0369a1';
            ctx.beginPath(); ctx.roundRect(-5, -6, 25, 13, 4); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#e0f2fe';
            ctx.beginPath(); ctx.roundRect(9, -8, 4, 17, 2); ctx.roundRect(17, -8, 4, 17, 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#7dd3fc';
            ctx.beginPath(); ctx.ellipse(23, 0.5, 4, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            if (recoil > 0.25) {
                ctx.fillStyle = 'rgba(224, 242, 254, 0.9)';
                ctx.beginPath(); ctx.arc(28, 0, 8 * recoil, 0, Math.PI * 2); ctx.fill();
            }
            ctx.restore();
        },

        // 15: Chomp Bot — Armored Lime & Carbon Cyber-Predator Mech
        15: function (ctx, opts) {
            const t = opts.frame || 0;
            const digesting = opts.chompState === 'digesting';
            const chomp = digesting ? 0.03 : (0.1 + Math.abs(Math.sin(t * 0.12)) * 0.4);
            const lunge = digesting ? 0 : Math.max(0, Math.sin(t * 0.12)) * 4;
            if (!opts.isCard) shadow(ctx, 2, 32, 30, 8);

            // Quadruped hydraulic mech legs
            ctx.fillStyle = '#334155';
            ctx.beginPath(); ctx.roundRect(-24, 14, 10, 16, 3); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.roundRect(-4, 14, 10, 16, 3); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#84cc16';
            ctx.beginPath(); ctx.roundRect(-27, 24, 14, 7, 3); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.roundRect(-6, 24, 15, 7, 3); ctx.fill(); ctx.stroke();

            // Armored torso + dorsal tech fins
            const tg = ctx.createLinearGradient(-26, -6, 6, 18);
            tg.addColorStop(0, '#a3e635');
            tg.addColorStop(0.55, '#4d7c0f');
            tg.addColorStop(1, '#1e293b');
            ctx.fillStyle = tg;
            ctx.beginPath(); ctx.roundRect(-28, -4, 30, 21, 7); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#cbd5e1';
            ctx.beginPath(); ctx.moveTo(-22, -4); ctx.lineTo(-16, -13); ctx.lineTo(-11, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(-11, -4); ctx.lineTo(-5, -15); ctx.lineTo(0, -4); ctx.closePath(); ctx.fill(); ctx.stroke();

            // Mechanical Jaws Head
            ctx.save();
            ctx.translate(-2 + lunge, -2);
            // Lower jaw
            ctx.save();
            ctx.rotate(chomp);
            ctx.fillStyle = '#475569';
            ctx.beginPath(); ctx.roundRect(-2, 1, 33, 12, 4); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#7dd3fc';
            for (let i = 0; i < 4; i++) {
                ctx.beginPath(); ctx.moveTo(6 + i * 6, 1); ctx.lineTo(8.5 + i * 6, -5); ctx.lineTo(11 + i * 6, 1); ctx.closePath(); ctx.fill(); ctx.stroke();
            }
            ctx.restore();

            // Glowing plasma throat
            if (!digesting) {
                ctx.fillStyle = '#0ea5e9';
                ctx.beginPath(); ctx.arc(4, 0, 10, -chomp, chomp); ctx.lineTo(0, 0); ctx.fill();
            }

            // Upper skull
            ctx.save();
            ctx.rotate(-chomp);
            const hg = ctx.createLinearGradient(-4, -22, 30, 2);
            hg.addColorStop(0, '#bef264');
            hg.addColorStop(0.5, '#65a30d');
            hg.addColorStop(1, '#334155');
            ctx.fillStyle = hg;
            ctx.beginPath();
            ctx.moveTo(-6, -15); ctx.lineTo(18, -19); ctx.lineTo(34, -9); ctx.lineTo(32, 2); ctx.lineTo(-6, 2); ctx.closePath();
            ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#bae6fd';
            for (let i = 0; i < 4; i++) {
                ctx.beginPath(); ctx.moveTo(7 + i * 6, 2); ctx.lineTo(9.5 + i * 6, 8); ctx.lineTo(12 + i * 6, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
            }
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.roundRect(4, -14, 12, 6, 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = digesting ? '#a3e635' : '#facc15';
            ctx.fillRect(7, -12.5, 7, 3);
            ctx.restore();
            ctx.restore();

            // Sleek digestion progress bar while digesting
            if (digesting && !opts.isCard) {
                const ratio = Math.max(0, Math.min(1, 1 - (opts.digestTimer || 0) / 900));
                ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
                ctx.beginPath(); ctx.roundRect(-22, -32, 44, 7, 3.5); ctx.fill();
                ctx.fillStyle = '#a3e635';
                ctx.beginPath(); ctx.roundRect(-20, -30, 40 * ratio, 3, 1.5); ctx.fill();
            }
        },

        // 16: Laser Bot — Crimson Optical Beam Turret Mech
        16: function (ctx, opts) {
            const t = opts.frame || 0;
            const recoil = opts.recoil || 0;
            const breathe = Math.sin(t * 0.1) * 1.4;
            if (!opts.isCard) shadow(ctx, 0, 34, 24, 7);
            ctx.translate(-recoil * 4, -breathe);

            drawTrooperChassis(ctx, {
                primary: '#f8fafc', mid: '#cbd5e1', dark: '#475569',
                visor: '#ef4444', accent: '#dc2626', crest: 'fin'
            });

            // Twin magnetic focusing rail beam projector
            ctx.save();
            ctx.translate(4, 5);
            ctx.fillStyle = '#1e293b';
            ctx.beginPath(); ctx.roundRect(-6, -7, 18, 15, 3); ctx.fill(); ctx.stroke();
            // Ruby emitter lens
            ctx.fillStyle = '#ef4444';
            ctx.beginPath(); ctx.arc(3, 0.5, 5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fecaca';
            ctx.beginPath(); ctx.arc(3, 0.5, 2, 0, Math.PI * 2); ctx.fill();
            // Focusing prongs
            ctx.fillStyle = '#f87171';
            ctx.beginPath(); ctx.roundRect(10, -7, 20, 4, 1.5); ctx.roundRect(10, 4, 20, 4, 1.5); ctx.fill(); ctx.stroke();
            // Charged laser tip
            ctx.fillStyle = '#fef2f2';
            ctx.beginPath(); ctx.arc(28, 0.5, 3.5 + Math.sin(t * 0.25) * 1, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
        },

        // 17: Flame Bot — Thermal Plasma Brazier Pylon
        17: function (ctx, opts) {
            const t = opts.frame || 0;
            if (!opts.isCard) shadow(ctx, 0, 32, 26, 7.5);

            // Heavy armored thermal base
            const bg = ctx.createLinearGradient(-22, 6, 22, 30);
            bg.addColorStop(0, '#64748b');
            bg.addColorStop(1, '#1e293b');
            ctx.fillStyle = bg;
            ctx.beginPath();
            ctx.moveTo(-24, 29); ctx.lineTo(-18, 8); ctx.lineTo(18, 8); ctx.lineTo(24, 29); ctx.closePath();
            ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#f97316';
            ctx.beginPath(); ctx.roundRect(-16, 15, 32, 6, 2); ctx.fill();

            // Emitter dish
            ctx.fillStyle = '#334155';
            ctx.beginPath(); ctx.roundRect(-20, 2, 40, 8, 3); ctx.fill(); ctx.stroke();

            // Animated roaring thermal plasma-flame curtain
            const flick = Math.sin(t * 0.35) * 4;
            const flick2 = Math.cos(t * 0.45) * 3;
            ctx.fillStyle = '#ef4444';
            ctx.beginPath();
            ctx.moveTo(-17, 4);
            ctx.quadraticCurveTo(-20, -18, -7 + flick2, -34);
            ctx.quadraticCurveTo(0, -44 + flick, 8 - flick2, -32);
            ctx.quadraticCurveTo(20, -18, 17, 4);
            ctx.closePath();
            ctx.fill(); ctx.stroke();

            ctx.fillStyle = '#f97316';
            ctx.beginPath();
            ctx.moveTo(-12, 4);
            ctx.quadraticCurveTo(-13, -14, flick2 * 0.7, -30 + flick * 0.7);
            ctx.quadraticCurveTo(13, -14, 12, 4);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = '#fef08a';
            ctx.beginPath();
            ctx.moveTo(-6, 4);
            ctx.quadraticCurveTo(-6, -10, flick * 0.4, -19);
            ctx.quadraticCurveTo(6, -10, 6, 4);
            ctx.closePath();
            ctx.fill();
        },

        // 18: Missile Bot — SAM Micro-Missile Walker
        18: function (ctx, opts) {
            const t = opts.frame || 0;
            const recoil = opts.recoil || 0;
            if (!opts.isCard) shadow(ctx, 0, 33, 27, 7.5);

            // Sturdy mechanical walker legs
            ctx.fillStyle = '#475569';
            ctx.beginPath(); ctx.roundRect(-18, 14, 12, 16, 3); ctx.roundRect(6, 14, 12, 16, 3); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#cbd5e1';
            ctx.beginPath(); ctx.roundRect(-21, 23, 16, 8, 3); ctx.roundRect(5, 23, 16, 8, 3); ctx.fill(); ctx.stroke();

            // Lower armored turret body
            ctx.fillStyle = '#e2e8f0';
            ctx.beginPath(); ctx.roundRect(-20, -2, 40, 20, 6); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.roundRect(-6, 3, 20, 8, 3); ctx.fill();
            ctx.fillStyle = '#f43f5e';
            ctx.fillRect(-3, 5.5, 14, 3);

            // Spinning mini radar dish on left
            ctx.save();
            ctx.translate(-15, -12);
            ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(0, 0); ctx.stroke();
            const rScale = Math.cos(t * 0.08);
            ctx.fillStyle = '#38bdf8';
            ctx.beginPath(); ctx.ellipse(0, -3, 8 * Math.abs(rScale) + 2, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.restore();

            // Tilted 4-tube armored homing missile pod
            ctx.save();
            ctx.translate(4 - recoil * 3, -12 + recoil * 2);
            ctx.rotate(-0.22);
            ctx.fillStyle = '#475569';
            ctx.beginPath(); ctx.roundRect(-16, -15, 32, 22, 4); ctx.fill(); ctx.stroke();
            // Red warhead tips peeking out
            const tips = [[-8, -15], [0, -15], [8, -15]];
            for (let i = 0; i < tips.length; i++) {
                ctx.fillStyle = '#ef4444';
                ctx.beginPath();
                ctx.moveTo(tips[i][0] - 3.5, tips[i][1]);
                ctx.lineTo(tips[i][0], tips[i][1] - 8);
                ctx.lineTo(tips[i][0] + 3.5, tips[i][1]);
                ctx.closePath();
                ctx.fill(); ctx.stroke();
            }
            ctx.restore();
        },

        // 19: Grenade Bot — Futuristic Cyber Catapult Droid
        19: function (ctx, opts) {
            const t = opts.frame || 0;
            const recoil = opts.recoil || 0;
            if (!opts.isCard) shadow(ctx, 0, 33, 27, 7.5);

            // Whipping kinetic arc trail when throwing arm snaps forward
            if (!opts.isCard && recoil > 0.25) {
                ctx.save();
                ctx.strokeStyle = 'rgba(250, 204, 21, ' + (recoil * 0.7).toFixed(2) + ')';
                ctx.lineWidth = 3.5;
                ctx.beginPath();
                ctx.arc(-8, 4, 26, -2.25, -2.25 + recoil * 1.4);
                ctx.stroke();
                ctx.restore();
            }

            // Articulated hydraulic throwing arm + cupped grenade cradle (drawn behind front stanchion)
            const armAngle = -2.25 + recoil * 1.42; // Cocked back-left at rest; snaps forward to stop-bar on fire
            ctx.save();
            ctx.translate(-8, 4);
            ctx.rotate(armAngle);

            // Reinforced titanium throwing boom
            const ag = ctx.createLinearGradient(0, -4, 0, 4);
            ag.addColorStop(0, '#cbd5e1');
            ag.addColorStop(1, '#475569');
            ctx.fillStyle = ag;
            ctx.beginPath(); ctx.roundRect(0, -3.5, 25, 7, 3); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#facc15';
            ctx.fillRect(8, -1.5, 11, 3);

            // Cupped electromagnetic sling cradle at boom tip (opens toward +y = up-right/forward)
            ctx.fillStyle = '#334155';
            ctx.beginPath();
            ctx.arc(26, 2, 9.5, Math.PI - 0.25, Math.PI * 2 + 0.25, false);
            ctx.closePath();
            ctx.fill(); ctx.stroke();

            // Loaded grenade resting in cradle (hidden briefly right after launch)
            if (opts.isCard || recoil < 0.35) {
                const gr = 6.8;
                const gg = ctx.createRadialGradient(25, 4, 1.5, 26, 5, gr);
                gg.addColorStop(0, '#64748b');
                gg.addColorStop(0.6, '#1e293b');
                gg.addColorStop(1, '#020617');
                ctx.fillStyle = gg;
                ctx.beginPath(); ctx.arc(26, 5, gr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                ctx.save();
                ctx.strokeStyle = '#facc15'; ctx.lineWidth = 1.8;
                ctx.beginPath(); ctx.arc(26, 5, gr * 0.52, 0, Math.PI * 2); ctx.stroke();
                ctx.restore();
            }
            ctx.restore();

            // Reinforced A-frame catapult stanchion & front stop-bar
            ctx.fillStyle = '#475569';
            ctx.beginPath();
            ctx.moveTo(-12, 4); ctx.lineTo(6, -16); ctx.lineTo(14, -16); ctx.lineTo(16, 4);
            ctx.lineTo(9, 4); ctx.lineTo(8, -9); ctx.lineTo(-4, 4);
            ctx.closePath();
            ctx.fill(); ctx.stroke();
            // Padded amber energy stop-bumper at top of frame
            ctx.fillStyle = '#f59e0b';
            ctx.beginPath(); ctx.roundRect(4, -19, 13, 6, 2.5); ctx.fill(); ctx.stroke();

            // Chunky armored crawler hull
            const bg = ctx.createLinearGradient(-20, 0, 20, 19);
            bg.addColorStop(0, '#94a3b8');
            bg.addColorStop(0.55, '#475569');
            bg.addColorStop(1, '#1e293b');
            ctx.fillStyle = bg;
            ctx.beginPath(); ctx.roundRect(-21, 1, 42, 18, 6); ctx.fill(); ctx.stroke();

            // Front amber targeting visor
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.roundRect(3, 5, 15, 8, 3); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#facc15';
            ctx.fillRect(6, 7.5, 10, 3);

            // Glowing electromagnetic torsion coil hub at arm pivot
            ctx.fillStyle = '#1e293b';
            ctx.beginPath(); ctx.arc(-8, 4, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            const coilPulse = 0.78 + Math.sin(t * 0.16) * 0.22;
            ctx.fillStyle = 'rgba(250, 204, 21, ' + coilPulse.toFixed(2) + ')';
            ctx.beginPath(); ctx.arc(-8, 4, 4.3, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fef08a';
            ctx.beginPath(); ctx.arc(-8, 4, 1.8, 0, Math.PI * 2); ctx.fill();

            // Chunky treaded base
            ctx.fillStyle = '#1e293b';
            ctx.beginPath(); ctx.roundRect(-24, 17, 48, 13, 6.5); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#64748b';
            for (let i = -15; i <= 15; i += 10) {
                ctx.beginPath(); ctx.arc(i, 23.5, 3.3, 0, Math.PI * 2); ctx.fill();
            }
        },

        // 20: Punching Bot — Crimson Striker Brawler Mech
        20: function (ctx, opts) {
            const t = opts.frame || 0;
            const punchPhase = opts.punchPhase || 'idle';
            const punchTimer = opts.punchTimer || 0;
            const overdrive = !!opts.overdrive;
            if (!opts.isCard) shadow(ctx, 0, 34, 26, 7.5);

            // Athletic brawler stance legs
            ctx.fillStyle = '#334155';
            ctx.beginPath(); ctx.roundRect(-16, 13, 11, 17, 3); ctx.roundRect(4, 13, 11, 17, 3); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#e11d48';
            ctx.beginPath(); ctx.roundRect(-18, 23, 15, 8, 3); ctx.roundRect(3, 23, 16, 8, 3); ctx.fill(); ctx.stroke();

            // Sleek martial crimson-titanium chassis
            const bg = ctx.createLinearGradient(-16, -12, 16, 16);
            bg.addColorStop(0, '#f8fafc');
            bg.addColorStop(0.5, '#cbd5e1');
            bg.addColorStop(1, '#475569');
            ctx.fillStyle = bg;
            ctx.beginPath(); ctx.roundRect(-16, -8, 32, 24, 7); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#f43f5e';
            ctx.fillRect(-10, -1, 20, 5);

            // Helmet + fierce crimson visor
            ctx.fillStyle = '#e2e8f0';
            ctx.beginPath(); ctx.roundRect(-15, -30, 30, 23, 8); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.roundRect(-6, -23, 20, 9, 3); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#f43f5e';
            ctx.fillRect(-3, -21, 15, 5);

            // Articulated hydraulic punch arm + kinetic power gauntlet!
            let ext = 0;
            if (!opts.isCard && punchPhase === 'punching') {
                ext = Math.sin((punchTimer % 8) / 8 * Math.PI) * 105;
            }
            if (!opts.isCard && overdrive) {
                // Kinetic overdrive fist flurry!
                for (let p = 0; p < 10; p++) {
                    const ang = t * 0.4 + (p * Math.PI * 2) / 10;
                    const dist = 34 + Math.sin(t * 0.7 + p) * 24;
                    ctx.save();
                    ctx.translate(Math.cos(ang) * dist, Math.sin(ang) * dist);
                    ctx.rotate(ang);
                    ctx.fillStyle = 'rgba(244, 63, 94, 0.55)';
                    ctx.strokeStyle = '#fda4af'; ctx.lineWidth = 1.8;
                    ctx.beginPath(); ctx.roundRect(0, -8, 18, 16, 5); ctx.fill(); ctx.stroke();
                    ctx.restore();
                }
            } else {
                ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 5;
                ctx.beginPath(); ctx.moveTo(8, 3); ctx.lineTo(14 + ext, 3); ctx.stroke();
                ink(ctx, 2.3);
                ctx.fillStyle = '#f43f5e';
                ctx.beginPath(); ctx.roundRect(8 + ext, -10, 20, 24, 6); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#fda4af';
                ctx.fillRect(22 + ext, -6, 4, 16);
                if (punchPhase === 'punching' && ext > 30) {
                    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
                    ctx.beginPath(); ctx.arc(28 + ext, 2, 7, 0, Math.PI * 2); ctx.fill();
                }
            }
        },

        // 21: Imitater — Holographic Mimic Core Drone
        21: function (ctx, opts) {
            const t = opts.frame || 0;
            const hover = Math.sin(t * 0.12) * 3;
            if (!opts.isCard) shadow(ctx, 0, 32, 22, 6.5);
            ctx.translate(0, hover);

            // Rotating holographic ring
            ctx.save();
            ctx.strokeStyle = '#818cf8'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.ellipse(0, 0, 28, 10, Math.sin(t * 0.06) * 0.4, 0, Math.PI * 2); ctx.stroke();
            ctx.restore();

            // Sleek indigo cloak-core sphere
            const cg = ctx.createRadialGradient(-6, -6, 3, 0, 0, 21);
            cg.addColorStop(0, '#c7d2fe');
            cg.addColorStop(0.55, '#6366f1');
            cg.addColorStop(1, '#1e1b4b');
            ctx.fillStyle = cg;
            ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

            // Holographic dual-mask emblem inside
            ctx.fillStyle = '#eef2ff';
            ctx.beginPath();
            ctx.moveTo(-10, -8); ctx.quadraticCurveTo(0, -13, 10, -8); ctx.lineTo(10, 4); ctx.quadraticCurveTo(0, 12, -10, 4); ctx.closePath();
            ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#312e81';
            ctx.beginPath(); ctx.roundRect(-7, -4, 5, 3, 1); ctx.roundRect(2, -4, 5, 3, 1); ctx.fill();
        },

        // 22: Ultra Grenade — Double-Wide (2x1) Orbital Siege Mortar
        22: function (ctx, opts) {
            const t = opts.frame || 0;
            const cardScale = opts.isCard ? 0.56 : 1.0;
            ctx.scale(cardScale, cardScale);
            if (!opts.isCard) shadow(ctx, 0, 32, 74, 12);

            // Massive twin-track titanium siege carriage
            const cg = ctx.createLinearGradient(0, -10, 0, 28);
            cg.addColorStop(0, '#94a3b8');
            cg.addColorStop(1, '#1e293b');
            ctx.fillStyle = cg;
            ctx.beginPath(); ctx.roundRect(-72, 2, 144, 24, 9); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#38bdf8';
            ctx.fillRect(-62, 11, 124, 4);

            // Armored cradle clamps
            ctx.fillStyle = '#475569';
            ctx.beginPath(); ctx.roundRect(-48, -14, 16, 26, 4); ctx.roundRect(32, -14, 16, 26, 4); ctx.fill(); ctx.stroke();

            // Colossal dark-alloy fusion warhead sphere
            const wg = ctx.createRadialGradient(-10, -16, 6, 0, -6, 38);
            wg.addColorStop(0, '#475569');
            wg.addColorStop(0.55, '#1e293b');
            wg.addColorStop(1, '#020617');
            ctx.fillStyle = wg;
            ctx.beginPath(); ctx.arc(0, -6, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

            // Pulsing amber containment rings
            const ready = (opts.manualCooldown || 0) <= 0;
            ctx.strokeStyle = ready ? '#facc15' : '#64748b';
            ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(0, -6, 21, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = ready ? '#fb923c' : '#475569';
            ctx.beginPath(); ctx.arc(0, -6, 10 + (ready ? Math.sin(t * 0.2) * 2 : 0), 0, Math.PI * 2); ctx.fill();
            if (ready) {
                ctx.fillStyle = '#fef08a';
                ctx.beginPath(); ctx.arc(0, -6, 5, 0, Math.PI * 2); ctx.fill();
            }
        },

        // 23: Frost Gate — Cryo-Portal Emitter Gate
        23: function (ctx, opts) {
            const t = opts.frame || 0;
            if (!opts.isCard) shadow(ctx, 0, 32, 32, 8);

            // Armored base plate
            ctx.fillStyle = '#334155';
            ctx.beginPath(); ctx.roundRect(-30, 18, 60, 14, 4); ctx.fill(); ctx.stroke();

            // Shimmering vertical cryo-crystal curtain
            const alpha = 0.35 + Math.sin(t * 0.14) * 0.15;
            const fg = ctx.createLinearGradient(-16, -34, 16, 18);
            fg.addColorStop(0, 'rgba(224, 242, 254, ' + (alpha + 0.25).toFixed(2) + ')');
            fg.addColorStop(0.5, 'rgba(56, 189, 248, ' + alpha.toFixed(2) + ')');
            fg.addColorStop(1, 'rgba(147, 197, 253, ' + (alpha + 0.2).toFixed(2) + ')');
            ctx.fillStyle = fg;
            ctx.fillRect(-16, -32, 32, 50);

            // Twin Frosted Titanium Cryo-Pylons
            const pg = ctx.createLinearGradient(-26, -36, -14, 20);
            pg.addColorStop(0, '#e0f2fe');
            pg.addColorStop(0.6, '#7dd3fc');
            pg.addColorStop(1, '#0284c7');
            ctx.fillStyle = pg;
            ctx.beginPath(); ctx.roundRect(-26, -36, 11, 56, 4); ctx.roundRect(15, -36, 11, 56, 4); ctx.fill(); ctx.stroke();

            // Energy arch + drifting frost crystals
            ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.6;
            ctx.beginPath(); ctx.moveTo(-16, -30); ctx.quadraticCurveTo(0, -48, 16, -30); ctx.stroke();
            ctx.fillStyle = '#ffffff';
            for (let i = 0; i < 3; i++) {
                const fx = Math.sin(t * 0.08 + i * 2.1) * 10;
                const fy = -22 + ((t * 0.6 + i * 16) % 36);
                ctx.beginPath(); ctx.arc(fx, fy, 2.5, 0, Math.PI * 2); ctx.fill();
            }
        },

        // 24: Ultra Puncher — Double-Tall (1x2) Crimson Titan Brawler
        24: function (ctx, opts) {
            const t = opts.frame || 0;
            const punching = !!opts.punching;
            const overdrive = !!opts.overdrive;
            const cardScale = opts.isCard ? 0.42 : 1.0;
            ctx.scale(cardScale, cardScale);
            if (!opts.isCard) shadow(ctx, 0, 84, 34, 10);

            // Colossal armored double-height crimson titanium frame
            const bg = ctx.createLinearGradient(-24, -76, 24, 76);
            bg.addColorStop(0, '#be123c');
            bg.addColorStop(0.5, '#881337');
            bg.addColorStop(1, '#4c0519');
            ctx.fillStyle = bg;
            ctx.beginPath(); ctx.roundRect(-24, -76, 48, 152, 12); ctx.fill(); ctx.stroke();

            // Heavy steel chest plates
            ctx.fillStyle = '#334155';
            ctx.beginPath(); ctx.roundRect(-18, -28, 36, 56, 6); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

            // Twin Golden Tactical Visors (Upper & Lower decks)
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.roundRect(-14, -62, 30, 14, 4); ctx.roundRect(-14, 44, 30, 14, 4); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#fbbf24';
            ctx.fillRect(-10, -58, 22, 6);
            ctx.fillRect(-10, 48, 22, 6);

            // Twin Massive Hydraulic Pile-Driver Arms
            if (!overdrive) {
                const ext = (!opts.isCard && punching) ? Math.abs(Math.sin((t % 6) / 6 * Math.PI)) * 115 : 0;
                const alt = Math.floor(t / 6) % 2;
                const e1 = (punching && alt === 0) ? ext : 0;
                const e2 = (punching && alt === 1) ? ext : 0;

                ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 9;
                ctx.beginPath();
                ctx.moveTo(14, -46); ctx.lineTo(24 + e1, -46);
                ctx.moveTo(14, 46); ctx.lineTo(24 + e2, 46);
                ctx.stroke();

                ink(ctx, 2.8);
                ctx.fillStyle = '#e11d48';
                ctx.beginPath(); ctx.roundRect(14 + e1, -60, 26, 28, 6); ctx.fill(); ctx.stroke();
                ctx.beginPath(); ctx.roundRect(14 + e2, 32, 26, 28, 6); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#fda4af';
                ctx.fillRect(34 + e1, -54, 4, 16);
                ctx.fillRect(34 + e2, 38, 4, 16);
            }
        },

        // 25: Cannon Bot — Heavy Orbital Howitzer Turret
        25: function (ctx, opts) {
            drawHowitzer(ctx, false, opts.frame || 0, opts.isCard);
        },

        // 26: Freeze Cannon — Cryo-Howitzer Artillery Turret
        26: function (ctx, opts) {
            drawHowitzer(ctx, true, opts.frame || 0, opts.isCard);
        },

        // 27: Ultra Bomb — Thermonuclear Plasma Warhead Pod
        27: function (ctx, opts) {
            const t = opts.frame || 0;
            const prog = opts.isCard ? 0.25 : Math.min(1, (opts.timer || 0) / 45);
            const swell = 1 + prog * 0.24;
            if (!opts.isCard) shadow(ctx, 0, 32, 29 * swell, 8.5);
            ctx.scale(swell, swell);

            // Outer energy containment ring
            ctx.save();
            ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 2.6;
            ctx.beginPath(); ctx.ellipse(0, 2, 31, 12, t * 0.05, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.ellipse(0, 2, 31, 12, -t * 0.06, 0, Math.PI * 2); ctx.stroke();
            ctx.restore();

            // Heavy matte-obsidian warhead sphere
            const wg = ctx.createRadialGradient(-8, -6, 3, 0, 2, 25);
            wg.addColorStop(0, '#475569');
            wg.addColorStop(0.5, '#0f172a');
            wg.addColorStop(1, '#020617');
            ctx.fillStyle = wg;
            ctx.beginPath(); ctx.arc(0, 2, 23, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

            // Hyper-pulsing unstable plasma core
            const p = 0.75 + Math.abs(Math.sin(t * 0.35)) * 0.35;
            ctx.fillStyle = '#f43f5e';
            ctx.beginPath(); ctx.arc(0, 2, 13 * p, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fef08a';
            ctx.beginPath(); ctx.arc(0, 2, 7.5 * p, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(0, 2, 3.5, 0, Math.PI * 2); ctx.fill();
        },

        // 28: Double Battery — Twin-Linked Dual Fusion Reactor
        28: function (ctx, opts) {
            const t = opts.frame || 0;
            const surge = !opts.isCard && opts.timer != null && (400 - (opts.timer % 400)) < 60;
            if (!opts.isCard) shadow(ctx, 0, 32, 34, 8.5, 0.38);

            // Golden superconduit deck bridge
            ctx.fillStyle = '#334155';
            ctx.beginPath(); ctx.roundRect(-24, 14, 48, 12, 4); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#facc15';
            ctx.fillRect(-18, 18, 36, 4);

            drawFusionCore(ctx, -16, 2, 0.74, t, surge);
            drawFusionCore(ctx, 16, 2, 0.74, t + 18, surge);
        },

        // 29: Mech Bomb — Armored Tactical Cyber-Nuke Core
        29: function (ctx, opts) {
            const t = opts.frame || 0;
            const pulse = 1 + Math.sin(t * 0.12) * 0.04;
            if (!opts.isCard) shadow(ctx, 0, 33, 28, 8);
            ctx.scale(pulse, pulse);

            // Click-ready holographic perimeter ring
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)';
            ctx.lineWidth = 2;
            ctx.setLineDash([6, 4]);
            ctx.beginPath(); ctx.arc(0, 0, 31, 0, Math.PI * 2); ctx.stroke();
            ctx.setLineDash([]);

            // Octagonal titanium blast shell
            const og = ctx.createLinearGradient(-24, -24, 24, 24);
            og.addColorStop(0, '#64748b');
            og.addColorStop(0.5, '#1e293b');
            og.addColorStop(1, '#0f172a');
            ctx.fillStyle = og;
            ctx.beginPath();
            ctx.moveTo(-24, -12); ctx.lineTo(-12, -24); ctx.lineTo(12, -24); ctx.lineTo(24, -12);
            ctx.lineTo(24, 12); ctx.lineTo(12, 24); ctx.lineTo(-12, 24); ctx.lineTo(-24, 12);
            ctx.closePath();
            ctx.fill(); ctx.stroke();

            // Glowing cyan armor seam vents
            ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(-16, -16); ctx.lineTo(-8, -8);
            ctx.moveTo(16, -16); ctx.lineTo(8, -8);
            ctx.moveTo(-16, 16); ctx.lineTo(-8, 8);
            ctx.moveTo(16, 16); ctx.lineTo(8, 8);
            ctx.stroke();

            // Central golden-cyan reactor heart
            ink(ctx, 2.2);
            ctx.fillStyle = '#0ea5e9';
            ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#facc15';
            ctx.beginPath(); ctx.arc(0, 0, 6.5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(0, 0, 2.8, 0, Math.PI * 2); ctx.fill();
        }
    };

    function drawRobot(ctx, id, s, opts) {
        opts = opts || {};
        const scale = s || 1;
        ctx.save();
        ctx.scale(scale, scale);
        ink(ctx, 2.3);

        const fn = drawMap[id] || drawMap[1];
        fn(ctx, opts);

        // Imitater holographic indigo scanline tint
        if (opts.isImitater) {
            ctx.fillStyle = 'rgba(99, 102, 241, 0.28)';
            ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = 'rgba(165, 180, 252, 0.65)';
            ctx.lineWidth = 1.5;
            for (let y = -22; y <= 22; y += 8) {
                ctx.beginPath(); ctx.moveTo(-24, y); ctx.lineTo(24, y); ctx.stroke();
            }
        }
        ctx.restore();
    }

    global.HDRobots = {
        draw: drawRobot,
        has: function (id) { return !!drawMap[id]; }
    };
})(window);
