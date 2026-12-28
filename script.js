/* ============================================================
   Shamshad V — Robotics Engineer Portfolio
   Main Interaction Layer
============================================================ */

(() => {
    'use strict';

    /* ---------- Header scroll state ---------- */
    const header = document.getElementById('siteHeader');
    const scrollButton = document.getElementById('scrollTop');
    const navLinks = document.querySelectorAll('.navbar a');
    const sections = document.querySelectorAll('section[id]');

    const onScroll = () => {
        const y = window.scrollY;
        header.classList.toggle('scrolled', y > 40);
        scrollButton.style.display = y > 400 ? 'flex' : 'none';

        // Active nav highlight
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop - 130;
            if (y >= top && y < top + section.clientHeight) current = section.id;
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    scrollButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ---------- Mobile nav toggle ---------- */
    const navToggle = document.getElementById('navToggle');
    const navbar = document.getElementById('navbar');
    if (navToggle && navbar) {
        navToggle.addEventListener('click', () => {
            const open = navbar.classList.toggle('active');
            navToggle.classList.toggle('active', open);
            navToggle.setAttribute('aria-expanded', open);
        });
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navbar.classList.remove('active');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* ---------- Cursor glow ---------- */
    const cursor = document.getElementById('cursorGlow');
    if (cursor && matchMedia('(hover: hover) and (pointer: fine)').matches) {
        let tx = 0, ty = 0, cx = 0, cy = 0;
        window.addEventListener('mousemove', (e) => {
            tx = e.clientX; ty = e.clientY;
            cursor.classList.add('active');
        });
        window.addEventListener('mouseleave', () => cursor.classList.remove('active'));
        const loop = () => {
            cx += (tx - cx) * 0.15;
            cy += (ty - cy) * 0.15;
            cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
            requestAnimationFrame(loop);
        };
        loop();
    }

    /* ---------- Typed role in hero ---------- */
    const typedEl = document.getElementById('typedRole');
    if (typedEl) {
        const words = ['Shamshad V', 'a Robotics Engineer', 'a ROS 2 Developer', 'an Embedded Systems Dev'];
        let wi = 0, ci = 0, deleting = false;
        const tick = () => {
            const word = words[wi];
            typedEl.textContent = deleting ? word.slice(0, --ci) : word.slice(0, ++ci);
            let wait = deleting ? 45 : 85;
            if (!deleting && ci === word.length) { wait = 1600; deleting = true; }
            else if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; wait = 300; }
            setTimeout(tick, wait);
        };
        tick();
    }

    /* ---------- Reveal on scroll ---------- */
    const revealTargets = document.querySelectorAll(
        '.focus-card, .skill-card, .project-card, .contact-card, .timeline-item, .stat-box, .about-text, .about-card, .contact-form-wrapper, .graph-container'
    );
    revealTargets.forEach((el, i) => {
        el.classList.add('reveal');
        el.style.transitionDelay = `${(i % 6) * 60}ms`;
    });
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
    revealTargets.forEach(el => io.observe(el));

    /* ---------- Counter animation ---------- */
    const counters = document.querySelectorAll('.counter');
    const counterIO = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseInt(el.dataset.target, 10);
            const suffix = el.dataset.suffix || '';
            const duration = 1500;
            const start = performance.now();
            const step = (now) => {
                const p = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - p, 3);
                el.textContent = Math.floor(eased * target) + suffix;
                if (p < 1) requestAnimationFrame(step);
                else el.textContent = target + suffix;
            };
            requestAnimationFrame(step);
            counterIO.unobserve(el);
        });
    }, { threshold: 0.4 });
    counters.forEach(el => counterIO.observe(el));

    /* ---------- Skill tabs ---------- */
    const skillTabs = document.querySelectorAll('.skill-tab');
    const skillCards = document.querySelectorAll('.skill-card');
    skillTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            skillTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const cat = tab.dataset.category;
            skillCards.forEach(card => {
                const show = cat === 'all' || card.dataset.category === cat;
                card.style.transition = 'opacity 0.35s, transform 0.35s';
                if (show) {
                    card.style.display = 'flex';
                    requestAnimationFrame(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    });
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    setTimeout(() => { card.style.display = 'none'; }, 300);
                }
            });
        });
    });

    /* ---------- Project filters ---------- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const f = btn.dataset.filter;
            projectCards.forEach(card => {
                const show = f === 'all' || card.dataset.category === f;
                card.style.transition = 'opacity 0.35s, transform 0.35s';
                if (show) {
                    card.style.display = 'flex';
                    requestAnimationFrame(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    });
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => { card.style.display = 'none'; }, 300);
                }
            });
        });
    });

    /* ---------- Project modal ---------- */
    const projectDetails = {
        project1: {
            title: 'ROS 2 Autonomous Mobile Robot',
            image: 'project1.png',
            tech: ['ROS 2 (Humble)', 'Gazebo Sim', 'LiDAR Sensor', 'SLAM Toolbox', 'Nav2 Stack', 'C++', 'Linux'],
            overview: 'A Software-in-the-Loop (SIL) simulation stack for a differential drive mobile robot. Configured from scratch using custom URDF descriptions, the robot uses laserscan processing nodes to register mapping scans, localise itself inside pre-built occupancy grids and compute smooth paths that dynamically avoid obstacles.',
            challenges: [
                'Severe noise spikes in raw simulated LiDAR data affecting localisation confidence.',
                'Path planning blockages and stuttering near narrow doorways.',
                'Frame sync latency causing coordinate drift across rapid transform loops.'
            ],
            solutions: [
                'Wrote a custom C++ scan filter node applying statistical filtering to reject outliers.',
                'Tuned the Dynamic Window (DWB) planner parameters and optimised safety inflation radii.',
                'Standardised URDF frame configurations and increased joint publishing rate to 50 Hz.'
            ]
        },
        project2: {
            title: 'Warehouse Delivery Robot',
            image: 'project2.png',
            tech: ['Arduino MCU', 'ESP32 Board', 'C/C++ SDK', 'Ultrasonic Modules', 'FreeRTOS', 'PID Speed Tuning'],
            overview: 'A physical AMR prototype using an ESP32 dual-core processor to handle sensory inputs and motor operations asynchronously. Running FreeRTOS, the firmware guarantees instant response latency for wheel encoder pulses, real-time closed-loop PID velocity control and sensor telemetry uploads over WiFi.',
            challenges: [
                'Blocking ultrasonic read functions causing lag in motor command loops.',
                'Uneven wheel speeds and drift when navigating flat terrains under load.',
                'Logic controller resets triggered by motor current spikes.'
            ],
            solutions: [
                'Built a non-blocking ultrasonic task using ESP32 hardware timer interrupts.',
                'Implemented a closed-loop PID controller reading encoder ticks every 20 ms.',
                'Isolated logic power busses using optocouplers and dedicated capacitors.'
            ]
        },
        project3: {
            title: 'Food Delivery Robot',
            image: 'project3.png',
            tech: ['ROS 2', 'Python', 'WebSockets', 'FastAPI', 'GPS Navigation', 'Extended Kalman Filter'],
            overview: 'A ROS 2 outdoor delivery rover configured with an Extended Kalman Filter (EKF) fusing global GPS updates and local IMU measurements. An integrated FastAPI WebSocket bridge routes live telemetry to a web-based map monitoring dashboard.',
            challenges: [
                'Inaccurate localisation caused by GPS signal reflections in urban environments.',
                'Unstable telemetry delivery under high network latency.',
                'Complex state management for path overrides during safety emergency triggers.'
            ],
            solutions: [
                'Fused wheel odometry, IMU sensors and GPS through a robust EKF node.',
                'Implemented compact binary WebSocket packet formats to minimise transmission overhead.',
                'Architected a hierarchical state machine using ROS 2 lifecycle nodes for fail-safe behaviour.'
            ]
        }
    };

    const projectModal = document.getElementById('projectModal');
    const closeModalBtn = document.getElementById('closeModal');
    const modalBodyContent = document.getElementById('modalBodyContent');

    const openModal = (id) => {
        const d = projectDetails[id];
        if (!d) return;
        modalBodyContent.innerHTML = `
            <img src="${d.image}" alt="${d.title}" class="modal-header-img">
            <h3 class="modal-title">${d.title}</h3>
            <div class="modal-tech-stack tech">${d.tech.map(t => `<span>${t}</span>`).join('')}</div>
            <p class="modal-description">${d.overview}</p>
            <div class="modal-details-grid">
                <div class="modal-detail-col">
                    <h4><i class="fas fa-triangle-exclamation"></i> Challenges Faced</h4>
                    <ul>${d.challenges.map(c => `<li>${c}</li>`).join('')}</ul>
                </div>
                <div class="modal-detail-col">
                    <h4><i class="fas fa-wrench"></i> Solutions Applied</h4>
                    <ul>${d.solutions.map(s => `<li>${s}</li>`).join('')}</ul>
                </div>
            </div>
        `;
        projectModal.classList.add('active');
        projectModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };
    const closeModal = () => {
        projectModal.classList.remove('active');
        projectModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    document.querySelectorAll('.view-details-btn').forEach(btn => {
        btn.addEventListener('click', () => openModal(btn.dataset.project));
    });
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) closeModal();
    });
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && projectModal.classList.contains('active')) closeModal();
    });

    /* ---------- Contact form: opens the visitor's email app ---------- */
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }
            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const subject = document.getElementById('contactSubject').value.trim();
            const message = document.getElementById('contactMessage').value.trim();
            const body = 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message;
            formFeedback.style.display = 'block';
            formFeedback.className = 'form-feedback success';
            formFeedback.textContent = 'Opening your email app — please press Send there to deliver your message.';
            window.location.href = 'mailto:shamshadv085@gmail.com'
                + '?subject=' + encodeURIComponent(subject)
                + '&body=' + encodeURIComponent(body);
        });
    }

    /* ============================================================
       ROS 2 NODE GRAPH CANVAS
    ============================================================ */
    const canvas = document.getElementById('rosNodeGraphCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const baseNodes = [
        { id: '/joy_node',            x: 100, y: 100, r: 26, color: '#06b6d4', type: 'node', details: 'Type: Python Node\nTopic Out: /joy\nRate: 20 Hz' },
        { id: '/teleop_joy',          x: 100, y: 230, r: 26, color: '#06b6d4', type: 'node', details: 'Type: C++ Node\nTopic In: /joy\nTopic Out: /cmd_vel' },
        { id: '/cmd_vel_mux',         x: 290, y: 230, r: 30, color: '#06b6d4', type: 'node', details: 'Type: C++ Node\nTopic In: /cmd_vel\nTopic Out: /cmd_vel_out' },
        { id: '/diff_drive_controller', x: 500, y: 230, r: 34, color: '#06b6d4', type: 'node', details: 'Type: Hardware Controller\nTopic In: /cmd_vel_out\nTopic Out: /odom' },
        { id: '/gazebo_sim',          x: 700, y: 140, r: 38, color: '#8b5cf6', type: 'sim',  details: 'Type: Gazebo Physics Sim\nTopic In: /joint_commands\nTopic Out: /scan, /odom' },
        { id: '/slam_toolbox',        x: 500, y: 350, r: 32, color: '#06b6d4', type: 'node', details: 'Type: SLAM Mapping Node\nTopic In: /scan, /odom\nTopic Out: /map' },
        { id: '/rviz2',               x: 700, y: 350, r: 30, color: '#8b5cf6', type: 'sim',  details: 'Type: RViz2 Visualisation\nTopic In: /map, /tf' }
    ];
    const nodes = baseNodes.map(n => ({ ...n, homeX: n.x, homeY: n.y }));
    const links = [
        { from: '/joy_node', to: '/teleop_joy', topic: '/joy' },
        { from: '/teleop_joy', to: '/cmd_vel_mux', topic: '/cmd_vel' },
        { from: '/cmd_vel_mux', to: '/diff_drive_controller', topic: '/cmd_vel_out' },
        { from: '/diff_drive_controller', to: '/gazebo_sim', topic: '/joint_commands' },
        { from: '/gazebo_sim', to: '/diff_drive_controller', topic: '/odom' },
        { from: '/gazebo_sim', to: '/slam_toolbox', topic: '/scan' },
        { from: '/slam_toolbox', to: '/rviz2', topic: '/map' },
        { from: '/gazebo_sim', to: '/rviz2', topic: '/tf' }
    ];
    const packets = [];

    let dpr = 1, cssW = 0, cssH = 0;
    const resizeCanvas = () => {
        dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        cssW = rect.width; cssH = rect.height;
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
        // Reset transform then apply DPR scale (avoids compounding)
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const mouse = { x: -1000, y: -1000, hover: null, drag: null };
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        if (mouse.drag) {
            mouse.drag.x = Math.max(45, Math.min(cssW - 45, mouse.x));
            mouse.drag.y = Math.max(45, Math.min(cssH - 45, mouse.y));
        } else {
            mouse.hover = null;
            for (const n of nodes) {
                const dx = mouse.x - n.x, dy = mouse.y - n.y;
                if (Math.hypot(dx, dy) < n.r) { mouse.hover = n; break; }
            }
        }
    });
    canvas.addEventListener('mousedown', () => { if (mouse.hover) mouse.drag = mouse.hover; });
    canvas.addEventListener('mouseup', () => { mouse.drag = null; });
    canvas.addEventListener('mouseleave', () => { mouse.x = mouse.y = -1000; mouse.hover = null; mouse.drag = null; });

    const spawnPacket = () => {
        if (packets.length > 22) return;
        const link = links[Math.floor(Math.random() * links.length)];
        packets.push({ link, progress: 0, speed: 0.006 + Math.random() * 0.010 });
    };

    const drawRoundRect = (x, y, w, h, r) => {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
    };

    const draw = () => {
        ctx.clearRect(0, 0, cssW, cssH);

        // Background grid
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.028)';
        ctx.lineWidth = 1;
        const gs = 32;
        for (let x = 0; x < cssW; x += gs) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, cssH); ctx.stroke(); }
        for (let y = 0; y < cssH; y += gs) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cssW, y); ctx.stroke(); }

        // Connections
        links.forEach(link => {
            const a = nodes.find(n => n.id === link.from);
            const b = nodes.find(n => n.id === link.to);
            if (!a || !b) return;
            const active = mouse.hover && (mouse.hover.id === a.id || mouse.hover.id === b.id);
            ctx.strokeStyle = active ? 'rgba(6, 182, 212, 0.6)' : 'rgba(255, 255, 255, 0.09)';
            ctx.lineWidth = active ? 2 : 1.2;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
            ctx.font = "10px 'JetBrains Mono', monospace";
            ctx.fillStyle = active ? 'rgba(6, 182, 212, 0.9)' : 'rgba(255, 255, 255, 0.35)';
            ctx.textAlign = 'center';
            ctx.fillText(link.topic, mx, my - 6);
        });

        // Packets
        if (Math.random() < 0.06) spawnPacket();
        for (let i = packets.length - 1; i >= 0; i--) {
            const p = packets[i];
            const a = nodes.find(n => n.id === p.link.from);
            const b = nodes.find(n => n.id === p.link.to);
            if (!a || !b) { packets.splice(i, 1); continue; }
            p.progress += p.speed;
            if (p.progress >= 1) { packets.splice(i, 1); continue; }
            const px = a.x + (b.x - a.x) * p.progress;
            const py = a.y + (b.y - a.y) * p.progress;
            ctx.save();
            ctx.beginPath();
            ctx.arc(px, py, 4.5, 0, Math.PI * 2);
            ctx.fillStyle = '#10b981';
            ctx.shadowBlur = 14;
            ctx.shadowColor = '#10b981';
            ctx.fill();
            ctx.restore();
        }

        // Nodes
        nodes.forEach(node => {
            const hover = mouse.hover === node;
            const scale = hover ? 1.12 : 1;
            const R = node.r * scale;

            // Outer glow
            ctx.beginPath();
            ctx.arc(node.x, node.y, R + 8, 0, Math.PI * 2);
            ctx.fillStyle = hover ? 'rgba(6, 182, 212, 0.15)' : 'rgba(255, 255, 255, 0.02)';
            ctx.fill();

            // Border
            ctx.beginPath();
            ctx.arc(node.x, node.y, R, 0, Math.PI * 2);
            ctx.fillStyle = '#0b0f1e';
            ctx.fill();
            ctx.strokeStyle = hover ? node.color : 'rgba(255, 255, 255, 0.20)';
            ctx.lineWidth = hover ? 3 : 1.5;
            ctx.stroke();

            // Label
            ctx.font = "11px 'JetBrains Mono', monospace";
            ctx.fillStyle = hover ? '#fff' : 'rgba(255, 255, 255, 0.85)';
            ctx.textAlign = 'center';
            ctx.fillText(node.id, node.x, node.y + 4);

            // Tooltip
            if (hover) {
                const lines = node.details.split('\n');
                const tw = 180, th = lines.length * 16 + 16;
                const tx = Math.min(cssW - tw - 10, node.x + 40);
                const ty = Math.max(10, node.y - th / 2);
                ctx.save();
                ctx.fillStyle = 'rgba(7, 10, 22, 0.95)';
                ctx.strokeStyle = node.color;
                ctx.lineWidth = 1.5;
                ctx.shadowBlur = 20;
                ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
                drawRoundRect(tx, ty, tw, th, 8);
                ctx.fill();
                ctx.stroke();
                ctx.shadowBlur = 0;
                ctx.fillStyle = '#fff';
                ctx.font = "11px 'JetBrains Mono', monospace";
                ctx.textAlign = 'left';
                lines.forEach((line, i) => ctx.fillText(line, tx + 12, ty + 18 + i * 16));
                ctx.restore();
            }
        });

        // Spring back to home positions
        const k = 0.04;
        nodes.forEach(n => {
            if (n !== mouse.drag && n !== mouse.hover) {
                n.x += (n.homeX - n.x) * k;
                n.y += (n.homeY - n.y) * k;
            }
        });

        requestAnimationFrame(draw);
    };
    draw();
})();
