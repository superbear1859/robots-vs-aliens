// Robots vs Aliens — HD Futuristic Style: All 20 Xenotech Aliens + 3-Row Boss
// Every alien has a distinct silhouette, animated movement, and name-accurate design
// unified in the futuristic xenotech sci-fi universe (no universal smiley face).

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

    const drawMap = {
        // 0: Scout — Agile bio-armored green recon alien with cyber-scanner visor
        scout: function (ctx, opts) {
            const t = opts.frameX || 0;
            const stride = Math.sin(t * 0.17);
            const bob = Math.abs(stride) * 4.5;
            if (!opts.isCard) shadow(ctx, 0, 33, 20, 6.5);
            ctx.translate(0, -bob);

            // Legs
            ctx.fillStyle = '#365314';
            ctx.beginPath(); ctx.roundRect(-9 + stride * 7, 13, 8, 17, 3); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.roundRect(2 - stride * 7, 13, 8, 17, 3); ctx.fill(); ctx.stroke();

            // Tactical xenotech harness torso
            const bg = ctx.createLinearGradient(0, -2, 0, 18);
            bg.addColorStop(0, '#65a30d');
            bg.addColorStop(1, '#1e293b');
            ctx.fillStyle = bg;
            ctx.beginPath(); ctx.roundRect(-11, -3, 22, 19, 6); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#a3e635';
            ctx.fillRect(-7, 2, 14, 3);

            // Antennae
            ctx.beginPath(); ctx.moveTo(-4, -22); ctx.lineTo(-10, -33); ctx.moveTo(5, -22); ctx.lineTo(11, -33); ctx.stroke();

            // Head
            const hg = ctx.createRadialGradient(-4, -17, 2, 0, -11, 18);
            hg.addColorStop(0, '#bef264');
            hg.addColorStop(0.65, '#65a30d');
            hg.addColorStop(1, '#365314');
            ctx.fillStyle = hg;
            ctx.beginPath(); ctx.ellipse(0, -12, 15, 13, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

            // Glowing recon visor
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.roundRect(-15, -18, 21, 9, 4); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#a3e635';
            ctx.beginPath(); ctx.roundRect(-13, -16, 16, 5, 2); ctx.fill();
            glint(ctx, -8, -14.5, 4, 1, 0, 0.8);
        },

        // 1: Brute — Broad-shouldered crimson-armored heavy shock-trooper
        brute: function (ctx, opts) {
            const t = opts.frameX || 0;
            const stomp = Math.abs(Math.sin(t * 0.12)) * 3.5;
            const step = Math.sin(t * 0.12) * 5;
            if (!opts.isCard) shadow(ctx, 0, 36, 29, 8.5);
            ctx.translate(0, -stomp);

            // Thick legs
            ctx.fillStyle = '#7f1d1d';
            ctx.beginPath(); ctx.roundRect(-16 + step, 14, 13, 19, 4); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.roundRect(4 - step, 14, 13, 19, 4); ctx.fill(); ctx.stroke();

            // Heavy red armored torso
            const bg = ctx.createLinearGradient(0, -16, 0, 20);
            bg.addColorStop(0, '#ef4444');
            bg.addColorStop(0.55, '#b91c1c');
            bg.addColorStop(1, '#450a0a');
            ctx.fillStyle = bg;
            ctx.beginPath(); ctx.roundRect(-22, -16, 44, 34, 10); ctx.fill(); ctx.stroke();

            // Bolted chest armor bar
            ctx.fillStyle = '#334155';
            ctx.beginPath(); ctx.roundRect(-16, -4, 32, 11, 3); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#fbbf24';
            ctx.fillRect(-10, -0.5, 20, 4);

            // Massive crimson shoulder pauldrons
            ctx.fillStyle = '#dc2626';
            ctx.beginPath(); ctx.arc(-22, -10, 10.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.arc(22, -10, 10.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

            // Heavy helmeted jawed head
            ctx.fillStyle = '#ef4444';
            ctx.beginPath(); ctx.roundRect(-14, -32, 28, 20, 7); ctx.fill(); ctx.stroke();
            // Steel jaw guard
            ctx.fillStyle = '#475569';
            ctx.beginPath(); ctx.roundRect(-14, -18, 26, 8, 3); ctx.fill(); ctx.stroke();
            // Glowing angry amber eyes
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(-12, -27, 20, 7);
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath(); ctx.moveTo(-10, -26); ctx.lineTo(-2, -23); ctx.lineTo(-10, -22); ctx.closePath(); ctx.fill();
            ctx.beginPath(); ctx.moveTo(6, -26); ctx.lineTo(-1, -23); ctx.lineTo(6, -22); ctx.closePath(); ctx.fill();
        },

        // 2: Runner — Lean, hunched magenta sprinter with blade-runner legs & aero crest
        runner: function (ctx, opts) {
            const t = opts.frameX || 0;
            const stride = Math.sin(t * 0.34);
            const bob = Math.abs(stride) * 4;
            if (!opts.isCard) shadow(ctx, 2, 31, 22, 6);

            // Speed streaks trailing right
            ctx.save();
            ctx.strokeStyle = 'rgba(244, 114, 182, 0.55)';
            ctx.lineWidth = 2;
            for (let i = -1; i <= 1; i++) {
                ctx.beginPath();
                ctx.moveTo(16, -6 + i * 9);
                ctx.lineTo(34 + ((t * 2 + i * 5) % 10), -6 + i * 9);
                ctx.stroke();
            }
            ctx.restore();

            ctx.translate(0, -bob);
            ctx.rotate(-0.22); // Aggressive forward sprint lean!

            // Curved cyber blade-runner legs
            ctx.strokeStyle = INK; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.moveTo(-4, 11); ctx.quadraticCurveTo(-12 + stride * 12, 22, -4 + stride * 14, 29); ctx.stroke();
            ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 2.2; ctx.stroke();
            ctx.strokeStyle = INK; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.moveTo(5, 11); ctx.quadraticCurveTo(12 - stride * 12, 22, 4 - stride * 14, 29); ctx.stroke();
            ctx.strokeStyle = '#9d174d'; ctx.lineWidth = 2.2; ctx.stroke();

            ink(ctx, 2.2);
            // Lean obsidian-magenta torso
            ctx.fillStyle = '#be185d';
            ctx.beginPath(); ctx.ellipse(0, 3, 10, 14, 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

            // Swept-back aerodynamic head crest
            const hg = ctx.createLinearGradient(-16, -18, 22, -6);
            hg.addColorStop(0, '#f9a8d4');
            hg.addColorStop(0.5, '#ec4899');
            hg.addColorStop(1, '#500724');
            ctx.fillStyle = hg;
            ctx.beginPath();
            ctx.moveTo(-17, -12); ctx.lineTo(-4, -22); ctx.lineTo(24, -18); ctx.lineTo(10, -7); ctx.lineTo(-10, -5);
            ctx.closePath();
            ctx.fill(); ctx.stroke();

            // Sharp pink optic slit
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(-14, -15, 14, 5);
            ctx.fillStyle = '#fdf2f8';
            ctx.fillRect(-13, -13.5, 10, 2);
        },

        // 3: Goliath — Towering violet-armored alien warlord with horned crest
        goliath: function (ctx, opts) {
            const t = opts.frameX || 0;
            const stomp = Math.abs(Math.sin(t * 0.09)) * 3.5;
            const step = Math.sin(t * 0.09) * 5;
            if (!opts.isCard) shadow(ctx, 0, 40, 33, 9.5);
            ctx.translate(0, -stomp);

            // Heavy greave legs
            ctx.fillStyle = '#4c1d95';
            ctx.beginPath(); ctx.roundRect(-19 + step, 16, 15, 22, 5); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.roundRect(5 - step, 16, 15, 22, 5); ctx.fill(); ctx.stroke();

            // Massive armored torso
            const bg = ctx.createLinearGradient(0, -22, 0, 22);
            bg.addColorStop(0, '#a78bfa');
            bg.addColorStop(0.5, '#6d28d9');
            bg.addColorStop(1, '#2e1065');
            ctx.fillStyle = bg;
            ctx.beginPath();
            ctx.moveTo(-25, -20); ctx.lineTo(25, -20); ctx.lineTo(20, 20); ctx.lineTo(-20, 20); ctx.closePath();
            ctx.fill(); ctx.stroke();

            // Glowing purple reactor core in chest
            const pulse = 0.75 + Math.sin(t * 0.14) * 0.25;
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = 'rgba(216, 180, 254, ' + pulse.toFixed(2) + ')';
            ctx.beginPath(); ctx.arc(0, 0, 6.5, 0, Math.PI * 2); ctx.fill();

            // Huge shoulder carapace
            ctx.fillStyle = '#5b21b6';
            ctx.beginPath(); ctx.arc(-24, -12, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.arc(24, -12, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

            // Heavy warlord fists
            ctx.fillStyle = '#3b0764';
            ctx.beginPath(); ctx.roundRect(-34, -2 - step * 0.5, 13, 24, 5); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.roundRect(21, -2 + step * 0.5, 13, 24, 5); ctx.fill(); ctx.stroke();

            // Horned warlord crown & helmet
            ctx.fillStyle = '#ddd6fe';
            ctx.beginPath(); ctx.moveTo(-10, -33); ctx.lineTo(-18, -45); ctx.lineTo(-3, -35); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(10, -33); ctx.lineTo(18, -45); ctx.lineTo(3, -35); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#7c3aed';
            ctx.beginPath(); ctx.roundRect(-14, -36, 28, 20, 7); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(-12, -29, 20, 7);
            ctx.fillStyle = '#e879f9';
            ctx.fillRect(-10, -27.5, 15, 4);
        },

        // 4: Stinger — Amber-and-black scorpion-mantis xenomorph with arching stinger tail
        stinger: function (ctx, opts) {
            const t = opts.frameX || 0;
            const skitter = Math.sin(t * 0.28);
            const bob = Math.abs(skitter) * 3;
            if (!opts.isCard) shadow(ctx, 2, 27, 24, 6.5);
            ctx.translate(0, -bob);

            // Arching scorpion stinger tail poised overhead!
            const tailWag = Math.sin(t * 0.2) * 3;
            ctx.strokeStyle = INK; ctx.lineWidth = 8.5;
            ctx.beginPath();
            ctx.moveTo(12, 6);
            ctx.bezierCurveTo(32, 2, 30, -28, 4 + tailWag, -28);
            ctx.stroke();
            ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 4.2; ctx.stroke();

            // Razor glowing venomous stinger barb pointing left
            ink(ctx, 2.2);
            ctx.fillStyle = '#fef08a';
            ctx.beginPath();
            ctx.moveTo(6 + tailWag, -32); ctx.lineTo(-10 + tailWag, -26); ctx.lineTo(5 + tailWag, -23); ctx.closePath();
            ctx.fill(); ctx.stroke();

            // Quick skittering legs
            for (let i = 0; i < 3; i++) {
                const ph = Math.sin(t * 0.3 + i * 2) * 5;
                ctx.strokeStyle = INK; ctx.lineWidth = 4.2;
                ctx.beginPath(); ctx.moveTo(-6 + i * 9, 10); ctx.lineTo(-10 + i * 9 + ph * 0.5, 24); ctx.stroke();
            }

            // Sleek segmented black-and-amber carapace
            const cg = ctx.createLinearGradient(-16, -6, 18, 16);
            cg.addColorStop(0, '#fbbf24');
            cg.addColorStop(0.55, '#b45309');
            cg.addColorStop(1, '#1e293b');
            ctx.fillStyle = cg;
            ctx.beginPath(); ctx.ellipse(2, 4, 18, 11, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

            // Razor plasma mantis pincers reaching left
            const snap = Math.sin(t * 0.26) * 0.2;
            ctx.save(); ctx.translate(-14, 4); ctx.rotate(snap);
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath(); ctx.moveTo(0, -3); ctx.lineTo(-16, -9); ctx.lineTo(-10, 3); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.restore();
            ctx.save(); ctx.translate(-14, 9); ctx.rotate(-snap);
            ctx.fillStyle = '#f59e0b';
            ctx.beginPath(); ctx.moveTo(0, 3); ctx.lineTo(-15, 9); ctx.lineTo(-9, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.restore();

            // Fierce amber eyes
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.arc(-11, 1, 5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fef08a';
            ctx.beginPath(); ctx.arc(-13, 0, 2.5, 0, Math.PI * 2); ctx.fill();
        },

        // 5: Phantom — Hooded spectral teal-cyan void-wraith with floating tendrils
        phantom: function (ctx, opts) {
            const t = opts.frameX || 0;
            const hover = Math.sin(t * 0.1) * 5;
            if (!opts.isCard) shadow(ctx, 0, 35, 19, 5, 0.2);
            ctx.translate(0, -4 + hover);

            // Flowing spectral energy tendrils underneath
            for (let i = -2; i <= 2; i++) {
                const tx = i * 7;
                const sway = Math.sin(t * 0.12 + i * 1.1) * 6;
                ctx.strokeStyle = 'rgba(45, 212, 191, 0.65)';
                ctx.lineWidth = 3.5;
                ctx.beginPath();
                ctx.moveTo(tx, 10);
                ctx.quadraticCurveTo(tx + sway, 22, tx + sway * 1.3, 32);
                ctx.stroke();
            }

            // Hooded spectral cloak silhouette
            const cg = ctx.createLinearGradient(0, -28, 0, 20);
            cg.addColorStop(0, '#5eead4');
            cg.addColorStop(0.45, '#0f766e');
            cg.addColorStop(1, 'rgba(15, 23, 42, 0.85)');
            ctx.fillStyle = cg;
            ctx.beginPath();
            ctx.moveTo(-22, 16);
            ctx.quadraticCurveTo(-24, -18, 0, -30);
            ctx.quadraticCurveTo(24, -18, 22, 16);
            ctx.lineTo(12, 10); ctx.lineTo(0, 18); ctx.lineTo(-12, 10);
            ctx.closePath();
            ctx.fill(); ctx.stroke();

            // Hollow shadowy hood face + eerie glowing cyan eyes
            ctx.fillStyle = '#020617';
            ctx.beginPath(); ctx.ellipse(-3, -10, 12, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#99f6e4';
            ctx.beginPath();
            ctx.moveTo(-11, -13); ctx.lineTo(-4, -10); ctx.lineTo(-10, -8); ctx.closePath();
            ctx.moveTo(4, -13); ctx.lineTo(-2, -10); ctx.lineTo(4, -8); ctx.closePath();
            ctx.fill();
        },

        // 6: Bulwark — Heavily plated slate-silver siege-trooper with riveted riot shield
        bulwark: function (ctx, opts) {
            const t = opts.frameX || 0;
            const stomp = Math.abs(Math.sin(t * 0.1)) * 2.5;
            const step = Math.sin(t * 0.1) * 4;
            if (!opts.isCard) shadow(ctx, -2, 36, 30, 8.5);
            ctx.translate(0, -stomp);

            // Heavy steel legs
            ctx.fillStyle = '#334155';
            ctx.beginPath(); ctx.roundRect(-12 + step, 14, 12, 19, 4); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.roundRect(6 - step, 14, 12, 19, 4); ctx.fill(); ctx.stroke();

            // Armored torso behind shield
            const bg = ctx.createLinearGradient(-10, -20, 22, 20);
            bg.addColorStop(0, '#cbd5e1');
            bg.addColorStop(1, '#334155');
            ctx.fillStyle = bg;
            ctx.beginPath(); ctx.roundRect(-12, -18, 34, 34, 8); ctx.fill(); ctx.stroke();

            // Visored siege helmet
            ctx.fillStyle = '#94a3b8';
            ctx.beginPath(); ctx.roundRect(-9, -33, 24, 19, 6); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(-9, -27, 16, 6);
            ctx.fillStyle = '#38bdf8';
            ctx.fillRect(-8, -25.5, 11, 3);

            // Massive Riveted Siege Riot Shield locked on LEFT front!
            const sg = ctx.createLinearGradient(-34, -26, -8, 30);
            sg.addColorStop(0, '#f1f5f9');
            sg.addColorStop(0.5, '#94a3b8');
            sg.addColorStop(1, '#334155');
            ctx.fillStyle = sg;
            ctx.beginPath();
            ctx.moveTo(-24, -28); ctx.lineTo(-10, -20); ctx.lineTo(-10, 20); ctx.lineTo(-24, 30); ctx.lineTo(-34, 18); ctx.lineTo(-34, -18);
            ctx.closePath();
            ctx.fill(); ctx.stroke();
            // Shield energy viewport & rivets
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.roundRect(-30, -14, 14, 7, 2); ctx.fill();
            ctx.fillStyle = '#94a3b8';
            ctx.fillRect(-28, 2, 11, 16);
            ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(-22, -23); ctx.lineTo(-22, 24); ctx.stroke();
        },

        // 7: Weaver — Sleek dark-violet 6-legged cyber-arachnid alien
        weaver: function (ctx, opts) {
            const t = opts.frameX || 0;
            const bob = Math.abs(Math.sin(t * 0.24)) * 2.5;
            if (!opts.isCard) shadow(ctx, 2, 29, 30, 8);
            ctx.translate(0, -bob);

            // Back 3 articulated legs
            for (let i = 0; i < 3; i++) {
                const ph = Math.sin(t * 0.28 + i * 2.1) * 5;
                const bx = -7 + i * 10;
                ctx.strokeStyle = INK; ctx.lineWidth = 5;
                ctx.beginPath(); ctx.moveTo(bx, 1); ctx.lineTo(bx + 7, -12 + ph * 0.35); ctx.lineTo(bx + 16 + ph * 0.4, 23); ctx.stroke();
                ctx.strokeStyle = '#581c87'; ctx.lineWidth = 2.2; ctx.stroke();
            }

            ink(ctx, 2.3);
            // Glossy armored abdomen + pulsing neon web-diamond core
            const ag = ctx.createRadialGradient(8, -10, 3, 14, -2, 22);
            ag.addColorStop(0, '#f0abfc');
            ag.addColorStop(0.5, '#a21caf');
            ag.addColorStop(1, '#3b0764');
            ctx.fillStyle = ag;
            ctx.beginPath(); ctx.ellipse(14, -3, 18, 15, 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#e879f9';
            ctx.beginPath(); ctx.moveTo(14, -10); ctx.lineTo(20, -3); ctx.lineTo(14, 4); ctx.lineTo(8, -3); ctx.closePath(); ctx.fill();
            glint(ctx, 8, -10, 5, 2, -0.3, 0.45);

            // Cephalothorax head
            ctx.fillStyle = '#4c1d95';
            ctx.beginPath(); ctx.ellipse(-10, 4, 14, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

            // Glowing magenta optics cluster
            const optics = [[-17, 1, 3.2], [-10, 1, 3.0], [-14, -4, 2.1], [-20, -3, 1.8]];
            for (let i = 0; i < optics.length; i++) {
                const o = optics[i];
                ctx.fillStyle = '#f472b6';
                ctx.beginPath(); ctx.arc(o[0], o[1], o[2], 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#fdf4ff';
                ctx.beginPath(); ctx.arc(o[0] - 0.6, o[1] - 0.6, o[2] * 0.4, 0, Math.PI * 2); ctx.fill();
            }

            // Front 3 articulated legs
            for (let i = 0; i < 3; i++) {
                const ph = Math.cos(t * 0.28 + i * 2.1) * 6;
                const bx = -11 + i * 11;
                ctx.strokeStyle = INK; ctx.lineWidth = 5.4;
                ctx.beginPath(); ctx.moveTo(bx, 7); ctx.lineTo(bx - 10, -2 + ph * 0.35); ctx.lineTo(bx - 19 + ph * 0.45, 26); ctx.stroke();
                ctx.strokeStyle = '#c026d3'; ctx.lineWidth = 2.4; ctx.stroke();
            }
        },

        // 8: Apex — Regally menacing crimson-and-gold Swarm Overlord with floating plasma crown
        apex: function (ctx, opts) {
            const t = opts.frameX || 0;
            const hover = Math.sin(t * 0.08) * 4;
            if (!opts.isCard) shadow(ctx, 0, 42, 30, 8.5);
            ctx.translate(0, -4 + hover);

            // Crackling crimson royal energy cape
            ctx.fillStyle = '#7f1d1d';
            ctx.beginPath();
            ctx.moveTo(-18, -16); ctx.lineTo(24, -14); ctx.lineTo(32, 30); ctx.lineTo(8, 22); ctx.lineTo(-10, 32);
            ctx.closePath();
            ctx.fill(); ctx.stroke();

            // Layered royal crimson-obsidian armor torso
            const bg = ctx.createLinearGradient(0, -24, 0, 26);
            bg.addColorStop(0, '#dc2626');
            bg.addColorStop(0.5, '#7f1d1d');
            bg.addColorStop(1, '#1e1b2e');
            ctx.fillStyle = bg;
            ctx.beginPath();
            ctx.moveTo(-22, -16); ctx.lineTo(22, -16); ctx.lineTo(14, 24); ctx.lineTo(-14, 24); ctx.closePath();
            ctx.fill(); ctx.stroke();

            // Gold trim + pulsing ruby overlord core
            ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.moveTo(-16, -12); ctx.lineTo(0, 2); ctx.lineTo(16, -12); ctx.stroke();
            ink(ctx, 2.3);
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(7, 4); ctx.lineTo(0, 12); ctx.lineTo(-7, 4); ctx.closePath(); ctx.fill(); ctx.stroke();

            // Floating jagged Plasma-Crown Halo!
            const crownY = -39 + Math.sin(t * 0.14) * 2.5;
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.moveTo(-18, crownY + 8); ctx.lineTo(-22, crownY - 6); ctx.lineTo(-9, crownY + 2);
            ctx.lineTo(0, crownY - 12); ctx.lineTo(9, crownY + 2); ctx.lineTo(22, crownY - 6); ctx.lineTo(18, crownY + 8);
            ctx.closePath();
            ctx.fill(); ctx.stroke();

            // Fierce Overlord Helmet + ruby eyes
            ctx.fillStyle = '#1e1b2e';
            ctx.beginPath(); ctx.roundRect(-14, -33, 28, 20, 7); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ef4444';
            ctx.beginPath();
            ctx.moveTo(-11, -26); ctx.lineTo(-2, -22); ctx.lineTo(-11, -20); ctx.closePath();
            ctx.moveTo(8, -26); ctx.lineTo(-1, -22); ctx.lineTo(8, -20); ctx.closePath();
            ctx.fill();
        },

        // 9: Berserker — Wild burnt-orange feral shock-raider with twin plasma claws
        berserker: function (ctx, opts) {
            const t = opts.frameX || 0;
            const stride = Math.sin(t * 0.22);
            const bob = Math.abs(stride) * 4.5;
            if (!opts.isCard) shadow(ctx, 0, 36, 28, 8);
            ctx.translate(0, -bob);
            ctx.rotate(-0.12);

            // Muscular charging legs
            ctx.fillStyle = '#7c2d12';
            ctx.beginPath(); ctx.roundRect(-15 + stride * 9, 13, 12, 19, 4); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.roundRect(4 - stride * 9, 13, 12, 19, 4); ctx.fill(); ctx.stroke();

            // Jagged orange-armored torso
            const bg = ctx.createLinearGradient(0, -18, 0, 18);
            bg.addColorStop(0, '#fb923c');
            bg.addColorStop(0.55, '#ea580c');
            bg.addColorStop(1, '#431407');
            ctx.fillStyle = bg;
            ctx.beginPath(); ctx.roundRect(-20, -16, 40, 32, 9); ctx.fill(); ctx.stroke();

            // Flame-vented shoulder spikes!
            ctx.fillStyle = '#facc15';
            ctx.beginPath(); ctx.moveTo(-20, -14); ctx.lineTo(-32, -26); ctx.lineTo(-12, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(20, -14); ctx.lineTo(32, -26); ctx.lineTo(12, -18); ctx.closePath(); ctx.fill(); ctx.stroke();

            // Twin glowing orange plasma-claw blades slashing forward!
            const slash = Math.sin(t * 0.28) * 0.25;
            ctx.save(); ctx.translate(-18, 4); ctx.rotate(slash);
            ctx.fillStyle = '#fef08a';
            ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(-22, -12); ctx.lineTo(-16, 0); ctx.lineTo(-22, 8); ctx.lineTo(0, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.restore();

            // Furious horned raider head
            ctx.fillStyle = '#ea580c';
            ctx.beginPath(); ctx.roundRect(-14, -32, 28, 19, 6); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(-12, -27, 20, 7);
            ctx.fillStyle = '#fef08a';
            ctx.beginPath();
            ctx.moveTo(-11, -26); ctx.lineTo(-3, -22); ctx.lineTo(-11, -21); ctx.closePath();
            ctx.moveTo(6, -26); ctx.lineTo(-2, -22); ctx.lineTo(6, -21); ctx.closePath();
            ctx.fill();
        },

        // 10: Shooter — Sleek cobalt-blue Alien Marksman with plasma carbine
        shooter: function (ctx, opts) {
            const t = opts.frameX || 0;
            const stride = Math.sin(t * 0.14);
            const bob = Math.abs(stride) * 3;
            if (!opts.isCard) shadow(ctx, 0, 34, 22, 6.5);
            ctx.translate(0, -bob);

            // Legs
            ctx.fillStyle = '#1e3a5f';
            ctx.beginPath(); ctx.roundRect(-9 + stride * 6, 13, 8, 18, 3); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.roundRect(3 - stride * 6, 13, 8, 18, 3); ctx.fill(); ctx.stroke();

            // Sleek cobalt tactical body
            const bg = ctx.createLinearGradient(0, -6, 0, 18);
            bg.addColorStop(0, '#38bdf8');
            bg.addColorStop(0.55, '#0369a1');
            bg.addColorStop(1, '#0f172a');
            ctx.fillStyle = bg;
            ctx.beginPath(); ctx.roundRect(-12, -5, 24, 21, 6); ctx.fill(); ctx.stroke();

            // Sleek marksman helmet with glowing sniper-scope monocle
            ctx.fillStyle = '#0284c7';
            ctx.beginPath(); ctx.ellipse(0, -14, 15, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.roundRect(-15, -20, 20, 9, 4); ctx.fill(); ctx.stroke();
            // Glowing sniper targeting eye
            ctx.fillStyle = '#ef4444';
            ctx.beginPath(); ctx.arc(-9, -15.5, 4.2, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(-10, -16, 1.5, 0, Math.PI * 2); ctx.fill();

            // Alien Curved Twin-Prong Plasma Carbine held pointing LEFT
            ctx.fillStyle = '#1e293b';
            ctx.beginPath(); ctx.roundRect(-24, 2, 26, 9, 3); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#38bdf8';
            ctx.beginPath(); ctx.roundRect(-34, 1, 14, 4, 1.5); ctx.roundRect(-32, 7, 12, 3.5, 1.5); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#e0f2fe';
            ctx.beginPath(); ctx.arc(-33, 5.5, 3, 0, Math.PI * 2); ctx.fill();
        },

        // 11: Reader — Yellow alien tactician with cyber-specs & glowing holographic data-pad
        reader: function (ctx, opts) {
            const t = opts.frameX || 0;
            const enraged = !!opts.enraged;
            const spd = enraged ? 0.34 : 0.13;
            const hop = Math.abs(Math.sin(t * spd)) * (enraged ? 6 : 2.5);
            const lean = enraged ? -0.18 : 0.04;
            if (!opts.isCard) shadow(ctx, 0, 33, 20, 6.5);
            ctx.translate(0, -hop);
            ctx.rotate(lean);

            if (enraged) {
                for (let i = 0; i < 3; i++) {
                    const p = ((t * 0.07 + i * 0.33) % 1);
                    ctx.save();
                    ctx.globalAlpha = 1 - p;
                    ctx.fillStyle = i % 2 === 0 ? '#ef4444' : '#facc15';
                    ctx.beginPath(); ctx.arc((i - 1) * 14, -28 - p * 18, 3.5 * (1 - p * 0.5), 0, Math.PI * 2); ctx.fill();
                    ctx.restore();
                }
            }

            const skin = enraged ? '#ef4444' : '#eab308';
            const skinDark = enraged ? '#991b1b' : '#a16207';
            const step = Math.sin(t * spd) * (enraged ? 10 : 4.5);

            ctx.fillStyle = skinDark;
            ctx.beginPath(); ctx.roundRect(-8 + step, 13, 7, 17, 3); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.roundRect(2 - step, 13, 7, 17, 3); ctx.fill(); ctx.stroke();

            ctx.fillStyle = enraged ? '#7f1d1d' : '#334155';
            ctx.beginPath(); ctx.roundRect(-11, -2, 22, 18, 6); ctx.fill(); ctx.stroke();
            ctx.fillStyle = enraged ? '#f87171' : '#38bdf8';
            ctx.fillRect(-7, 2, 14, 3);

            ctx.beginPath(); ctx.moveTo(-4, -24); ctx.lineTo(-7, -33); ctx.moveTo(4, -24); ctx.lineTo(7, -33); ctx.stroke();
            ctx.fillStyle = enraged ? '#fca5a5' : '#fef08a';
            ctx.beginPath(); ctx.arc(-7, -33, 2.8, 0, Math.PI * 2); ctx.arc(7, -33, 2.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

            const hg = ctx.createRadialGradient(-4, -18, 2, 0, -12, 18);
            hg.addColorStop(0, enraged ? '#fca5a5' : '#fef08a');
            hg.addColorStop(0.65, skin);
            hg.addColorStop(1, skinDark);
            ctx.fillStyle = hg;
            ctx.beginPath(); ctx.ellipse(0, -12, 14, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

            // Cyber-Specs visor
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.roundRect(-15, -18, 21, 9, 4); ctx.fill(); ctx.stroke();
            ctx.fillStyle = enraged ? '#ef4444' : '#38bdf8';
            ctx.beginPath(); ctx.roundRect(-13, -16, 8, 5, 2); ctx.roundRect(-3, -16, 7, 5, 2); ctx.fill();

            if (enraged) {
                ctx.strokeStyle = INK; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.moveTo(-16, -21); ctx.lineTo(-4, -16); ctx.moveTo(7, -21); ctx.lineTo(-2, -16); ctx.stroke();
            } else {
                // Glowing Holographic Data-Pad!
                ctx.save();
                ctx.fillStyle = 'rgba(56, 189, 248, 0.36)';
                ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(-30, -2); ctx.lineTo(-14, 2); ctx.lineTo(-14, 21); ctx.lineTo(-30, 17); ctx.closePath();
                ctx.fill(); ctx.stroke();
                ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 1.4;
                ctx.beginPath();
                ctx.moveTo(-27, 4); ctx.lineTo(-17, 6);
                ctx.moveTo(-27, 9); ctx.lineTo(-19, 11);
                ctx.moveTo(-27, 14); ctx.lineTo(-17, 16);
                ctx.stroke();
                ctx.restore();
            }
        },

        // 12: Balloon — Aerial alien trooper suspended beneath glowing Anti-Grav Plasma Balloon
        balloon: function (ctx, opts) {
            const t = opts.frame || opts.frameX || 0;
            const hasBalloon = opts.isCard ? true : !!opts.hasBalloon;
            const sway = hasBalloon ? Math.sin(t * 0.08) * 3.5 : 0;

            if (opts.isCard) {
                // Compact layout so both balloon & rider fit cleanly inside manual card
                ctx.translate(0, 14);
                ctx.scale(0.82, 0.82);
            } else {
                shadow(ctx, 0, hasBalloon ? 36 : 32, hasBalloon ? 16 : 20, hasBalloon ? 4.5 : 6, hasBalloon ? 0.2 : 0.34);
            }

            if (hasBalloon) {
                const by = -52 + Math.sin(t * 0.07) * 5;
                // Glowing energy tether cable
                ctx.save();
                ctx.strokeStyle = '#fda4af'; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(sway * 0.5, by + 22); ctx.stroke();
                ctx.restore();

                // Anti-Grav Rose Plasma Balloon Orb
                ctx.save();
                ctx.translate(sway * 0.5, by);
                const bg = ctx.createRadialGradient(-8, -10, 4, 0, 0, 28);
                bg.addColorStop(0, '#ffe4e6');
                bg.addColorStop(0.45, '#fb7185');
                bg.addColorStop(1, '#9f1239');
                ctx.fillStyle = bg;
                ctx.beginPath(); ctx.ellipse(0, 0, 23, 28, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                // Metallic anti-grav collar ring at bottom of balloon
                ctx.fillStyle = '#475569';
                ctx.beginPath(); ctx.roundRect(-8, 24, 16, 6, 2); ctx.fill(); ctx.stroke();
                glint(ctx, -8, -10, 5, 9, -0.35, 0.55);
                ctx.restore();
            }

            // Alien pilot dangling (or walking once popped)
            ctx.save();
            ctx.translate(0, hasBalloon ? -4 + Math.sin(t * 0.07) * 3 : 0);
            const legSwing = hasBalloon ? Math.sin(t * 0.14) * 5 : Math.sin(t * 0.2) * 7;
            ctx.fillStyle = '#881337';
            ctx.beginPath(); ctx.roundRect(-8 + legSwing, 10, 7, 15, 3); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.roundRect(2 - legSwing, 10, 7, 15, 3); ctx.fill(); ctx.stroke();

            ctx.fillStyle = '#fb7185';
            ctx.beginPath(); ctx.roundRect(-11, -4, 22, 17, 6); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#fda4af';
            ctx.beginPath(); ctx.ellipse(0, -13, 13, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.roundRect(-13, -18, 18, 8, 3); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#38bdf8';
            ctx.fillRect(-11, -16, 13, 4);
            ctx.restore();
        },

        // 13: Vanguard — Fast armored indigo Assault Phalanx Lancer with energy ram-shield
        vanguard: function (ctx, opts) {
            const t = opts.frameX || 0;
            const stride = Math.sin(t * 0.2);
            const bob = Math.abs(stride) * 4;
            if (!opts.isCard) shadow(ctx, 0, 36, 26, 7.5);
            ctx.translate(0, -bob);
            ctx.rotate(-0.1);

            // Armored indigo legs
            ctx.fillStyle = '#312e81';
            ctx.beginPath(); ctx.roundRect(-10 + stride * 8, 13, 10, 19, 3); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.roundRect(4 - stride * 8, 13, 10, 19, 3); ctx.fill(); ctx.stroke();

            // Sleek pointed phalanx torso
            const bg = ctx.createLinearGradient(0, -16, 0, 18);
            bg.addColorStop(0, '#818cf8');
            bg.addColorStop(0.55, '#4338ca');
            bg.addColorStop(1, '#1e1b4b');
            ctx.fillStyle = bg;
            ctx.beginPath(); ctx.roundRect(-14, -12, 30, 28, 7); ctx.fill(); ctx.stroke();

            // Chevron-visor assault helmet
            ctx.fillStyle = '#6366f1';
            ctx.beginPath();
            ctx.moveTo(-14, -22); ctx.lineTo(0, -35); ctx.lineTo(15, -24); ctx.lineTo(13, -12); ctx.lineTo(-12, -12); ctx.closePath();
            ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(-13, -24, 17, 7);
            ctx.fillStyle = '#c7d2fe';
            ctx.fillRect(-11, -22, 12, 3);

            // Angled forward Indigo Energy Ram-Shield!
            ctx.save();
            ctx.fillStyle = 'rgba(99, 102, 241, 0.52)';
            ctx.strokeStyle = '#a5b4fc'; ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(-16, -24); ctx.lineTo(-32, 0); ctx.lineTo(-16, 26); ctx.lineTo(-8, 16); ctx.lineTo(-18, 0); ctx.lineTo(-8, -16);
            ctx.closePath();
            ctx.fill(); ctx.stroke();
            ctx.restore();
        },

        // 14: Colossus — Massive deep-indigo Ironclad Alien Siege Walker Mech
        colossus: function (ctx, opts) {
            const t = opts.frameX || 0;
            const stomp = Math.abs(Math.sin(t * 0.06)) * 3;
            const step = Math.sin(t * 0.06) * 4;
            if (!opts.isCard) shadow(ctx, 0, 44, 38, 11, 0.42);
            ctx.translate(0, -stomp);

            // Twin dorsal exhaust smokestacks
            ctx.fillStyle = '#334155';
            ctx.beginPath(); ctx.roundRect(-24, -44, 9, 18, 2); ctx.roundRect(15, -44, 9, 18, 2); ctx.fill(); ctx.stroke();

            // Crushing hydraulic walker legs
            ctx.fillStyle = '#1e293b';
            ctx.beginPath(); ctx.roundRect(-24 + step, 18, 18, 24, 4); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.roundRect(6 - step, 18, 18, 24, 4); ctx.fill(); ctx.stroke();

            // Brutalist ironclad fortress chassis
            const bg = ctx.createLinearGradient(-32, -32, 32, 24);
            bg.addColorStop(0, '#475569');
            bg.addColorStop(0.5, '#1e1b4b');
            bg.addColorStop(1, '#09090b');
            ctx.fillStyle = bg;
            ctx.beginPath(); ctx.roundRect(-34, -32, 68, 54, 9); ctx.fill(); ctx.stroke();

            // Heavy riveted armor shutters
            ctx.fillStyle = '#312e81';
            ctx.fillRect(-28, -26, 56, 10);
            ctx.fillRect(-28, 10, 56, 8);

            // Huge pulsing indigo Cyclops Reactor Core!
            const pulse = 0.8 + Math.abs(Math.sin((opts.frame || t) * 0.07)) * 0.3;
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.arc(-4, -4, 17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#6366f1';
            ctx.beginPath(); ctx.arc(-4, -4, 12 * pulse, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#e0e7ff';
            ctx.beginPath(); ctx.arc(-4, -4, 5.5, 0, Math.PI * 2); ctx.fill();
        },

        // 15: Shadow — Razor-thin dark-violet Void Assassin with afterimages & energy blades
        shadow: function (ctx, opts) {
            const t = opts.frameX || 0;
            const glide = Math.sin(t * 0.25) * 3;
            if (!opts.isCard) shadow(ctx, 2, 33, 22, 6, 0.25);

            // Translucent dark-violet afterimage ghost trails
            for (let g = 2; g >= 1; g--) {
                ctx.save();
                ctx.globalAlpha = 0.22 / g;
                ctx.translate(g * 12, glide);
                ctx.fillStyle = '#6d28d9';
                ctx.beginPath(); ctx.ellipse(0, 0, 14, 24, 0.22, 0, Math.PI * 2); ctx.fill();
                ctx.restore();
            }

            ctx.translate(0, glide);
            ctx.rotate(-0.2);

            // Sleek dark void-assassin silhouette
            const sg = ctx.createLinearGradient(0, -26, 0, 26);
            sg.addColorStop(0, '#4c1d95');
            sg.addColorStop(0.55, '#1e1b4b');
            sg.addColorStop(1, '#020617');
            ctx.fillStyle = sg;
            ctx.beginPath();
            ctx.moveTo(-14, 22); ctx.lineTo(-10, -18); ctx.lineTo(2, -30); ctx.lineTo(15, -14); ctx.lineTo(12, 22);
            ctx.lineTo(0, 14); ctx.closePath();
            ctx.fill(); ctx.stroke();

            // Glowing violet assassin eyes
            ctx.fillStyle = '#c084fc';
            ctx.beginPath();
            ctx.moveTo(-9, -18); ctx.lineTo(-2, -15); ctx.lineTo(-8, -13); ctx.closePath();
            ctx.moveTo(4, -18); ctx.lineTo(-1, -15); ctx.lineTo(4, -13); ctx.closePath();
            ctx.fill();

            // Twin glowing violet energy blades held forward!
            ctx.fillStyle = '#a855f7';
            ctx.strokeStyle = '#f3e8ff'; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(-32, -8); ctx.lineTo(-14, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(-6, 10); ctx.lineTo(-28, 12); ctx.lineTo(-10, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
        },

        // 16: Hornet — Bio-mechanical striped yellow-obsidian Alien Wasp-Drone
        hornet: function (ctx, opts) {
            const t = opts.frame || opts.frameX || 0;
            const hover = Math.sin(t * 0.16) * 6;
            const flap = Math.sin(t * 0.95);
            if (!opts.isCard) shadow(ctx, 2, 34, 17, 5, 0.24);
            ctx.translate(0, (opts.isCard ? 2 : -9) + hover);

            // Back wing
            ctx.save(); ctx.translate(4, -10); ctx.rotate(-0.4 + flap * 0.45);
            ctx.fillStyle = 'rgba(224, 242, 254, 0.52)';
            ctx.beginPath(); ctx.ellipse(13, -7, 18, 6.5, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.restore();

            // Plasma-tipped stinger
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath(); ctx.moveTo(21, 12); ctx.lineTo(35, 20); ctx.lineTo(17, 18); ctx.closePath(); ctx.fill(); ctx.stroke();

            // Segmented yellow-and-obsidian abdomen
            ctx.save(); ctx.translate(13, 6); ctx.rotate(0.42);
            const ag = ctx.createLinearGradient(-12, -10, 12, 12);
            ag.addColorStop(0, '#facc15');
            ag.addColorStop(1, '#a16207');
            ctx.fillStyle = ag;
            ctx.beginPath(); ctx.ellipse(0, 0, 16, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.save(); ctx.clip();
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(-7, -14, 5, 28);
            ctx.fillRect(3, -14, 5, 28);
            ctx.restore(); ctx.stroke();
            ctx.restore();

            // Thorax & head
            ctx.fillStyle = '#334155';
            ctx.beginPath(); ctx.ellipse(-2, -1, 10, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#eab308';
            ctx.beginPath(); ctx.ellipse(-13, -3, 11, 10, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

            // Angular orange compound visor
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.moveTo(-23, -6); ctx.lineTo(-10, -9); ctx.lineTo(-12, 1); ctx.lineTo(-22, 1); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#f97316';
            ctx.beginPath(); ctx.moveTo(-21, -4.5); ctx.lineTo(-12, -6.5); ctx.lineTo(-13, -0.5); ctx.lineTo(-20, -0.5); ctx.closePath(); ctx.fill();

            // Front translucent wing with energy vein
            ctx.save(); ctx.translate(-1, -8); ctx.rotate(-0.12 - flap * 0.52);
            ctx.fillStyle = 'rgba(186, 230, 253, 0.72)';
            ctx.beginPath(); ctx.ellipse(15, -6, 20, 7, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)'; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.moveTo(4, -6); ctx.lineTo(27, -8); ctx.stroke();
            ctx.restore();
        },

        // 17: Behemoth — Towering Obsidian-Armored Alien Bio-Titan with curved horns
        behemoth: function (ctx, opts) {
            const t = opts.frameX || 0;
            const stomp = Math.abs(Math.sin(t * 0.08)) * 3.5;
            const sway = Math.sin(t * 0.08) * 0.04;
            if (!opts.isCard) shadow(ctx, 0, 44, 39, 11, 0.42);
            ctx.translate(0, -stomp);
            ctx.rotate(sway);

            const lStep = Math.sin(t * 0.08) * 5.5;
            // Heavy obsidian legs
            ctx.fillStyle = '#1e293b';
            ctx.beginPath(); ctx.roundRect(-22 + lStep, 18, 17, 24, 5); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.roundRect(6 - lStep, 18, 17, 24, 5); ctx.fill(); ctx.stroke();

            // Back gauntlet
            ctx.fillStyle = '#334155';
            ctx.beginPath(); ctx.roundRect(-38, -5 - lStep * 0.5, 15, 30, 6); ctx.fill(); ctx.stroke();

            // Massive obsidian torso
            const bg = ctx.createLinearGradient(0, -25, 0, 24);
            bg.addColorStop(0, '#475569');
            bg.addColorStop(0.55, '#1e293b');
            bg.addColorStop(1, '#0f172a');
            ctx.fillStyle = bg;
            ctx.beginPath();
            ctx.moveTo(-27, -24); ctx.lineTo(27, -24); ctx.lineTo(22, 23); ctx.lineTo(-22, 23); ctx.closePath();
            ctx.fill(); ctx.stroke();

            // Glowing amber furnace chest vents
            const glow = 0.78 + Math.sin(t * 0.14) * 0.22;
            ctx.fillStyle = 'rgba(251, 146, 60, ' + glow.toFixed(2) + ')';
            ctx.beginPath(); ctx.roundRect(-13, -7, 10, 5, 2); ctx.roundRect(3, -7, 10, 5, 2); ctx.roundRect(-8, 3, 16, 6, 2); ctx.fill();

            // Spiked shoulder pauldrons
            ctx.fillStyle = '#334155';
            ctx.beginPath(); ctx.arc(-26, -14, 13.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.arc(26, -14, 13.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#f59e0b';
            ctx.beginPath(); ctx.arc(-26, -14, 3.4, 0, Math.PI * 2); ctx.arc(26, -14, 3.4, 0, Math.PI * 2); ctx.fill();

            // Curved metallic titan horns
            ctx.fillStyle = '#94a3b8';
            ctx.beginPath(); ctx.moveTo(-12, -26); ctx.quadraticCurveTo(-27, -43, -17, -48); ctx.quadraticCurveTo(-15, -36, -5, -29); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(12, -26); ctx.quadraticCurveTo(27, -43, 17, -48); ctx.quadraticCurveTo(15, -36, 5, -29); ctx.closePath(); ctx.fill(); ctx.stroke();

            // Horned helmet + burning amber eyes
            ctx.fillStyle = '#334155';
            ctx.beginPath(); ctx.roundRect(-15, -36, 30, 22, 7); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.roundRect(-12, -28, 22, 8, 2); ctx.fill();
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath(); ctx.moveTo(-10, -26); ctx.lineTo(-2, -23); ctx.lineTo(-10, -22); ctx.closePath(); ctx.fill();
            ctx.beginPath(); ctx.moveTo(8, -26); ctx.lineTo(0, -23); ctx.lineTo(8, -22); ctx.closePath(); ctx.fill();

            // Front smashing gauntlet
            ctx.fillStyle = '#334155';
            ctx.beginPath(); ctx.roundRect(21, -3 + lStep * 0.5, 17, 30, 6); ctx.fill(); ctx.stroke();
        },

        // 18: Polevaulter — Athletic olive-green alien track-trooper carrying plasma vaulting pole
        polevaulter: function (ctx, opts) {
            const t = opts.frameX || 0;
            const hasPole = opts.isCard ? true : !!opts.hasPole;
            const isVaulting = !!opts.isVaulting;
            const stride = Math.sin(t * 0.25);
            const bob = isVaulting ? 0 : Math.abs(stride) * 4;
            if (!opts.isCard && !isVaulting) shadow(ctx, 0, 34, 21, 6.5);

            ctx.save();
            ctx.translate(0, -bob);
            if (isVaulting) ctx.rotate(-0.55);

            // Carbon-plasma vaulting pole held forward!
            if (hasPole) {
                ctx.strokeStyle = '#334155'; ctx.lineWidth = 5;
                ctx.beginPath(); ctx.moveTo(18, 12); ctx.lineTo(-34, -42); ctx.stroke();
                ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.moveTo(14, 8); ctx.lineTo(-32, -40); ctx.stroke();
            }

            ink(ctx, 2.3);
            // Sprinter legs
            ctx.fillStyle = '#365314';
            ctx.beginPath(); ctx.roundRect(-9 + stride * 9, 12, 8, 18, 3); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.roundRect(2 - stride * 9, 12, 8, 18, 3); ctx.fill(); ctx.stroke();

            // Athletic olive-green track suit with crisp white racing stripes
            const bg = ctx.createLinearGradient(0, -4, 0, 18);
            bg.addColorStop(0, '#65a30d');
            bg.addColorStop(1, '#365314');
            ctx.fillStyle = bg;
            ctx.beginPath(); ctx.roundRect(-11, -4, 22, 19, 6); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(-10, 1, 20, 2.5);
            ctx.fillRect(-10, 6, 20, 2.5);

            // Sleek aero track helmet + headband visor
            ctx.fillStyle = '#4d7c0f';
            ctx.beginPath(); ctx.ellipse(0, -13, 13.5, 13, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(-13, -21, 26, 3.5);
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.roundRect(-13, -17, 19, 8, 3); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#bef264';
            ctx.fillRect(-11, -15, 14, 4);
            ctx.restore();
        },

        // 19: Racer — Streamlined alien pilot in obsidian-and-gold hover-interceptor pod
        racer: function (ctx, opts) {
            const t = opts.frame || opts.frameX || 0;
            const hover = Math.sin(t * 0.32) * 2.8;
            if (!opts.isCard) shadow(ctx, 2, 30, 33, 7, 0.28);
            ctx.translate(0, hover);

            // Roaring twin plasma thruster flame
            const fLen = 17 + Math.sin(t * 0.85) * 7;
            ctx.fillStyle = '#f97316';
            ctx.beginPath(); ctx.moveTo(27, 4); ctx.quadraticCurveTo(38 + fLen, 9, 27, 17); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#fef08a';
            ctx.beginPath(); ctx.moveTo(27, 7); ctx.quadraticCurveTo(33 + fLen * 0.65, 10, 27, 14); ctx.closePath(); ctx.fill();

            // Alien pilot leaning forward
            ctx.fillStyle = '#4d7c0f';
            ctx.beginPath(); ctx.ellipse(-2, -10, 9, 9.5, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#84cc16';
            ctx.beginPath(); ctx.moveTo(4, -14); ctx.lineTo(14, -20); ctx.lineTo(7, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#38bdf8';
            ctx.beginPath(); ctx.roundRect(-11, -14, 9, 5, 2); ctx.fill(); ctx.stroke();

            // Obsidian & gold hover-interceptor chassis
            const pg = ctx.createLinearGradient(0, -4, 0, 23);
            pg.addColorStop(0, '#facc15');
            pg.addColorStop(0.45, '#ca8a04');
            pg.addColorStop(0.55, '#334155');
            pg.addColorStop(1, '#0f172a');
            ctx.fillStyle = pg;
            ctx.beginPath();
            ctx.moveTo(-37, 12); ctx.lineTo(-18, -2); ctx.lineTo(18, -4); ctx.lineTo(31, 3); ctx.lineTo(29, 19); ctx.lineTo(-18, 21);
            ctx.closePath();
            ctx.fill(); ctx.stroke();

            // Cyan hover trim + tinted energy canopy
            ctx.fillStyle = '#38bdf8';
            ctx.beginPath(); ctx.moveTo(-29, 12); ctx.lineTo(24, 9); ctx.lineTo(24, 13); ctx.lineTo(-27, 15); ctx.closePath(); ctx.fill();
            ctx.fillStyle = 'rgba(56, 189, 248, 0.45)';
            ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(-10, -10); ctx.lineTo(-4, -1); ctx.closePath(); ctx.fill(); ctx.stroke();
            glint(ctx, -10, 3, 9, 1.8, -0.08, 0.5);
        },

        // Boss (Level 31) — Colossal 3-Row Dreadnought Alien Mech-Lord (100x300)
        boss: function (ctx, opts) {
            const t = opts.frame || 0;
            const shootTimer = opts.shootTimer || 0;
            const charging = shootTimer > 300;
            const chargeProg = charging ? Math.min(1, (shootTimer - 300) / 60) : 0;
            const jumping = (opts.bossJumpTimer || 0) > 0;

            if (!opts.isCard && !jumping) shadow(ctx, 0, 140, 56, 16, 0.45);

            // Jump thrusters blazing under boots when leaping over Guard Bots!
            if (jumping) {
                const fl = 30 + Math.sin(t * 0.9) * 12;
                ctx.fillStyle = '#f97316';
                ctx.beginPath(); ctx.moveTo(-36, 128); ctx.lineTo(-24, 135 + fl); ctx.lineTo(-12, 128); ctx.closePath(); ctx.fill();
                ctx.beginPath(); ctx.moveTo(12, 128); ctx.lineTo(24, 135 + fl); ctx.lineTo(36, 128); ctx.closePath(); ctx.fill();
            }

            ink(ctx, 3.2);
            // Colossal armored mech legs
            ctx.fillStyle = '#1e293b';
            ctx.beginPath(); ctx.roundRect(-40, 74, 28, 58, 7); ctx.roundRect(12, 74, 28, 58, 7); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#881337';
            ctx.beginPath(); ctx.roundRect(-44, 114, 34, 18, 5); ctx.roundRect(10, 114, 34, 18, 5); ctx.fill(); ctx.stroke();

            // Massive crimson-and-obsidian Dreadnought Chassis
            const bg = ctx.createLinearGradient(-56, -110, 56, 86);
            bg.addColorStop(0, '#9f1239');
            bg.addColorStop(0.45, '#4c0519');
            bg.addColorStop(1, '#0f172a');
            ctx.fillStyle = bg;
            ctx.beginPath();
            ctx.moveTo(-54, -95); ctx.lineTo(54, -95); ctx.lineTo(48, 82); ctx.lineTo(-48, 82); ctx.closePath();
            ctx.fill(); ctx.stroke();

            // Towering shoulder dread-missile pods & obsidian spikes
            ctx.fillStyle = '#334155';
            ctx.beginPath(); ctx.roundRect(-64, -108, 28, 52, 7); ctx.roundRect(36, -108, 28, 52, 7); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#facc15';
            ctx.fillRect(-58, -96, 16, 6); ctx.fillRect(-58, -82, 16, 6);
            ctx.fillRect(42, -96, 16, 6); ctx.fillRect(42, -82, 16, 6);

            // Crown horns on top
            ctx.fillStyle = '#cbd5e1';
            ctx.beginPath(); ctx.moveTo(-24, -116); ctx.lineTo(-42, -146); ctx.lineTo(-10, -122); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(24, -116); ctx.lineTo(42, -146); ctx.lineTo(10, -122); ctx.closePath(); ctx.fill(); ctx.stroke();

            // Armored Dread-Lord Head + blazing crimson eyes
            ctx.fillStyle = '#1e1b2e';
            ctx.beginPath(); ctx.roundRect(-34, -128, 68, 44, 12); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ef4444';
            ctx.beginPath();
            ctx.moveTo(-26, -112); ctx.lineTo(-6, -103); ctx.lineTo(-26, -98); ctx.closePath();
            ctx.moveTo(26, -112); ctx.lineTo(6, -103); ctx.lineTo(26, -98); ctx.closePath();
            ctx.fill();

            // Central Molten-Gold Dread-Cannon Core (blazes bright when charging!)
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.roundRect(-28, -46, 56, 102, 12); ctx.fill(); ctx.stroke();
            const coreR = 20 + chargeProg * 14 + Math.sin(t * 0.18) * 3;
            const cg = ctx.createRadialGradient(0, 4, 4, 0, 4, coreR + 12);
            cg.addColorStop(0, '#ffffff');
            cg.addColorStop(0.45, charging ? '#fef08a' : '#f59e0b');
            cg.addColorStop(0.85, charging ? '#eab308' : '#b91c1c');
            cg.addColorStop(1, 'rgba(234, 179, 8, 0)');
            ctx.fillStyle = cg;
            ctx.beginPath(); ctx.arc(0, 4, coreR + 10, 0, Math.PI * 2); ctx.fill();

            // Heavy armored gauntlets on flanks
            ctx.fillStyle = '#334155';
            ctx.beginPath(); ctx.roundRect(-64, -18, 22, 74, 8); ctx.roundRect(42, -18, 22, 74, 8); ctx.fill(); ctx.stroke();
        }
    };

    function drawAlien(ctx, type, s, opts) {
        opts = opts || {};
        const scale = s || 1;
        const hitFlash = opts.hitFlash || 0;
        const t = opts.frame || opts.frameX || 0;

        ctx.save();
        if (type === 'phantom' && !opts.isCard) {
            ctx.globalAlpha = 0.4 + Math.abs(Math.sin((opts.frameX || 0) * 0.05)) * 0.6;
        }
        if (hitFlash > 0) {
            ctx.filter = 'brightness(' + (1 + hitFlash * 1.1).toFixed(2) + ')';
        }
        ctx.scale(scale, scale);

        // Ultra-Dropper signature violet halo ring (keeps alien species readable!)
        if (opts.dropsUltra && !opts.isCard) {
            const p = 0.75 + Math.sin(t * 0.15) * 0.25;
            ctx.save();
            ctx.strokeStyle = 'rgba(192, 132, 252, ' + (0.8 * p).toFixed(2) + ')';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.ellipse(0, 32, 28 * p, 9 * p, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = 'rgba(168, 85, 247, 0.22)';
            ctx.beginPath();
            ctx.arc(0, 0, 36, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        ink(ctx, 2.3);
        const fn = drawMap[type] || drawMap.scout;
        fn(ctx, opts);

        // Frozen overlay — translucent cyan sheen + ice crystal shards at feet
        if (opts.freezeTimer > 0 && !opts.isCard) {
            ctx.save();
            ctx.fillStyle = 'rgba(125, 211, 252, 0.34)';
            ctx.beginPath(); ctx.ellipse(0, 4, 28, 32, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#e0f2fe';
            ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(-22, 30); ctx.lineTo(-15, 14); ctx.lineTo(-8, 30);
            ctx.moveTo(8, 30); ctx.lineTo(15, 12); ctx.lineTo(22, 30);
            ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.restore();
        }

        // Burning overlay — dancing thermal plasma flames
        if (opts.burnTimer > 0 && !opts.isCard) {
            ctx.save();
            for (let i = -1; i <= 1; i++) {
                const fx = i * 11;
                const fy = -16 - Math.abs(Math.sin(t * 0.25 + i)) * 12;
                ctx.fillStyle = '#f97316';
                ctx.beginPath();
                ctx.moveTo(fx - 6, 4); ctx.quadraticCurveTo(fx, fy, fx + 6, 4); ctx.closePath(); ctx.fill();
                ctx.fillStyle = '#fef08a';
                ctx.beginPath();
                ctx.moveTo(fx - 3, 4); ctx.quadraticCurveTo(fx, fy + 6, fx + 3, 4); ctx.closePath(); ctx.fill();
            }
            ctx.restore();
        }

        // Crisp impact glint star on projectile hit
        if (hitFlash > 0.25 && !opts.isCard) {
            ctx.filter = 'none';
            ctx.fillStyle = 'rgba(186, 230, 253, ' + (hitFlash * 0.9).toFixed(2) + ')';
            ctx.beginPath();
            const sr = 13 * hitFlash;
            for (let i = 0; i < 8; i++) {
                const ang = (Math.PI * 2 * i) / 8;
                const r = i % 2 === 0 ? sr : sr * 0.3;
                const px = -14 + Math.cos(ang) * r;
                const py = -4 + Math.sin(ang) * r;
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
        }

        ctx.restore();
    }

    global.HDAliens = {
        draw: drawAlien,
        has: function (type) { return !!drawMap[type]; }
    };
})(window);
