// Robots vs Aliens — HD Futuristic Style: Battlefield Deck, VFX, Projectiles, HUD & Thumbnails
// Pure layered Canvas 2D — zero external assets, fast 60 FPS (no per-entity shadowBlur).

(function (global) {
    'use strict';

    const INK = '#111827';
    const reducedMotion = typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false;

    const particles = [];
    let shakeMag = 0;

    const robotThumbCache = {};
    const alienThumbCache = {};

    function ink(ctx, w) {
        ctx.strokeStyle = INK;
        ctx.lineWidth = w || 2.2;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
    }

    // ------------------------------------------------------------
    // Lightweight Particle & Camera Shake Engine
    // ------------------------------------------------------------
    function resetVFX() {
        particles.length = 0;
        shakeMag = 0;
    }

    function addShake(amount) {
        if (reducedMotion) return;
        shakeMag = Math.min(10, Math.max(shakeMag, amount));
    }

    function getShakeOffset() {
        if (shakeMag <= 0.2) return { x: 0, y: 0 };
        const ox = (Math.random() - 0.5) * shakeMag;
        const oy = (Math.random() - 0.5) * shakeMag;
        shakeMag = Math.max(0, shakeMag - 0.45);
        return { x: ox, y: oy };
    }

    function spawnHitSparks(x, y, color) {
        if (particles.length > 140) return;
        const count = 6;
        for (let i = 0; i < count; i++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 1.6 + Math.random() * 3.4;
            particles.push({
                x: x, y: y,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd - 0.5,
                r: 2 + Math.random() * 2.4,
                color: color || '#7dd3fc',
                life: 14 + Math.random() * 8,
                maxLife: 22,
                gravity: 0.06
            });
        }
    }

    function spawnBoomParticles(x, y, radius) {
        addShake(Math.min(9, 4 + (radius || 100) / 45));
        if (particles.length > 160) return;
        const cols = ['#38bdf8', '#e0f2fe', '#facc15', '#fb923c', '#f43f5e'];
        const count = Math.min(22, Math.max(12, Math.floor((radius || 100) / 10)));
        for (let i = 0; i < count; i++) {
            const ang = (Math.PI * 2 * i) / count + Math.random() * 0.3;
            const spd = 2.4 + Math.random() * 5.2;
            particles.push({
                x: x, y: y,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd - 1.0,
                r: 2.5 + Math.random() * 4.2,
                color: cols[i % cols.length],
                life: 20 + Math.random() * 14,
                maxLife: 34,
                gravity: 0.09
            });
        }
    }

    function spawnDeathBurst(x, y, color) {
        if (particles.length > 150) return;
        for (let i = 0; i < 10; i++) {
            const ang = (Math.PI * 2 * i) / 10 + Math.random() * 0.3;
            const spd = 1.8 + Math.random() * 3.8;
            particles.push({
                x: x, y: y,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd - 0.8,
                r: 2.5 + Math.random() * 3,
                color: i % 3 === 0 ? '#ffffff' : (color || '#a3e635'),
                life: 16 + Math.random() * 10,
                maxLife: 26,
                gravity: 0.08
            });
        }
    }

    function updateAndDrawParticles(ctx) {
        for (let i = particles.length - 1; i >= 0; i--) {
            const pt = particles[i];
            pt.x += pt.vx;
            pt.y += pt.vy;
            pt.vy += pt.gravity;
            pt.life--;
            if (pt.life <= 0) {
                particles.splice(i, 1);
                continue;
            }
            ctx.save();
            ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
            ctx.fillStyle = pt.color;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    // ------------------------------------------------------------
    // Orbital Starbase Defense Deck Battlefield
    // ------------------------------------------------------------
    function drawBattlefield(ctx, cfg) {
        const W = cfg.width;
        const H = cfg.height;
        const topH = cfg.topBarHeight;
        const gx = cfg.gridStartX;
        const gy = cfg.gridStartY;
        const cols = cfg.cols;
        const rows = cfg.activeRows;
        const cell = cfg.cellSize;
        const t = cfg.frame || 0;
        const gridW = cols * cell;
        const gridH = rows * cell;

        // Base metal surround (fills locked rows cleanly on levels 1 & 2)
        const surround = ctx.createLinearGradient(0, topH, 0, H);
        surround.addColorStop(0, '#182436');
        surround.addColorStop(0.5, '#223147');
        surround.addColorStop(1, '#141e2e');
        ctx.fillStyle = surround;
        ctx.fillRect(0, topH, W, H - topH);

        // Subtle diagonal bulkhead ribs on locked upper/lower decks
        if (gy > topH + 4) {
            ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
            ctx.fillRect(gx, topH, gridW, gy - topH);
            ctx.fillRect(gx, gy + gridH, gridW, H - (gy + gridH));
            ctx.strokeStyle = 'rgba(71, 85, 105, 0.35)';
            ctx.lineWidth = 2;
            for (let rx = gx; rx < gx + gridW; rx += cell) {
                ctx.beginPath();
                ctx.moveTo(rx, topH); ctx.lineTo(rx, gy);
                ctx.moveTo(rx, gy + gridH); ctx.lineTo(rx, H);
                ctx.stroke();
            }
        }

        // Left Fortified Reactor Wall + Launch Bay
        const wallGrad = ctx.createLinearGradient(0, topH, gx, topH);
        wallGrad.addColorStop(0, '#cbd5e1');
        wallGrad.addColorStop(0.28, '#94a3b8');
        wallGrad.addColorStop(0.32, '#334155');
        wallGrad.addColorStop(1, '#1e293b');
        ctx.fillStyle = wallGrad;
        ctx.fillRect(0, topH, gx, H - topH);

        // Glowing cyan reactor core conduit along left base wall
        ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
        ctx.fillRect(24, topH, 12, H - topH);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(28, topH, 4, H - topH);

        // Recessed launch pads aligned to each active row
        for (let r = 0; r < rows; r++) {
            const py = gy + r * cell + cell * 0.5;
            ctx.fillStyle = '#0f172a';
            ctx.beginPath();
            ctx.roundRect(38, py - 24, 56, 48, 7);
            ctx.fill();
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
        }

        // Right Alien Approach Apron (aliens advance onto the deck from off-screen)
        const rightX = gx + gridW;
        const approachW = W - rightX;
        const riftGrad = ctx.createLinearGradient(rightX, topH, W, topH);
        riftGrad.addColorStop(0, '#243247');
        riftGrad.addColorStop(0.55, '#191d30');
        riftGrad.addColorStop(1, '#151024');
        ctx.fillStyle = riftGrad;
        ctx.fillRect(rightX, topH, approachW, H - topH);

        // Subtle atmospheric threat glow along the far-right off-screen edge
        const edgeGlow = ctx.createLinearGradient(W - 36, 0, W, 0);
        edgeGlow.addColorStop(0, 'rgba(168, 85, 247, 0)');
        edgeGlow.addColorStop(1, 'rgba(168, 85, 247, 0.22)');
        ctx.fillStyle = edgeGlow;
        ctx.fillRect(W - 36, gy, 36, gridH);

        // Subtle lane continuation seams & directional approach chevrons per active row
        ctx.save();
        for (let r = 0; r < rows; r++) {
            const ry = gy + r * cell;
            if (r > 0) {
                ctx.fillStyle = 'rgba(148, 163, 184, 0.16)';
                ctx.fillRect(rightX, ry - 1, approachW, 2);
            }
            const cy = ry + cell * 0.5;
            ctx.strokeStyle = 'rgba(244, 63, 94, 0.28)';
            ctx.lineWidth = 2;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            for (let k = 0; k < 2; k++) {
                const cx = rightX + 34 + k * 24;
                ctx.beginPath();
                ctx.moveTo(cx + 8, cy - 11);
                ctx.lineTo(cx, cy);
                ctx.lineTo(cx + 8, cy + 11);
                ctx.stroke();
            }
        }
        ctx.restore();

        // Checkered Machined Steel-Blue Orbital Deck Tiles
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const tx = gx + c * cell;
                const ty = gy + r * cell;
                const even = (r + c) % 2 === 0;
                ctx.fillStyle = even ? '#3b5066' : '#4e6780';
                ctx.fillRect(tx, ty, cell, cell);

                // Subtle metallic bevel + rivets
                ctx.fillStyle = even ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.10)';
                ctx.fillRect(tx + 3, ty + 3, cell - 6, 7);
                ctx.strokeStyle = 'rgba(15, 23, 42, 0.52)';
                ctx.lineWidth = 1.5;
                ctx.strokeRect(tx + 0.5, ty + 0.5, cell - 1, cell - 1);

                ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
                ctx.beginPath(); ctx.arc(tx + 8, ty + 8, 1.8, 0, Math.PI * 2); ctx.fill();
                ctx.beginPath(); ctx.arc(tx + cell - 8, ty + cell - 8, 1.8, 0, Math.PI * 2); ctx.fill();
            }
            // Glowing cyan lane divider strip
            if (r > 0) {
                ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
                ctx.fillRect(gx, gy + r * cell - 1, gridW, 2);
            }
        }

        // Glowing cyan deck perimeter trim
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(gx, gy, gridW, gridH);
    }

    function drawCellHover(ctx, cell) {
        ctx.save();
        ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
        ctx.fillRect(cell.x + 2, cell.y + 2, cell.width - 4, cell.height - 4);
        ctx.strokeStyle = '#7dd3fc';
        ctx.lineWidth = 2.5;
        const m = 16;
        const x1 = cell.x + 4, y1 = cell.y + 4;
        const x2 = cell.x + cell.width - 4, y2 = cell.y + cell.height - 4;
        ctx.beginPath();
        // Sleek tactical corner brackets
        ctx.moveTo(x1, y1 + m); ctx.lineTo(x1, y1); ctx.lineTo(x1 + m, y1);
        ctx.moveTo(x2 - m, y1); ctx.lineTo(x2, y1); ctx.lineTo(x2, y1 + m);
        ctx.moveTo(x1, y2 - m); ctx.lineTo(x1, y2); ctx.lineTo(x1 + m, y2);
        ctx.moveTo(x2 - m, y2); ctx.lineTo(x2, y2); ctx.lineTo(x2, y2 - m);
        ctx.stroke();
        ctx.restore();
    }

    // ------------------------------------------------------------
    // Sleek Interceptor Micro-Drone Guard Bot
    // ------------------------------------------------------------
    function drawGuardBot(ctx, gb, frame) {
        const cx = gb.x + gb.offsetX + gb.width / 2;
        const cy = gb.y + gb.offsetY + gb.height / 2;
        ctx.save();
        ctx.translate(cx, cy);
        ink(ctx, 2.2);

        // Thruster exhaust (roars long when triggered!)
        const fLen = gb.triggered ? (26 + Math.sin(frame * 0.9) * 10) : (6 + Math.sin(frame * 0.25) * 2);
        ctx.fillStyle = gb.triggered ? '#38bdf8' : 'rgba(56, 189, 248, 0.7)';
        ctx.beginPath();
        ctx.moveTo(-16, -6); ctx.lineTo(-18 - fLen, 0); ctx.lineTo(-16, 6); ctx.closePath();
        ctx.fill();
        if (gb.triggered) {
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.moveTo(-16, -3); ctx.lineTo(-16 - fLen * 0.6, 0); ctx.lineTo(-16, 3); ctx.closePath();
            ctx.fill();
        }

        // Swept interceptor wings
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath(); ctx.moveTo(-16, -6); ctx.lineTo(-24, -20); ctx.lineTo(4, -7); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-16, 6); ctx.lineTo(-24, 20); ctx.lineTo(4, 7); ctx.closePath(); ctx.fill(); ctx.stroke();

        // Sleek titanium fuselage
        const fg = ctx.createLinearGradient(0, -10, 0, 10);
        fg.addColorStop(0, '#ffffff');
        fg.addColorStop(0.55, '#cbd5e1');
        fg.addColorStop(1, '#475569');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.moveTo(26, 0); ctx.lineTo(6, -10); ctx.lineTo(-18, -7); ctx.lineTo(-18, 7); ctx.lineTo(6, 10);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Glowing cyan canopy & trim
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.ellipse(5, 0, 8, 4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e0f2fe';
        ctx.beginPath(); ctx.ellipse(7, -1, 3.5, 1.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }

    // ------------------------------------------------------------
    // Projectiles & Alien Projectiles
    // ------------------------------------------------------------
    function drawProjectile(ctx, p) {
        ctx.save();
        let drawX = p.x;
        let drawY = p.y;

        if (p.isManual) {
            const progress = Math.min(1, p.lifeTimer / (p.totalFrames || 1));
            const peakHeight = p.isCannon ? -400 : -200;
            const arcH = Math.sin(progress * Math.PI) * peakHeight;

            // Ground shadow
            ctx.save();
            ctx.fillStyle = 'rgba(6, 12, 22, 0.36)';
            ctx.beginPath(); ctx.ellipse(p.x, p.y, 16, 7, 0, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
            drawY += arcH;
        }

        ctx.translate(drawX, drawY);

        if (p.isLaser) {
            // Piercing crimson-white beam bolt
            ctx.fillStyle = 'rgba(239, 68, 68, 0.38)';
            ctx.beginPath(); ctx.roundRect(-36, -6, 72, 12, 6); ctx.fill();
            ctx.fillStyle = '#ef4444';
            ctx.beginPath(); ctx.roundRect(-32, -3.5, 64, 7, 3.5); ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.roundRect(-24, -1.5, 48, 3, 1.5); ctx.fill();
        } else if (p.isMassive) {
            // Giant Overdrive Super-Plasma Sphere
            const r = p.radius || 30;
            const mg = ctx.createRadialGradient(0, 0, 4, 0, 0, r + 10);
            mg.addColorStop(0, '#ffffff');
            mg.addColorStop(0.4, '#fef08a');
            mg.addColorStop(0.75, '#ef4444');
            mg.addColorStop(1, 'rgba(239, 68, 68, 0)');
            ctx.fillStyle = mg;
            ctx.beginPath(); ctx.arc(0, 0, r + 10, 0, Math.PI * 2); ctx.fill();
        } else if (p.isPlasma) {
            // Crackling violet plasma orb
            const pg = ctx.createRadialGradient(0, 0, 2, 0, 0, p.radius + 9);
            pg.addColorStop(0, '#ffffff');
            pg.addColorStop(0.4, '#e879f9');
            pg.addColorStop(0.75, '#9333ea');
            pg.addColorStop(1, 'rgba(168, 85, 247, 0)');
            ctx.fillStyle = pg;
            ctx.beginPath(); ctx.arc(0, 0, p.radius + 9, 0, Math.PI * 2); ctx.fill();
        } else if (p.isGrenade || p.isManual) {
            // Armored spherical mortar / cryo-cannon shell
            const r = Math.max(7, p.radius || 9);
            ink(ctx, 2);
            const isCryo = !!p.isFreeze;
            const gg = ctx.createRadialGradient(-r * 0.3, -r * 0.3, 2, 0, 0, r);
            gg.addColorStop(0, isCryo ? '#e0f2fe' : '#64748b');
            gg.addColorStop(0.6, isCryo ? '#0284c7' : '#1e293b');
            gg.addColorStop(1, '#020617');
            ctx.fillStyle = gg;
            ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = isCryo ? '#bae6fd' : '#facc15'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(0, 0, r * 0.55, 0, Math.PI * 2); ctx.stroke();
        } else if (p.isHoming) {
            // Sleek white-and-red homing micro-missile
            if (p.angle !== undefined) ctx.rotate(p.angle);
            const sc = Math.max(0.9, (p.radius || 6) / 6);
            ctx.scale(sc, sc);
            // Exhaust trail
            ctx.fillStyle = 'rgba(251, 146, 60, 0.85)';
            ctx.beginPath(); ctx.moveTo(-9, -3.5); ctx.lineTo(-20, 0); ctx.lineTo(-9, 3.5); ctx.closePath(); ctx.fill();
            ink(ctx, 1.8);
            ctx.fillStyle = '#f8fafc';
            ctx.beginPath(); ctx.roundRect(-9, -4.5, 16, 9, 3); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ef4444';
            ctx.beginPath(); ctx.moveTo(6, -4.5); ctx.lineTo(13, 0); ctx.lineTo(6, 4.5); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (p.isFreeze) {
            // Crystalline cryo ice lance
            ctx.fillStyle = 'rgba(186, 230, 253, 0.35)';
            ctx.beginPath(); ctx.ellipse(-10, 0, 18, 6, 0, 0, Math.PI * 2); ctx.fill();
            ink(ctx, 1.8);
            ctx.fillStyle = '#7dd3fc';
            ctx.beginPath(); ctx.moveTo(15, 0); ctx.lineTo(-2, -6); ctx.lineTo(-14, 0); ctx.lineTo(-2, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-2, -2.5); ctx.lineTo(-7, 0); ctx.closePath(); ctx.fill();
        } else if (p.isFire || p.color === '#f97316') {
            // Flame-ignited thermal comet bolt!
            ctx.fillStyle = 'rgba(249, 115, 22, 0.45)';
            ctx.beginPath(); ctx.ellipse(-12, 0, 22, 8, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#f97316';
            ctx.beginPath(); ctx.ellipse(0, 0, 13, 5.5, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fef08a';
            ctx.beginPath(); ctx.ellipse(3, 0, 7, 2.8, 0, 0, Math.PI * 2); ctx.fill();
        } else {
            // Sleek glowing cyan plasma bolt
            ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
            ctx.beginPath(); ctx.ellipse(-11, 0, 20, 6.5, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = p.color || '#38bdf8';
            ctx.beginPath(); ctx.ellipse(0, 0, 12, 4.2, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.ellipse(2, 0, 6.5, 2, 0, 0, Math.PI * 2); ctx.fill();
        }

        ctx.restore();
    }

    function drawAlienProjectile(ctx, ap) {
        ctx.save();
        ctx.translate(ap.x, ap.y);
        const r = ap.radius || 5;
        const isBoss = r > 10;
        const ag = ctx.createRadialGradient(0, 0, 2, 0, 0, r + 9);
        ag.addColorStop(0, '#ffffff');
        ag.addColorStop(0.45, isBoss ? '#facc15' : '#38bdf8');
        ag.addColorStop(0.8, isBoss ? '#ea580c' : '#0284c7');
        ag.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = ag;
        ctx.beginPath(); ctx.arc(0, 0, r + 9, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }

    // ------------------------------------------------------------
    // Fusion Energy Cells & Ultra Overdrive Cores
    // ------------------------------------------------------------
    function drawEnergy(ctx, en, frame) {
        const isUltra = en.type === 'ultra';
        const bob = Math.sin((frame || 0) * 0.08 + en.x) * 3.5;
        ctx.save();
        ctx.translate(en.x, en.y + bob);

        // Soft glowing aura halo
        const hg = ctx.createRadialGradient(0, 0, 4, 0, 0, isUltra ? 28 : 24);
        hg.addColorStop(0, isUltra ? 'rgba(216, 180, 254, 0.7)' : 'rgba(254, 240, 138, 0.7)');
        hg.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = hg;
        ctx.beginPath(); ctx.arc(0, 0, isUltra ? 28 : 24, 0, Math.PI * 2); ctx.fill();

        ink(ctx, 2.2);
        if (isUltra) {
            // Hexagonal Violet Overdrive Core Crystal
            const cg = ctx.createRadialGradient(-4, -4, 2, 0, 0, 17);
            cg.addColorStop(0, '#f5d0fe');
            cg.addColorStop(0.55, '#a855f7');
            cg.addColorStop(1, '#581c87');
            ctx.fillStyle = cg;
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
                const a = (Math.PI / 3) * i - Math.PI / 6;
                const px = Math.cos(a) * 16, py = Math.sin(a) * 16;
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill(); ctx.stroke();
        } else {
            // Compact Golden Fusion Cell Canister
            ctx.rotate(Math.sin((frame || 0) * 0.05 + en.x) * 0.14);
            ctx.fillStyle = '#e2e8f0';
            ctx.beginPath(); ctx.roundRect(-5, -16, 10, 5, 2); ctx.fill(); ctx.stroke();
            const bg = ctx.createLinearGradient(-10, -12, 10, 14);
            bg.addColorStop(0, '#fef08a');
            bg.addColorStop(0.55, '#facc15');
            bg.addColorStop(1, '#ca8a04');
            ctx.fillStyle = bg;
            ctx.beginPath(); ctx.roundRect(-10, -12, 20, 24, 5); ctx.fill(); ctx.stroke();
        }

        // Crisp white lightning bolt emblem
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(2, -7); ctx.lineTo(-4, 1); ctx.lineTo(0, 1); ctx.lineTo(-2, 8); ctx.lineTo(4.5, -1); ctx.lineTo(0, -1);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    // ------------------------------------------------------------
    // Multi-Layered Sci-Fi Plasma Shockwave Explosions
    // ------------------------------------------------------------
    function drawExplosion(ctx, exp) {
        const p = Math.max(0, Math.min(1, 1 - exp.opacity));
        const r = exp.radius;
        ctx.save();
        ctx.translate(exp.x, exp.y);
        ctx.globalAlpha = Math.max(0, exp.opacity);

        // Outer expanding cyan/amber shockwave ring
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = Math.max(2, 7 * exp.opacity);
        ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();

        // Inner fiery plasma blast radial
        const eg = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r);
        eg.addColorStop(0, '#ffffff');
        eg.addColorStop(0.32, '#fef08a');
        eg.addColorStop(0.65, 'rgba(249, 115, 22, 0.82)');
        eg.addColorStop(1, 'rgba(239, 68, 68, 0)');
        ctx.fillStyle = eg;
        ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();

        // Crisp inner shock ring
        if (p < 0.7) {
            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(0, 0, r * 0.65, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.restore();
    }

    // ------------------------------------------------------------
    // Sleek Rounded Health Bar (only when damaged or forced)
    // ------------------------------------------------------------
    function drawHealthBar(ctx, x, y, w, ratio, forceShow) {
        const clamped = Math.max(0, Math.min(1, ratio));
        if (!forceShow && clamped >= 0.999) return;
        ctx.save();
        ctx.fillStyle = 'rgba(12, 24, 40, 0.85)';
        ctx.beginPath(); ctx.roundRect(x, y, w, 7, 3.5); ctx.fill();
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
        ctx.lineWidth = 1;
        ctx.stroke();

        const barCol = clamped > 0.55 ? '#22c55e' : (clamped > 0.25 ? '#f59e0b' : '#ef4444');
        ctx.fillStyle = barCol;
        ctx.beginPath(); ctx.roundRect(x + 1.5, y + 1.5, Math.max(0, (w - 3) * clamped), 4, 2); ctx.fill();
        ctx.restore();
    }

    // ------------------------------------------------------------
    // Sleek Futuristic Top Bar Chrome
    // ------------------------------------------------------------
    function drawTopBarBackdrop(ctx, width, height) {
        const tg = ctx.createLinearGradient(0, 0, 0, height);
        tg.addColorStop(0, '#0b1526');
        tg.addColorStop(1, '#15253d');
        ctx.fillStyle = tg;
        ctx.fillRect(0, 0, width, height);

        // Glowing cyan lower divider trim
        ctx.fillStyle = 'rgba(56, 189, 248, 0.2)';
        ctx.fillRect(0, height - 4, width, 4);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, height - 1); ctx.lineTo(width, height - 1);
        ctx.stroke();
    }

    // ------------------------------------------------------------
    // Cached Offscreen Canvas Thumbnail Generators (Menus = Single Source of Truth)
    // ------------------------------------------------------------
    function getRobotThumbURL(bot) {
        const renderId = bot.isImitater && bot.targetId != null ? bot.targetId : bot.id;
        const key = renderId + (bot.isImitater ? '_imi' : '');
        if (robotThumbCache[key]) return robotThumbCache[key];

        const cv = document.createElement('canvas');
        cv.width = 96;
        cv.height = 96;
        const c = cv.getContext('2d');
        c.save();
        c.translate(48, 52);
        if (global.HDRobots) {
            global.HDRobots.draw(c, renderId, 1.05, {
                frame: 18,
                isCard: true,
                armed: true,
                multiCount: renderId === 13 ? 5 : 1,
                hpRatio: 1,
                isImitater: !!bot.isImitater
            });
        }
        c.restore();
        const url = cv.toDataURL('image/png');
        robotThumbCache[key] = url;
        return url;
    }

    function getAlienThumbURL(alienType) {
        if (alienThumbCache[alienType]) return alienThumbCache[alienType];

        const cv = document.createElement('canvas');
        cv.width = 96;
        cv.height = 96;
        const c = cv.getContext('2d');
        const bigTypes = { colossus: 0.78, behemoth: 0.82, goliath: 0.88, apex: 0.88 };
        const sc = bigTypes[alienType] || 1.02;
        c.save();
        c.translate(48, 52);
        if (global.HDAliens) {
            global.HDAliens.draw(c, alienType, sc, {
                frame: 12,
                frameX: 12,
                isCard: true,
                hasBalloon: alienType === 'balloon',
                hasPole: alienType === 'polevaulter'
            });
        }
        c.restore();
        const url = cv.toDataURL('image/png');
        alienThumbCache[alienType] = url;
        return url;
    }

    function getRobotIconHTML(bot, isManual) {
        const size = isManual ? 46 : 34;
        const url = getRobotThumbURL(bot);
        const manualBox = isManual
            ? ' flex-shrink:0; background:rgba(43,62,82,0.75); border:1px solid rgba(56,189,248,0.4); border-radius:8px; padding:2px;'
            : '';
        return '<img src="' + url + '" alt="' + (bot.name || 'Bot') + '" width="' + size + '" height="' + size + '" style="display:inline-block; width:' + size + 'px; height:' + size + 'px; object-fit:contain; vertical-align:middle;' + manualBox + '" />';
    }

    function getAlienIconHTML(alien) {
        const url = getAlienThumbURL(alien.type);
        const label = alien.type.charAt(0).toUpperCase() + alien.type.slice(1);
        return '<img src="' + url + '" alt="' + label + '" width="48" height="48" style="display:inline-block; width:48px; height:48px; object-fit:contain; flex-shrink:0; background:#2b3e52; border:1px solid rgba(56,189,248,0.4); border-radius:8px; padding:2px;" />';
    }

    global.HDRenderer = {
        drawBattlefield: drawBattlefield,
        drawCellHover: drawCellHover,
        drawGuardBot: drawGuardBot,
        drawProjectile: drawProjectile,
        drawAlienProjectile: drawAlienProjectile,
        drawEnergy: drawEnergy,
        drawExplosion: drawExplosion,
        drawHealthBar: drawHealthBar,
        drawTopBarBackdrop: drawTopBarBackdrop,
        getRobotIconHTML: getRobotIconHTML,
        getAlienIconHTML: getAlienIconHTML,
        resetVFX: resetVFX,
        addShake: addShake,
        getShakeOffset: getShakeOffset,
        spawnHitSparks: spawnHitSparks,
        spawnBoomParticles: spawnBoomParticles,
        spawnDeathBurst: spawnDeathBurst,
        updateAndDrawParticles: updateAndDrawParticles
    };
})(window);
