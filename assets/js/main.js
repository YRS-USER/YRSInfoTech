(function () {
    const D = window.YRS_DATA || {};
    const $ = s => document.querySelector(s);
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    /* Sticky Topbar Shadow (bind once across SPA navigations) */
    const hdr = $('#siteHeader');
    if (hdr && !window.__yrsScrollBound) {
        window.__yrsScrollBound = true;
        const onScroll = () => hdr.classList.toggle('scrolled', window.scrollY > 8);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    /* Mobile Drawer */
    const drawer = $('#mobileDrawer');
    const overlay = $('#mobileOverlay');
    const menuBtn = $('#mobileMenuBtn');
    window.toggleMobileMenu = () => drawer && drawer.classList.contains('open') ? closeMobileMenu() : openMobileMenu();
    window.openMobileMenu = () => {
        if (!drawer) return;
        drawer.classList.add('open');
        overlay.classList.add('open');
        menuBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    };
    window.closeMobileMenu = () => {
        if (!drawer) return;
        drawer.classList.remove('open');
        overlay.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    };

    /* Client Logos Marquee (Large Framed Logo Cards across Home & About) */
    const clientTracks = document.querySelectorAll('#clients, .js-client-marquee');
    if (clientTracks.length && D.CLIENT_LOGOS) {
        const formatAlt = slug => slug.replace(/-logo$/, '').replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) + ' Client Logo';
        const logosHtml = D.CLIENT_LOGOS.concat(D.CLIENT_LOGOS).map(n =>
            `<div class="client-logo-card">
                <img src="assets/img/client/${n}.webp" alt="${formatAlt(n)}" loading="lazy" class="client-logo-item">
            </div>`
        ).join('');
        clientTracks.forEach(track => { track.innerHTML = logosHtml; });
    }

    /* Homepage: Boxed 6-Service Overview Cards */
    const svcOverviewGrid = $('#svcOverviewGrid');
    if (svcOverviewGrid && D.SERVICES) {
        svcOverviewGrid.innerHTML = D.SERVICES.map(s => `
            <a href="services.html#${s.id}" class="group yrs-card p-5 flex flex-col justify-between">
                <div>
                    <div class="flex items-center justify-between mb-4">
                        <span class="icon-badge w-10 h-10 rounded-lg bg-[#eef2ff] text-[#172b75] group-hover:bg-[#172b75] group-hover:text-white flex items-center justify-center">
                            <i class="fas ${s.icon} text-sm"></i>
                        </span>
                        <span class="text-xs font-bold px-2.5 py-1 rounded bg-slate-100 text-slate-600 group-hover:bg-[#eef2ff] group-hover:text-[#172b75] transition">${s.code}</span>
                    </div>
                    <h3 class="card-headline mb-2">${esc(s.title)}</h3>
                    <p class="text-slate-600 text-sm leading-relaxed mb-3">${esc(s.short)}</p>
                    <p class="text-xs font-medium text-slate-500">${esc(s.tagline)}</p>
                </div>
                <div class="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#172b75]">
                    <span>Explore workflow</span>
                    <span class="group-hover:translate-x-1 transition-transform">→</span>
                </div>
            </a>
        `).join('');
    }

    /* Services Page: Interactive Multi-Select Scope Builder Cards (No SVG Animations or Execution Steps) */
    const svcShowcaseList = $('#svcShowcaseList');
    const svcJumpBar = $('#svcJumpBar');
    if (svcShowcaseList && D.SERVICES) {
        if (svcJumpBar) {
            svcJumpBar.innerHTML = D.SERVICES.map(s =>
                `<a href="#${s.id}" class="cat-pill">
                    <i class="fas ${s.icon}"></i>
                    <span>${esc(s.title)}</span>
                </a>`
            ).join('');
        }

        svcShowcaseList.innerHTML = D.SERVICES.map((s, idx) => {
            const isHighlighted = idx === 1;
            const subItems = s.subServices || [];
            return `
            <article id="${s.id}" class="group ${isHighlighted ? 'yrs-card-highlight' : 'yrs-card bg-white'} w-full p-5 sm:p-8 reveal" data-service-card="${esc(s.title)}">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                    <!-- LEFT COLUMN (5 Cols): Service Identity, Desktop Gap/Solution & Desktop Deliverables -->
                    <div class="lg:col-span-5 flex flex-col justify-between lg:pr-7 lg:border-r lg:border-slate-200/80">
                        <div>
                            <div class="flex flex-wrap items-center justify-between gap-2.5 mb-4">
                                <div class="flex items-center gap-3">
                                    <span class="svc-icon-pop w-12 h-12 rounded-xl ${isHighlighted ? 'bg-[#172b75] text-white group-hover:bg-[#ea384c]' : 'bg-[#eef2ff] text-[#172b75] group-hover:bg-[#ea384c] group-hover:text-white'} flex items-center justify-center text-base shrink-0 shadow-xs transition-colors">
                                        <i class="fas ${s.icon}"></i>
                                    </span>
                                    <span class="text-xs font-semibold uppercase tracking-wider ${isHighlighted ? 'text-[#ea384c]' : 'text-[#172b75]'}">Service ${s.code} · ${esc(s.category)}</span>
                                </div>
                                <span class="yrs-tag bg-[#fff8eb] border border-[#fde68a] text-slate-800">
                                    <i class="far fa-clock mr-1 text-[#172b75]"></i>${esc(s.timeline)}
                                </span>
                            </div>

                            <h2 class="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight mb-2.5">${esc(s.title)}</h2>
                            <p class="font-medium text-[#172b75] mb-4">${esc(s.headline)}</p>

                            <!-- Desktop-only Gap & Solution details (hidden on mobile view for clean mobile focus) -->
                            <div class="hidden md:block space-y-3 mb-5">
                                ${s.challenge ? `<p class="bg-[#fff1f2]/85 border-l-3 border-[#ea384c] text-slate-700 px-3.5 py-2.5 rounded-r-lg leading-relaxed"><strong class="text-[#ea384c]">The Gap:</strong> ${esc(s.challenge)}</p>` : ''}
                                <p class="text-slate-600 leading-relaxed"><strong class="text-slate-900">Our Solution:</strong> ${esc(s.short)}</p>
                            </div>
                        </div>

                        <!-- Desktop-only What You Get list (hidden on mobile view) -->
                        <div class="hidden md:block pt-4 border-t border-slate-200/75">
                            <p class="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">What You Get</p>
                            <ul class="space-y-2 text-slate-700">
                                ${s.bullets.map(b => `<li class="flex items-start gap-2.5"><i class="fas fa-circle-check text-[#ea384c] mt-1 text-xs shrink-0"></i><span>${esc(b)}</span></li>`).join('')}
                            </ul>
                        </div>
                    </div>

                    <!-- RIGHT COLUMN (7 Cols): Compact Interactive Scope Builder (Zero Unused Space) -->
                    <div class="lg:col-span-7 self-center w-full flex flex-col justify-between bg-slate-50/90 border border-slate-200/90 rounded-2xl p-5 sm:p-6">
                        <div>
                            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                                <span class="text-xs font-semibold uppercase tracking-wider text-[#172b75]">
                                    Select Scope &amp; Specializations
                                </span>
                                <span class="svc-selected-badge yrs-tag bg-white text-[#172b75] border border-[#c7d2fe]">
                                    0 Selected
                                </span>
                            </div>
                            <p class="text-sm text-slate-600 mb-4">Tap one or more deliverables below to customize your enquiry:</p>

                            <!-- Multi-Select Tag Grid -->
                            <div class="flex flex-wrap gap-2.5 mb-5" role="group" aria-label="Select ${esc(s.title)} specializations">
                                ${subItems.map(sub => `
                                    <button type="button"
                                            aria-pressed="false"
                                            data-scope-tag="${esc(sub)}"
                                            class="svc-scope-chip yrs-tag bg-white text-[#172b75] border border-[#cbd5e1] hover:border-[#172b75] transition cursor-pointer select-none">
                                        <i class="fas fa-plus chip-state-icon text-xs text-[#ea384c] transition-transform"></i>
                                        <span>${esc(sub)}</span>
                                    </button>
                                `).join('')}
                            </div>

                            <!-- Compact Live Deliverable Summary Box -->
                            <div class="bg-white border border-slate-200/80 rounded-xl px-4 py-3 mb-5 flex items-start gap-2.5">
                                <i class="fas fa-layer-group text-[#172b75] mt-1 text-xs shrink-0"></i>
                                <p class="svc-live-summary text-sm text-slate-600 leading-relaxed">
                                    <strong class="text-slate-900">Standard Deliverables:</strong> ${esc(s.deliverables)}
                                </p>
                            </div>
                        </div>

                        <!-- Bottom CTA Bar inside the Scope Container -->
                        <div class="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div class="flex flex-wrap items-center gap-3">
                                <button type="button"
                                        data-quote-selected
                                        class="${isHighlighted ? 'btn-contrast' : 'btn-primary'}">
                                    <i class="fas fa-paper-plane text-xs"></i>
                                    <span class="quote-btn-label">Request Quote →</span>
                                </button>
                                <a href="https://wa.me/919840046168?text=${encodeURIComponent('Hi YRS Infotech, I am interested in ' + s.title + ' for my business. Can we discuss?')}"
                                   target="_blank"
                                   rel="noopener noreferrer"
                                   data-wa-selected
                                   data-base-service="${esc(s.title)}"
                                   class="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#f0fdf4] text-[#15803d] hover:bg-[#16a34a] hover:text-white border border-[#bbf7d0] font-semibold transition">
                                    <i class="fab fa-whatsapp text-base"></i>
                                    <span>WhatsApp</span>
                                </a>
                            </div>

                            <button type="button" data-toggle-all-tags class="text-sm font-medium text-[#172b75] hover:text-[#ea384c] underline underline-offset-4 self-start sm:self-center transition">
                                Select all
                            </button>
                        </div>
                    </div>
                </div>
            </article>`;
        }).join('');

        // Wire multi-select scope tag toggling and CTA synchronization on each service card
        svcShowcaseList.querySelectorAll('[data-service-card]').forEach(card => {
            const serviceTitle = card.dataset.serviceCard;
            const chips = Array.from(card.querySelectorAll('.svc-scope-chip'));
            const badge = card.querySelector('.svc-selected-badge');
            const summaryEl = card.querySelector('.svc-live-summary');
            const defaultSummaryHTML = summaryEl ? summaryEl.innerHTML : '';
            const quoteBtn = card.querySelector('[data-quote-selected]');
            const quoteLabel = card.querySelector('.quote-btn-label');
            const waLink = card.querySelector('[data-wa-selected]');
            const toggleAllBtn = card.querySelector('[data-toggle-all-tags]');

            const syncCardSelection = () => {
                const selected = chips
                    .filter(c => c.getAttribute('aria-pressed') === 'true')
                    .map(c => c.dataset.scopeTag);

                if (badge) {
                    badge.textContent = selected.length > 0 ? `${selected.length} Selected` : '0 Selected';
                    badge.className = selected.length > 0
                        ? 'svc-selected-badge yrs-tag bg-[#172b75] text-white border border-[#172b75]'
                        : 'svc-selected-badge yrs-tag bg-white text-[#172b75] border border-[#c7d2fe]';
                }

                if (summaryEl) {
                    summaryEl.innerHTML = selected.length > 0
                        ? `<strong class="text-[#172b75]">Selected Scope (${selected.length}):</strong> ${selected.map(esc).join(' · ')}`
                        : defaultSummaryHTML;
                }

                if (quoteLabel) {
                    quoteLabel.textContent = selected.length > 0
                        ? `Request Quote (${selected.length}) →`
                        : 'Request Quote →';
                }

                if (waLink) {
                    const waMsg = selected.length > 0
                        ? `Hi YRS Infotech, I am interested in ${serviceTitle} (${selected.join(', ')}) for my business. Can we discuss?`
                        : `Hi YRS Infotech, I am interested in ${serviceTitle} for my business. Can we discuss?`;
                    waLink.href = `https://wa.me/919840046168?text=${encodeURIComponent(waMsg)}`;
                }

                if (toggleAllBtn) {
                    toggleAllBtn.textContent = selected.length === chips.length ? 'Clear all' : 'Select all';
                }
            };

            chips.forEach(chip => {
                chip.addEventListener('click', () => {
                    const nextState = chip.getAttribute('aria-pressed') !== 'true';
                    chip.setAttribute('aria-pressed', nextState ? 'true' : 'false');
                    const icon = chip.querySelector('.chip-state-icon');
                    if (nextState) {
                        chip.classList.remove('bg-white', 'text-[#172b75]', 'border-[#cbd5e1]');
                        chip.classList.add('bg-[#172b75]', 'text-white', 'border-[#172b75]', 'shadow-xs');
                        if (icon) {
                            icon.classList.remove('fa-plus', 'text-[#ea384c]');
                            icon.classList.add('fa-check', 'text-[#fde047]');
                        }
                    } else {
                        chip.classList.remove('bg-[#172b75]', 'text-white', 'border-[#172b75]', 'shadow-xs');
                        chip.classList.add('bg-white', 'text-[#172b75]', 'border-[#cbd5e1]');
                        if (icon) {
                            icon.classList.remove('fa-check', 'text-[#fde047]');
                            icon.classList.add('fa-plus', 'text-[#ea384c]');
                        }
                    }
                    syncCardSelection();
                });
            });

            if (toggleAllBtn) {
                toggleAllBtn.addEventListener('click', () => {
                    const allSelected = chips.every(c => c.getAttribute('aria-pressed') === 'true');
                    chips.forEach(chip => {
                        const shouldSelect = !allSelected;
                        chip.setAttribute('aria-pressed', shouldSelect ? 'true' : 'false');
                        const icon = chip.querySelector('.chip-state-icon');
                        if (shouldSelect) {
                            chip.classList.remove('bg-white', 'text-[#172b75]', 'border-[#cbd5e1]');
                            chip.classList.add('bg-[#172b75]', 'text-white', 'border-[#172b75]', 'shadow-xs');
                            if (icon) {
                                icon.classList.remove('fa-plus', 'text-[#ea384c]');
                                icon.classList.add('fa-check', 'text-[#fde047]');
                            }
                        } else {
                            chip.classList.remove('bg-[#172b75]', 'text-white', 'border-[#172b75]', 'shadow-xs');
                            chip.classList.add('bg-white', 'text-[#172b75]', 'border-[#cbd5e1]');
                            if (icon) {
                                icon.classList.remove('fa-check', 'text-[#fde047]');
                                icon.classList.add('fa-plus', 'text-[#ea384c]');
                            }
                        }
                    });
                    syncCardSelection();
                });
            }

            if (quoteBtn) {
                quoteBtn.addEventListener('click', () => {
                    const selected = chips
                        .filter(c => c.getAttribute('aria-pressed') === 'true')
                        .map(c => c.dataset.scopeTag);
                    requestService(serviceTitle, selected);
                });
            }
        });
    }

    window.requestService = (serviceName, selectedScopes = []) => {
        const select = $('#ps');
        if (select) select.value = serviceName;
        const msgBox = $('#pm');
        if (msgBox && Array.isArray(selectedScopes) && selectedScopes.length > 0) {
            msgBox.value = `Interested in ${serviceName}: ${selectedScopes.join(', ')}.`;
        }
        openModal('projModal');
    };

    /* Our Works: Clean Website Screenshot at Rest, Hover Reveals Client Logo, Name & Action Buttons */
    const clientWebsitesGrid = $('#clientWebsitesGrid');
    if (clientWebsitesGrid && D.CLIENT_WEBSITES) {
        const limit = parseInt(clientWebsitesGrid.dataset.limit || '0', 10);
        const list = limit > 0 ? D.CLIENT_WEBSITES.slice(0, limit) : D.CLIENT_WEBSITES;
        clientWebsitesGrid.innerHTML = list.map((w, i) => `
            <article class="group work-reveal-card" tabindex="0">
                <img src="${w.img}" onerror="this.onerror=null; this.src='${w.fallback}';" alt="${esc(w.title)} Website" loading="lazy" class="work-reveal-img">
                <div class="work-reveal-scrim"></div>

                <div class="work-reveal-body w-full">
                    <div class="work-reveal-details w-full">
                        <div class="work-reveal-details-inner w-full">
                            <div class="flex items-center gap-3.5 mb-4 min-h-[54px]">
                                <div class="bg-white px-3 py-2 rounded-xl shadow-md shrink-0 flex items-center justify-center">
                                    <img src="${w.logo}" alt="${esc(w.title)} Logo" loading="lazy" class="h-9 w-auto max-w-[105px] object-contain">
                                </div>
                                <h3 class="font-display font-bold text-white text-lg sm:text-xl tracking-tight leading-snug line-clamp-2">${esc(w.title)}</h3>
                            </div>

                            <div class="pt-3.5 border-t border-white/25 flex items-center justify-between gap-3 w-full">
                                <a href="${esc(w.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn-contrast !py-2.5 !px-4 inline-flex items-center gap-1.5 shrink-0">
                                    <span>View Website</span> <i class="fas fa-arrow-up-right-from-square text-[11px]"></i>
                                </a>
                                <button type="button" onclick="openWork(${i})" class="underline-link-hover font-semibold text-sm text-white bg-[#0b1644]/75 backdrop-blur-xs px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 shrink-0 ml-auto">
                                    <span>Full Details</span> <span>→</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </article>
        `).join('');
    }

    window.openWork = i => {
        const p = (D.CLIENT_WEBSITES || [])[i];
        if (!p) return;
        const img = $('#workImg');
        img.onerror = () => { img.onerror = null; img.src = p.fallback; };
        img.src = p.img;
        img.alt = p.title;
        const logoEl = $('#workLogo');
        if (logoEl && p.logo) {
            logoEl.src = p.logo;
            logoEl.alt = `${p.title} Logo`;
        }
        $('#workCat').textContent = p.cat;
        $('#workT').textContent = p.title;
        $('#workSummary').innerHTML = `
            <span class="block mb-2"><strong class="text-[#172b75]">Our Approach:</strong> ${esc(p.approach)}</span>
            <span class="block"><strong class="text-[#ea384c]">What We Delivered:</strong> ${esc(p.output)}</span>
        `;
        $('#workDeliverables').innerHTML = p.deliverables.map(d => `<li><i class="fas fa-check text-[#172b75] mr-2 text-xs"></i>${esc(d)}</li>`).join('');
        $('#workTools').innerHTML = p.tools.map(t => `<span class="yrs-tag bg-white text-[#172b75] border border-[#c7d2fe]">${esc(t)}</span>`).join('');
        const liveLink = $('#workLiveLink');
        if (liveLink && p.liveUrl) {
            liveLink.href = p.liveUrl;
            liveLink.innerHTML = 'View Live Website <i class="fas fa-arrow-up-right-from-square text-xs ml-1"></i>';
        }
        $('#workCta').onclick = () => {
            closeModal();
            requestService(p.service);
        };
        openModal('workModal');
    };


    /* Meet the Team Carousel with Custom Animated Vector Avatars (About Page) */
    const getTeamAnimatedAvatar = (style, name) => {
        const palettes = {
            'dev-male': { bg: '#eef2ff', ring: '#172b75', shirt: '#172b75', accent: '#38bdf8', skin: '#e8b48a', hair: '#1e293b', female: false, glasses: true },
            'mkt-female': { bg: '#fff1f2', ring: '#ea384c', shirt: '#ea384c', accent: '#fde047', skin: '#eab990', hair: '#1e293b', female: true, glasses: false },
            'design-male': { bg: '#fef3c7', ring: '#f59e0b', shirt: '#0f172a', accent: '#f59e0b', skin: '#dfa67b', hair: '#1e293b', female: false, glasses: false },
            'content-female': { bg: '#ecfeff', ring: '#0ea5e9', shirt: '#172b75', accent: '#fb7185', skin: '#ecc098', hair: '#1e293b', female: true, glasses: true },
            'video-male': { bg: '#f0fdf4', ring: '#16a34a', shirt: '#ea384c', accent: '#4ade80', skin: '#dfa67b', hair: '#1e293b', female: false, glasses: false },
            'client-female': { bg: '#f5f3ff', ring: '#6366f1', shirt: '#4f46e5', accent: '#f43f5e', skin: '#eab990', hair: '#1e293b', female: true, glasses: false }
        };
        const p = palettes[style] || palettes['dev-male'];
        return `
        <svg viewBox="0 0 240 190" class="w-full h-full block select-none" role="img" aria-label="${esc(name)} Animated Avatar">
            <rect width="240" height="190" fill="${p.bg}"/>
            <!-- Orbiting decorative ring & floating badges -->
            <circle cx="120" cy="96" r="68" fill="none" stroke="${p.ring}" stroke-width="1.5" stroke-dasharray="6 5" opacity="0.35" class="team-avatar-orbit"/>
            <circle cx="52" cy="48" r="7" fill="${p.ring}" opacity="0.2" class="svc-anim-pulse"/>
            <circle cx="192" cy="54" r="9" fill="${p.accent}" opacity="0.45" class="svc-anim-pulse"/>
            <rect x="38" y="132" width="12" height="12" rx="3" fill="${p.accent}" opacity="0.5" transform="rotate(18 44 138)"/>
            <rect x="186" y="128" width="14" height="14" rx="7" fill="${p.ring}" opacity="0.22"/>

            <!-- Floating Character Group -->
            <g class="team-avatar-float">
                <!-- Back Hair for Female Avatars -->
                ${p.female ? `<path d="M84,78 C80,115 84,136 94,142 L146,142 C156,136 160,115 156,78 Z" fill="${p.hair}"/>` : ''}

                <!-- Shoulders / Torso -->
                <path d="M68,176 C70,144 90,132 120,132 C150,132 170,144 172,176 Z" fill="${p.shirt}"/>
                <path d="M104,133 L120,152 L136,133" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>

                <!-- Neck -->
                <rect x="110" y="112" width="20" height="24" rx="8" fill="${p.skin}"/>

                <!-- Head -->
                <rect x="92" y="56" width="56" height="64" rx="26" fill="${p.skin}"/>

                <!-- Front Hair -->
                ${p.female
                    ? `<path d="M90,82 C90,54 106,46 120,46 C134,46 150,54 150,82 C144,68 134,64 120,64 C106,64 96,68 90,82 Z" fill="${p.hair}"/>`
                    : `<path d="M91,78 C90,52 106,44 122,44 C138,44 150,54 149,78 C145,64 134,60 120,60 C105,60 95,64 91,78 Z" fill="${p.hair}"/>`
                }

                <!-- Eyes with Blink Animation -->
                <g class="team-avatar-blink" style="transform-origin: 120px 86px;">
                    <circle cx="107" cy="86" r="3.4" fill="#0f172a"/>
                    <circle cx="133" cy="86" r="3.4" fill="#0f172a"/>
                    <circle cx="108" cy="85" r="1" fill="#ffffff"/>
                    <circle cx="134" cy="85" r="1" fill="#ffffff"/>
                </g>

                <!-- Optional Glasses -->
                ${p.glasses ? `
                    <rect x="98" y="79" width="18" height="14" rx="4" fill="none" stroke="#0f172a" stroke-width="2"/>
                    <rect x="124" y="79" width="18" height="14" rx="4" fill="none" stroke="#0f172a" stroke-width="2"/>
                    <line x1="116" y1="86" x2="124" y2="86" stroke="#0f172a" stroke-width="2"/>
                ` : ''}

                <!-- Warm Smile -->
                <path d="M111,101 Q120,109 129,101" fill="none" stroke="#7c2d12" stroke-width="2.5" stroke-linecap="round"/>

                <!-- Friendly Waving Hand -->
                <g class="team-avatar-wave" style="transform-origin: 164px 146px;">
                    <circle cx="166" cy="134" r="9.5" fill="${p.skin}"/>
                    <rect x="159" y="141" width="14" height="22" rx="6" fill="${p.shirt}"/>
                </g>
            </g>
        </svg>`;
    };

    const teamTrack = $('#teamSliderTrack');
    const teamPrevBtn = $('#teamPrevBtn');
    const teamNextBtn = $('#teamNextBtn');
    if (teamTrack && D.TEAM_MEMBERS && D.TEAM_MEMBERS.length) {
        teamTrack.innerHTML = D.TEAM_MEMBERS.map(m => `
            <article class="group team-reveal-card shrink-0 w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]" tabindex="0">
                <div class="team-reveal-media">
                    ${m.photo
                        ? `<img src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy" class="w-full h-full object-cover object-top">`
                        : getTeamAnimatedAvatar(m.avatarStyle, m.name)
                    }
                </div>
                <div class="team-reveal-scrim"></div>

                <div class="team-reveal-body w-full">
                    <div class="team-reveal-details w-full">
                        <div class="team-reveal-details-inner w-full">
                            <span class="yrs-tag !py-1 !px-2.5 !text-xs bg-[#ea384c] text-white mb-2.5 shadow-xs">${esc(m.dept)}</span>
                            <h3 class="font-display font-bold text-white text-xl sm:text-2xl tracking-tight leading-snug">${esc(m.name)}</h3>
                            <p class="text-sm font-semibold text-slate-100 mt-1">${esc(m.role)}</p>
                        </div>
                    </div>
                </div>
            </article>
        `).join('');

        let teamIndex = 0;
        const getVisibleCount = () => {
            if (window.innerWidth >= 1024) return 3;
            if (window.innerWidth >= 640) return 2;
            return 1;
        };

        const updateTeamSlider = () => {
            const cards = teamTrack.children;
            if (!cards.length) return;
            const visible = getVisibleCount();
            const maxIdx = Math.max(0, cards.length - visible);
            if (teamIndex > maxIdx) teamIndex = maxIdx;
            if (teamIndex < 0) teamIndex = 0;

            const cardWidth = cards[0].getBoundingClientRect().width;
            const gap = 24; // gap-6 = 1.5rem = 24px
            teamTrack.style.transform = `translateX(-${teamIndex * (cardWidth + gap)}px)`;

            if (teamPrevBtn) {
                teamPrevBtn.disabled = teamIndex === 0;
                teamPrevBtn.classList.toggle('opacity-45', teamIndex === 0);
                teamPrevBtn.classList.toggle('cursor-not-allowed', teamIndex === 0);
            }
            if (teamNextBtn) {
                teamNextBtn.disabled = teamIndex >= maxIdx;
                teamNextBtn.classList.toggle('opacity-45', teamIndex >= maxIdx);
                teamNextBtn.classList.toggle('cursor-not-allowed', teamIndex >= maxIdx);
            }
        };

        if (teamPrevBtn) {
            teamPrevBtn.addEventListener('click', () => {
                teamIndex -= 1;
                updateTeamSlider();
            });
        }
        if (teamNextBtn) {
            teamNextBtn.addEventListener('click', () => {
                teamIndex += 1;
                updateTeamSlider();
            });
        }
        window.addEventListener('resize', updateTeamSlider);
        setTimeout(updateTeamSlider, 60);
    }

    /* Achievements & Awards Grid */
    const achievementsGrid = $('#achievementsGrid');
    if (achievementsGrid && D.ACHIEVEMENTS) {
        achievementsGrid.innerHTML = D.ACHIEVEMENTS.map(a => `
            <article class="yrs-card overflow-hidden flex flex-col bg-white">
                <div class="relative h-72 sm:h-80 bg-white border-b border-slate-200 p-4 flex items-center justify-center overflow-hidden">
                    <img src="${a.img}" onerror="this.onerror=null; this.src='${a.fallback}';" alt="${esc(a.title)}" loading="lazy" class="w-full h-full object-contain transition-transform duration-500 hover:scale-105">
                    <span class="yrs-tag absolute top-3 left-3 bg-[#172b75] text-white shadow-xs"><i class="fas fa-trophy mr-1 text-[10px] text-[#fde047]"></i> ${esc(a.year)}</span>
                </div>
                <div class="p-6 flex flex-col flex-1 bg-slate-50/40">
                    <p class="text-xs font-semibold uppercase tracking-wider text-[#ea384c] mb-1.5">${esc(a.org)}</p>
                    <h3 class="card-headline mb-2">${esc(a.title)}</h3>
                    <p class="text-base text-slate-700 leading-relaxed flex-1">${esc(a.desc)}</p>
                </div>
            </article>
        `).join('');
    }

    /* Google Reviews & Client Feedback Section (YRS-Styled Cards + Show More Button + Working Google Maps Review Link) */
    const reviewsMount = $('#yrsGoogleReviewsMount');
    if (reviewsMount && D.TESTIMONIALS) {
        const cfg = D.GOOGLE_REVIEWS_CONFIG || {};
        const mapsUrl = cfg.googleMapsReviewsUrl || 'https://www.google.com/maps/place/YRS+infotech+-+Head+Office/@13.0278802,80.2181884,17z/data=!4m8!3m7!1s0x3a5267a0509f6e81:0x687ffcfe551e37e9!8m2!3d13.0278802!4d80.2181884!9m1!1b1!16s%2Fg%2F11j4ldmx9b?entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D';
        const writeReviewUrl = cfg.googleWriteReviewUrl || mapsUrl;
        let showAllReviews = false;

        const googleGIcon = `
            <svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>
                <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/>
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
            </svg>`;

        const starsHtml = (count = 5) => Array.from({ length: count }, () =>
            '<i class="fas fa-star text-[#ea9d16]"></i>'
        ).join('');

        const initials = name => String(name || 'Y')
            .replace(/[^a-zA-Z0-9 ]/g, '')
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(w => w[0])
            .join('')
            .toUpperCase() || 'YR';

        const renderReviewsView = () => {
            const allList = D.TESTIMONIALS;
            const visibleList = showAllReviews ? allList : allList.slice(0, 6);
            const remainingCount = Math.max(0, allList.length - 6);

            reviewsMount.innerHTML = `
                <!-- Google Rating Summary Bar -->
                <div class="yrs-card bg-white p-5 sm:p-6 mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                    <div class="flex flex-wrap items-center gap-4">
                        <div class="w-12 h-12 rounded-2xl bg-[#eef2ff] border border-[#c7d2fe] flex items-center justify-center">
                            ${googleGIcon}
                        </div>
                        <div>
                            <div class="flex flex-wrap items-center gap-2.5">
                                <span class="font-display font-semibold text-xl sm:text-2xl text-[#172b75]">${esc(cfg.rating || '5.0')}</span>
                                <span class="flex items-center gap-1 text-sm">${starsHtml(5)}</span>
                                <a href="${esc(mapsUrl)}" target="_blank" rel="noopener noreferrer" class="yrs-tag bg-[#eef2ff] text-[#172b75] hover:bg-[#172b75] hover:text-white transition">
                                    Verified Google Reviews (${esc(cfg.totalReviews || 51)}) ↗
                                </a>
                            </div>
                            <p class="text-sm text-slate-600 mt-1">
                                <strong class="text-slate-900">${esc(cfg.businessName || 'YRS infotech - Head Office')}</strong> · ${esc(cfg.location || 'West Mambalam, Chennai')}
                            </p>
                        </div>
                    </div>

                    <div class="flex flex-wrap items-center gap-3">
                        <a href="${esc(writeReviewUrl)}"
                           target="_blank"
                           rel="noopener noreferrer"
                           class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-[#172b75] text-sm font-semibold text-[#172b75] transition shadow-2xs">
                            ${googleGIcon}
                            <span>Write a Review on Google</span>
                            <i class="fas fa-arrow-up-right-from-square text-xs opacity-75"></i>
                        </a>
                    </div>
                </div>

                <!-- YRS-Styled Google Review Cards Grid -->
                <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    ${visibleList.map((item, idx) => `
                        <article class="yrs-card bg-white p-5 sm:p-6 flex flex-col justify-between">
                            <div>
                                <div class="flex items-center justify-between gap-2 mb-3.5">
                                    <div class="flex items-center gap-1 text-xs">${starsHtml(item.rating || 5)}</div>
                                    <span class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                                        ${googleGIcon}
                                        <span>Google</span>
                                    </span>
                                </div>
                                <blockquote class="text-slate-800 text-base leading-relaxed mb-5">
                                    ${esc(item.quote)}
                                </blockquote>
                            </div>
                            <div class="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
                                <div class="flex items-center gap-3 min-w-0">
                                    <span class="w-9 h-9 rounded-full ${idx % 2 === 0 ? 'bg-[#172b75] text-white' : 'bg-[#fff1f2] text-[#ea384c] border border-[#fecdd3]'} font-bold text-xs flex items-center justify-center shrink-0">
                                        ${esc(initials(item.author))}
                                    </span>
                                    <div class="min-w-0">
                                        <p class="font-bold text-slate-900 text-sm truncate">${esc(item.author)}</p>
                                        <p class="text-xs text-slate-500 truncate">${esc(item.service || item.location || 'Verified Client')}</p>
                                    </div>
                                </div>
                                ${item.timeAgo ? `<span class="text-[11px] text-slate-400 shrink-0">${esc(item.timeAgo)}</span>` : ''}
                            </div>
                        </article>
                    `).join('')}
                </div>

                <!-- Show More Reviews & View All on Google Maps Controls -->
                <div class="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                    ${remainingCount > 0 ? `
                        <button type="button" id="yrsToggleMoreReviewsBtn" class="btn-primary">
                            <span>${showAllReviews ? 'Show Less Reviews' : `Show More Reviews (+${remainingCount})`}</span>
                            <i class="fas ${showAllReviews ? 'fa-chevron-up' : 'fa-chevron-down'} text-xs"></i>
                        </button>
                    ` : ''}
                    <a href="${esc(mapsUrl)}"
                       target="_blank"
                       rel="noopener noreferrer"
                       class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-300 hover:border-[#172b75] text-sm font-semibold text-[#172b75] transition">
                        ${googleGIcon}
                        <span>Read All ${esc(cfg.totalReviews || 51)} Reviews on Google Maps</span>
                        <i class="fas fa-arrow-up-right-from-square text-xs opacity-75"></i>
                    </a>
                </div>
            `;

            const toggleBtn = document.getElementById('yrsToggleMoreReviewsBtn');
            if (toggleBtn) {
                toggleBtn.addEventListener('click', () => {
                    showAllReviews = !showAllReviews;
                    renderReviewsView();
                    if (!showAllReviews) {
                        const sec = document.getElementById('googleReviewsSection');
                        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                });
            }
        };

        renderReviewsView();
    }

        /* Blog Posts Grid */
    const postGrid = $('#postGrid');
    const postChips = $('#chips');
    if (postGrid && D.POSTS) {
        const limit = parseInt(postGrid.dataset.limit || '0', 10);
        function renderPosts(filter) {
            let list = D.POSTS.map((p, i) => ({ p, i })).filter(o => filter === 'All' || o.p.c === filter);
            if (limit > 0) list = list.slice(0, limit);
            postGrid.innerHTML = list.map(({ p, i }) => `
                <article class="yrs-card p-5 flex flex-col">
                    <div class="flex items-center justify-between gap-2 mb-3">
                        <span class="yrs-tag bg-[#eef2ff] text-[#172b75]">${esc(p.c)}</span>
                        <span class="text-xs text-slate-500">${esc(p.d)}</span>
                    </div>
                    <h3 class="card-headline mb-2.5">${esc(p.t)}</h3>
                    <p class="text-sm text-slate-600 mb-5 flex-1 leading-relaxed">${esc(p.x)}</p>
                    <div class="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2.5">
                            <span class="w-7 h-7 rounded-md bg-[#eef2ff] text-[#172b75] text-xs font-bold flex items-center justify-center"><i class="fas fa-pen-nib text-[10px]"></i></span>
                            <div>
                                <p class="text-xs font-semibold text-slate-900 leading-none">${esc(p.author)}</p>
                                <p class="text-[11px] text-slate-500 mt-0.5">${esc(p.role)}</p>
                            </div>
                        </div>
                        <button type="button" class="font-semibold text-xs text-[#172b75] hover:underline inline-flex items-center gap-1" onclick="openPost(${i})">
                            Read →
                        </button>
                    </div>
                </article>
            `).join('');
        }

        if (postChips) {
            const cats = ['All', ...new Set(D.POSTS.map(p => p.c))];
            postChips.innerHTML = cats.map((c, i) =>
                `<button type="button" class="chip-btn border border-slate-200 bg-white text-slate-700 px-4 py-2.5 rounded-xl text-sm font-bold transition ${i ? 'hover:border-[#172b75]' : 'active'}" aria-pressed="${!i}">${c}</button>`
            ).join('');
            postChips.onclick = e => {
                const b = e.target.closest('.chip-btn');
                if (!b) return;
                document.querySelectorAll('.chip-btn').forEach(x => { x.classList.remove('active'); x.setAttribute('aria-pressed', 'false'); });
                b.classList.add('active');
                b.setAttribute('aria-pressed', 'true');
                renderPosts(b.textContent);
            };
        }
        renderPosts('All');
    }

    window.openPost = i => {
        const p = (D.POSTS || [])[i];
        if (!p) return;
        $('#postTag').textContent = p.c + ' · ' + p.d;
        $('#postT').textContent = p.t;
        $('#postAuthorBar').innerHTML = `
            <span class="w-8 h-8 rounded-md bg-[#eef2ff] text-[#172b75] font-bold flex items-center justify-center text-xs"><i class="fas fa-pen-nib"></i></span>
            <div>
                <p class="font-semibold text-slate-900 text-xs">Published by ${esc(p.author)}</p>
                <p class="text-slate-500 text-xs">${esc(p.role)} · YRS Infotech Chennai</p>
            </div>
        `;
        $('#postB').innerHTML = p.b.map(paragraph => `<p>${esc(paragraph)}</p>`).join('');
        openModal('postModal');
    };

    /* Careers Job List */
    const jobList = $('#jobList');
    if (jobList && D.JOBS) {
        jobList.innerHTML = D.JOBS.map(j => `
            <article class="yrs-card p-5">
                <div class="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
                    <div>
                        <h3 class="card-headline">${esc(j.title)}</h3>
                        <p class="text-xs text-[#172b75] font-semibold uppercase tracking-wider mt-1 mb-2">${esc(j.meta)}</p>
                        <p class="text-base text-slate-700">${esc(j.short)}</p>
                    </div>
                    <button type="button" class="btn-primary shrink-0 !py-3 !px-5" onclick="openJob('${j.title.replace(/'/g, "\\'")}')">Apply now</button>
                </div>
                <details class="mt-4 pt-3.5 border-t border-slate-100 text-sm text-slate-600" open>
                    <summary class="cursor-pointer font-semibold text-slate-800 hover:text-[#172b75] list-none inline-flex items-center gap-1.5 text-xs">
                        <span>Role responsibilities</span> <i class="fas fa-chevron-down text-[10px]"></i>
                    </summary>
                    <p class="mt-2.5 text-base leading-relaxed text-slate-700">${esc(j.details)}</p>
                </details>
            </article>
        `).join('') + `<p class="text-sm text-slate-500 pt-2">Do not see your role? Email your résumé to <a class="text-[#172b75] font-semibold underline" href="mailto:${D.MAIL}?subject=General%20application">${D.MAIL}</a>.</p>`;
    }

    window.openJob = role => {
        const sel = $('#jr');
        if (sel) sel.value = role;
        openModal('jobModal');
    };

    /* Copy Helper */
    window.copyText = (text, label) => {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
            document.execCommand('copy');
            showToast(label, text);
        } catch (err) {
            showToast('Contact info', text);
        }
        document.body.removeChild(ta);
    };

    /* Modals & Form Validation */
    let lastFocused = null;
    let currentModal = null;

    window.openModal = id => {
        const m = $('#' + id);
        if (!m) return;
        lastFocused = document.activeElement;
        currentModal = m;
        currentModal.classList.add('open');
        document.body.style.overflow = 'hidden';
        setTimeout(() => {
            const firstInput = currentModal.querySelector('input, select, button');
            if (firstInput) firstInput.focus();
        }, 40);
    };

    window.closeModal = () => {
        if (!currentModal) return;
        currentModal.classList.remove('open');
        currentModal = null;
        document.body.style.overflow = '';
        if (lastFocused) lastFocused.focus();
    };

    document.querySelectorAll('.modal-hide').forEach(m => {
        m.addEventListener('click', e => { if (e.target === m) closeModal(); });
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            if (currentModal) return closeModal();
            if (drawer && drawer.classList.contains('open')) return closeMobileMenu();
        }
    });

    function showToast(title, body) {
        const tt = $('#tt'), tb = $('#tb'), toast = $('#toast');
        if (!toast) return;
        tt.textContent = title;
        tb.textContent = body;
        toast.classList.add('show');
        clearTimeout(window._toastTimer);
        window._toastTimer = setTimeout(() => toast.classList.remove('show'), 4000);
    }

    function validateForm(form, rules) {
        let valid = true;
        form.querySelectorAll('.err').forEach(el => el.classList.add('hidden'));
        rules.forEach(name => {
            const field = form[name];
            if (!field) return;
            const val = field.value.trim();
            const invalid = !val || (name === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val));
            if (invalid) {
                const errEl = field.closest('div').querySelector('.err');
                if (errEl) errEl.classList.remove('hidden');
                field.classList.add('border-[#172b75]');
                valid = false;
            } else {
                field.classList.remove('border-[#172b75]');
            }
        });
        return valid;
    }

    async function sendDirectEnquiry(form, payload, onSuccessClose) {
        const submitBtn = form.querySelector('button[type="submit"], button:not([type])');
        const originalHtml = submitBtn ? submitBtn.innerHTML : '';
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        }

        try {
            const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(D.MAIL || 'admin@yrsinfotech.com')}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    _captcha: 'false',
                    _template: 'table',
                    ...payload
                })
            });

            if (!res.ok) throw new Error('Network response was not ok');
            if (onSuccessClose) closeModal();
            showToast('Enquiry sent directly!', 'Thank you. Our Chennai team will contact you shortly.');
            form.reset();
        } catch (err) {
            showToast('Could not send online', 'Please tap WhatsApp or call +91 98400 46168 directly.');
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalHtml;
            }
        }
    }

    const projF = $('#projF');
    if (projF) {
        projF.onsubmit = e => {
            e.preventDefault();
            if (!validateForm(projF, ['name', 'email', 'service'])) return;
            sendDirectEnquiry(projF, {
                _subject: 'New Project Enquiry: ' + projF.service.value,
                Name: projF.name.value.trim(),
                Email: projF.email.value.trim(),
                Phone: projF.phone.value.trim() || 'Not provided',
                Service: projF.service.value,
                Message: projF.msg.value.trim() || 'No additional notes'
            }, true);
        };
    }

    const inlineContactForm = $('#inlineContactForm');
    if (inlineContactForm) {
        inlineContactForm.onsubmit = e => {
            e.preventDefault();
            if (!validateForm(inlineContactForm, ['name', 'email', 'service'])) return;
            sendDirectEnquiry(inlineContactForm, {
                _subject: 'Website Enquiry: ' + inlineContactForm.service.value,
                Name: inlineContactForm.name.value.trim(),
                Email: inlineContactForm.email.value.trim(),
                Phone: inlineContactForm.phone.value.trim() || 'Not provided',
                Service: inlineContactForm.service.value,
                Message: inlineContactForm.msg.value.trim() || 'No additional notes'
            }, false);
        };
    }

    const jobF = $('#jobF');
    if (jobF) {
        jobF.onsubmit = e => {
            e.preventDefault();
            if (!validateForm(jobF, ['name', 'email', 'phone'])) return;
            sendDirectEnquiry(jobF, {
                _subject: 'Job Application: ' + jobF.role.value,
                Role: jobF.role.value,
                Name: jobF.name.value.trim(),
                Email: jobF.email.value.trim(),
                Phone: jobF.phone.value.trim(),
                Portfolio_or_LinkedIn: jobF.link.value.trim() || 'Not provided'
            }, true);
        };
    }

    
    
    /* Ensure all FAQ items start closed on page load */
    document.querySelectorAll('details.faq-item').forEach(d => d.removeAttribute('open'));

    /* Scroll Reveal & Counters */
    const revealObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' });

    document.querySelectorAll('.reveal, .reveal-group').forEach(el => revealObs.observe(el));

    const counterObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseFloat(el.dataset.counter);
            const suffix = el.dataset.suffix || '';
            const duration = 1100;
            const start = performance.now();
            const tick = now => {
                const t = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - t, 3);
                el.textContent = Math.round(eased * target) + suffix;
                if (t < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            counterObs.unobserve(el);
        });
    }, { threshold: 0.4 });

    document.querySelectorAll('[data-counter]').forEach(el => counterObs.observe(el));

    /* ==================== SERVICE QUICK CALLBACK MICRO-FORMS ==================== */
    document.querySelectorAll('.js-quick-callback').forEach(cbForm => {
        cbForm.addEventListener('submit', e => {
            e.preventDefault();
            const phoneInput = cbForm.querySelector('input[name="callbackPhone"]');
            const phoneVal = phoneInput ? phoneInput.value.trim() : '';
            if (!phoneVal || phoneVal.replace(/\D/g, '').length < 8) {
                if (phoneInput) phoneInput.focus();
                showToast('Enter a valid number', 'Please provide an 8–10 digit phone or WhatsApp number.');
                return;
            }
            const svcName = cbForm.dataset.service || 'Digital Services';
            sendDirectEnquiry(cbForm, {
                _subject: 'Quick 10-Min Callback Request: ' + svcName,
                Service_Interest: svcName,
                Callback_Phone_or_WhatsApp: phoneVal,
                Source: 'Services Page Quick Audit Callback Bar'
            }, false);
        });
    });

})();
