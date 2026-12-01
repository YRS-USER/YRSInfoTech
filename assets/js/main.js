(function () {
    const D = window.YRS_DATA || {};
    const $ = s => document.querySelector(s);
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    /* Sticky Topbar Shadow */
    const hdr = $('#siteHeader');
    if (hdr) {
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
        const formatAlt = slug => slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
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

    /* Services Page: Full-Width Editorial Showcase Bands with Custom Flat-Vector Service Animations */
    const getServiceVectorAnimation = (serviceId) => {
        if (serviceId === 'web-design-development') {
            return `
            <svg viewBox="0 0 460 220" preserveAspectRatio="xMidYMid slice" class="w-full h-full object-cover block select-none" role="img" aria-label="Animated Web Design and Development Studio Illustration">
                <rect width="460" height="220" fill="#f4f6fb"/>
                <!-- Subtle ambient dot grid -->
                <g fill="#cbd5e1" opacity="0.55">
                    <circle cx="34" cy="30" r="2"/><circle cx="64" cy="30" r="2"/><circle cx="400" cy="32" r="2"/><circle cx="430" cy="32" r="2"/>
                    <circle cx="34" cy="190" r="2"/><circle cx="430" cy="190" r="2"/>
                </g>

                <!-- Left Color Swatch Fan (UI/UX System) -->
                <g class="svc-anim-fan" style="transform-origin: 82px 86px;">
                    <rect x="64" y="34" width="22" height="58" rx="11" fill="#172b75" transform="rotate(-34 82 86)"/>
                    <rect x="64" y="34" width="22" height="58" rx="11" fill="#ea384c" transform="rotate(-14 82 86)"/>
                    <rect x="64" y="34" width="22" height="58" rx="11" fill="#f59e0b" transform="rotate(6 82 86)"/>
                    <rect x="64" y="34" width="22" height="58" rx="11" fill="#0ea5e9" transform="rotate(26 82 86)"/>
                    <circle cx="82" cy="84" r="5" fill="#ffffff"/>
                </g>

                <!-- Coffee Mug -->
                <circle cx="48" cy="136" r="16" fill="#e2e8f0"/>
                <circle cx="48" cy="136" r="12" fill="#ffffff"/>
                <circle cx="48" cy="136" r="9" fill="#3b2f2f"/>

                <!-- Left Tablet: Wireframe Blocks Animating In -->
                <g transform="translate(66, 134) rotate(-12)">
                    <rect x="0" y="0" width="66" height="50" rx="7" fill="#334155"/>
                    <rect x="5" y="5" width="56" height="40" rx="4" fill="#ffffff"/>
                    <rect x="10" y="10" width="46" height="9" rx="2" fill="#172b75" class="svc-anim-pulse"/>
                    <rect x="10" y="23" width="21" height="16" rx="2" fill="#fee2e2"/>
                    <rect x="35" y="23" width="21" height="16" rx="2" fill="#e0e7ff"/>
                </g>

                <!-- Center Laptop: Responsive Website + Code Preview -->
                <g transform="translate(154, 46)">
                    <!-- Screen Frame -->
                    <rect x="8" y="0" width="136" height="88" rx="8" fill="#1e293b"/>
                    <rect x="14" y="6" width="124" height="76" rx="4" fill="#ffffff"/>
                    <!-- Browser Top Bar -->
                    <rect x="14" y="6" width="124" height="12" rx="3" fill="#172b75"/>
                    <circle cx="21" cy="12" r="2" fill="#ea384c"/>
                    <circle cx="27" cy="12" r="2" fill="#f59e0b"/>
                    <circle cx="33" cy="12" r="2" fill="#22c55e"/>
                    <!-- Hero Banner Inside Browser -->
                    <rect x="20" y="23" width="64" height="24" rx="3" fill="#eef2ff"/>
                    <rect x="25" y="28" width="38" height="4" rx="2" fill="#172b75"/>
                    <rect x="25" y="35" width="26" height="3" rx="1.5" fill="#64748b"/>
                    <rect x="25" y="40" width="18" height="4" rx="2" fill="#ea384c" class="svc-anim-pulse"/>
                    <!-- Right Code Panel Inside Browser -->
                    <rect x="88" y="23" width="44" height="53" rx="3" fill="#0f172a"/>
                    <rect x="93" y="29" width="24" height="3" rx="1.5" fill="#38bdf8" class="svc-anim-bar-1"/>
                    <rect x="93" y="36" width="32" height="3" rx="1.5" fill="#fca5a5" class="svc-anim-bar-2"/>
                    <rect x="93" y="43" width="20" height="3" rx="1.5" fill="#fbbf24" class="svc-anim-bar-3"/>
                    <rect x="93" y="50" width="28" height="3" rx="1.5" fill="#4ade80" class="svc-anim-bar-1"/>
                    <rect x="93" y="57" width="18" height="3" rx="1.5" fill="#38bdf8"/>
                    <!-- Feature Cards Row -->
                    <rect x="20" y="52" width="19" height="24" rx="2.5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
                    <rect x="42" y="52" width="19" height="24" rx="2.5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
                    <rect x="64" y="52" width="19" height="24" rx="2.5" fill="#fff1f2" stroke="#fecdd3" stroke-width="1"/>
                    <!-- Keyboard Base -->
                    <rect x="0" y="88" width="152" height="52" rx="6" fill="#cbd5e1"/>
                    <rect x="12" y="94" width="128" height="28" rx="3" fill="#475569"/>
                    <rect x="56" y="126" width="40" height="10" rx="2" fill="#94a3b8"/>
                </g>

                <!-- Animated Cursor Clicking Live CTA -->
                <g class="svc-anim-cursor">
                    <polygon points="222,86 222,102 226,98 230,105 233,103 229,96 234,96" fill="#0f172a" stroke="#ffffff" stroke-width="1.2"/>
                </g>

                <!-- Right Smartphone: Mobile Responsive Sync -->
                <g transform="translate(342, 92)">
                    <path d="M-28,28 L0,28" stroke="#64748b" stroke-width="2.5" stroke-dasharray="4 3"/>
                    <rect x="0" y="0" width="44" height="76" rx="8" fill="#1e293b"/>
                    <rect x="4" y="7" width="36" height="60" rx="4" fill="#ffffff"/>
                    <rect x="8" y="12" width="28" height="14" rx="2.5" fill="#172b75"/>
                    <rect x="8" y="30" width="28" height="8" rx="2" fill="#ea384c" class="svc-anim-pulse"/>
                    <rect x="8" y="42" width="28" height="10" rx="2" fill="#e2e8f0"/>
                    <rect x="8" y="55" width="18" height="7" rx="2" fill="#22c55e"/>
                </g>

                <!-- Top-Right Speed & SSL Badge -->
                <g transform="translate(324, 28)">
                    <rect x="0" y="0" width="96" height="44" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
                    <circle cx="20" cy="22" r="11" fill="#dcfce7"/>
                    <path d="M15,22 L19,26 L26,18" fill="none" stroke="#16a34a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                    <rect x="38" y="14" width="44" height="5" rx="2.5" fill="#172b75"/>
                    <rect x="38" y="24" width="32" height="4" rx="2" fill="#94a3b8"/>
                </g>

                <!-- Animated Hands Typing on Keyboard -->
                <g class="svc-anim-hand-left">
                    <rect x="166" y="156" width="20" height="48" rx="8" fill="#ea384c"/>
                    <rect x="166" y="152" width="20" height="8" rx="3" fill="#ffffff"/>
                    <circle cx="176" cy="146" r="9" fill="#f1c27d"/>
                </g>
                <g class="svc-anim-hand-right">
                    <rect x="274" y="156" width="20" height="48" rx="8" fill="#ea384c"/>
                    <rect x="274" y="152" width="20" height="8" rx="3" fill="#ffffff"/>
                    <circle cx="284" cy="146" r="9" fill="#f1c27d"/>
                </g>
            </svg>`;
        }

        if (serviceId === 'digital-marketing') {
            return `
            <svg viewBox="0 0 460 220" preserveAspectRatio="xMidYMid slice" class="w-full h-full object-cover block select-none" role="img" aria-label="Animated Digital Marketing, SEO and Paid Ads Desk Illustration">
                <rect width="460" height="220" fill="#f4f6fb"/>

                <!-- Fanning Social Media Channels (Meta, Google, LinkedIn, YouTube) -->
                <g class="svc-anim-fan" style="transform-origin: 96px 86px;">
                    <g transform="rotate(-38 96 86)">
                        <rect x="84" y="28" width="24" height="60" rx="12" fill="#e2e8f0"/>
                        <circle cx="96" cy="40" r="11" fill="#172b75"/>
                        <text x="96" y="44" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800" font-family="sans-serif">in</text>
                    </g>
                    <g transform="rotate(-14 96 86)">
                        <rect x="84" y="28" width="24" height="60" rx="12" fill="#e2e8f0"/>
                        <circle cx="96" cy="40" r="11" fill="#ea384c"/>
                        <polygon points="93,36 102,40 93,44" fill="#ffffff"/>
                    </g>
                    <g transform="rotate(10 96 86)">
                        <rect x="84" y="28" width="24" height="60" rx="12" fill="#e2e8f0"/>
                        <circle cx="96" cy="40" r="11" fill="#0ea5e9"/>
                        <text x="96" y="44" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800" font-family="sans-serif">G</text>
                    </g>
                    <g transform="rotate(34 96 86)">
                        <rect x="84" y="28" width="24" height="60" rx="12" fill="#e2e8f0"/>
                        <circle cx="96" cy="40" r="11" fill="#2563eb"/>
                        <text x="96" y="44" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800" font-family="sans-serif">f</text>
                    </g>
                    <circle cx="96" cy="86" r="5" fill="#ffffff"/>
                </g>

                <!-- Coffee Cup & Stationary -->
                <circle cx="46" cy="44" r="14" fill="#cbd5e1"/>
                <circle cx="46" cy="44" r="10" fill="#3b2f2f"/>

                <!-- Left Tablet Playing Video Ad Campaign -->
                <g transform="translate(56, 118) rotate(-14)">
                    <rect x="0" y="0" width="66" height="52" rx="7" fill="#334155"/>
                    <rect x="5" y="5" width="56" height="42" rx="4" fill="#ffffff"/>
                    <rect x="10" y="10" width="46" height="22" rx="3" fill="#fff1f2"/>
                    <rect x="24" y="14" width="18" height="14" rx="3" fill="#ea384c" class="svc-anim-pulse"/>
                    <polygon points="31,18 37,21 31,24" fill="#ffffff"/>
                    <rect x="10" y="36" width="32" height="3.5" rx="1.5" fill="#94a3b8"/>
                    <rect x="10" y="41" width="22" height="3" rx="1.5" fill="#cbd5e1"/>
                </g>

                <!-- Center Search Engine & Campaign Dashboard Laptop -->
                <g transform="translate(152, 46)">
                    <rect x="8" y="0" width="136" height="88" rx="8" fill="#1e293b"/>
                    <rect x="14" y="6" width="124" height="76" rx="4" fill="#ffffff"/>
                    <!-- Google Search Dots -->
                    <circle cx="52" cy="28" r="4.5" fill="#2563eb"/>
                    <circle cx="64" cy="28" r="4.5" fill="#ea384c"/>
                    <circle cx="76" cy="28" r="4.5" fill="#f59e0b"/>
                    <circle cx="88" cy="28" r="4.5" fill="#2563eb"/>
                    <circle cx="100" cy="28" r="4.5" fill="#16a34a"/>
                    <!-- Search Input Pill -->
                    <rect x="34" y="39" width="84" height="13" rx="6.5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
                    <rect x="42" y="44" width="44" height="3.5" rx="1.75" fill="#172b75" class="svc-anim-bar-1"/>
                    <!-- Top Search Result Rank #1 -->
                    <rect x="34" y="58" width="84" height="16" rx="3" fill="#eef2ff"/>
                    <rect x="40" y="62" width="38" height="3.5" rx="1.75" fill="#172b75"/>
                    <rect x="40" y="68" width="56" height="2.5" rx="1.25" fill="#64748b"/>
                    <rect x="94" y="62" width="18" height="8" rx="4" fill="#ea384c" class="svc-anim-pulse"/>
                    <!-- Keyboard Base -->
                    <rect x="0" y="88" width="152" height="52" rx="6" fill="#cbd5e1"/>
                    <rect x="12" y="94" width="128" height="28" rx="3" fill="#475569"/>
                    <rect x="56" y="126" width="40" height="10" rx="2" fill="#94a3b8"/>
                </g>

                <!-- Animated Cursor Clicking Search Bar -->
                <g class="svc-anim-cursor">
                    <polygon points="244,92 244,108 248,104 252,111 255,109 251,102 256,102" fill="#0f172a" stroke="#ffffff" stroke-width="1.2"/>
                </g>

                <!-- Top-Right Campaign Brief & Leads Sheet -->
                <g transform="translate(320, 26)">
                    <rect x="0" y="0" width="96" height="54" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
                    <rect x="10" y="10" width="32" height="34" rx="3" fill="#fef3c7"/>
                    <circle cx="26" cy="22" r="6" fill="#f59e0b"/>
                    <rect x="48" y="12" width="38" height="4" rx="2" fill="#172b75"/>
                    <rect x="48" y="21" width="30" height="3.5" rx="1.75" fill="#94a3b8"/>
                    <rect x="48" y="29" width="34" height="3.5" rx="1.75" fill="#94a3b8"/>
                    <rect x="48" y="37" width="24" height="6" rx="3" fill="#ea384c"/>
                </g>

                <!-- Right Smartphone Displaying Rising Conversion Bar Chart -->
                <g transform="translate(342, 96)">
                    <path d="M-28,32 L0,32" stroke="#475569" stroke-width="2.5"/>
                    <rect x="0" y="0" width="46" height="78" rx="8" fill="#1e293b"/>
                    <rect x="4" y="7" width="38" height="62" rx="4" fill="#ffffff"/>
                    <rect x="10" y="42" width="6" height="18" rx="1.5" fill="#2563eb" class="svc-anim-bar-1"/>
                    <rect x="19" y="32" width="6" height="28" rx="1.5" fill="#ea384c" class="svc-anim-bar-2"/>
                    <rect x="28" y="20" width="6" height="40" rx="1.5" fill="#16a34a" class="svc-anim-bar-3"/>
                    <rect x="10" y="12" width="24" height="4" rx="2" fill="#172b75"/>
                </g>

                <!-- Animated Hands -->
                <g class="svc-anim-hand-left">
                    <rect x="76" y="158" width="18" height="46" rx="8" fill="#ea384c"/>
                    <rect x="76" y="154" width="18" height="8" rx="3" fill="#ffffff"/>
                    <circle cx="85" cy="148" r="8.5" fill="#f1c27d"/>
                </g>
                <g class="svc-anim-hand-right">
                    <rect x="266" y="156" width="20" height="48" rx="8" fill="#ea384c"/>
                    <rect x="266" y="152" width="20" height="8" rx="3" fill="#ffffff"/>
                    <circle cx="276" cy="146" r="9" fill="#f1c27d"/>
                </g>
            </svg>`;
        }

        return `
        <svg viewBox="0 0 460 220" preserveAspectRatio="xMidYMid slice" class="w-full h-full object-cover block select-none" role="img" aria-label="Animated Content, Reels, Branding and Print Studio Illustration">
            <rect width="460" height="220" fill="#f4f6fb"/>

            <!-- Fanning Brand Color Swatches -->
            <g class="svc-anim-fan" style="transform-origin: 86px 88px;">
                <rect x="74" y="28" width="24" height="62" rx="6" fill="#172b75" transform="rotate(-36 86 88)"/>
                <rect x="74" y="28" width="24" height="62" rx="6" fill="#ea384c" transform="rotate(-12 86 88)"/>
                <rect x="74" y="28" width="24" height="62" rx="6" fill="#f59e0b" transform="rotate(12 86 88)"/>
                <rect x="74" y="28" width="24" height="62" rx="6" fill="#10b981" transform="rotate(36 86 88)"/>
                <circle cx="86" cy="86" r="4.5" fill="#ffffff"/>
            </g>

            <!-- Left Print Brochure & Visiting Cards -->
            <g transform="translate(46, 122) rotate(-10)">
                <rect x="0" y="0" width="76" height="54" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
                <rect x="8" y="8" width="28" height="38" rx="3" fill="#172b75"/>
                <circle cx="22" cy="22" r="7" fill="#ea384c"/>
                <rect x="13" y="34" width="18" height="3" rx="1.5" fill="#ffffff"/>
                <rect x="42" y="10" width="26" height="4" rx="2" fill="#172b75"/>
                <rect x="42" y="18" width="22" height="3" rx="1.5" fill="#94a3b8"/>
                <rect x="42" y="25" width="24" height="3" rx="1.5" fill="#94a3b8"/>
                <rect x="42" y="34" width="18" height="8" rx="4" fill="#ea384c"/>
            </g>

            <!-- Center Video Editing & Reels Production Laptop -->
            <g transform="translate(152, 44)">
                <rect x="8" y="0" width="136" height="90" rx="8" fill="#1e293b"/>
                <rect x="14" y="6" width="124" height="78" rx="4" fill="#0f172a"/>
                <!-- Video Stage Preview -->
                <rect x="20" y="12" width="76" height="44" rx="4" fill="#172b75"/>
                <circle cx="58" cy="34" r="12" fill="#ea384c" class="svc-anim-pulse"/>
                <polygon points="55,29 64,34 55,39" fill="#ffffff"/>
                <!-- Bilingual Tamil / English Tag -->
                <rect x="100" y="12" width="32" height="19" rx="3" fill="#fef3c7"/>
                <text x="116" y="24" text-anchor="middle" fill="#172b75" font-size="8" font-weight="800" font-family="sans-serif">தமிழ்</text>
                <rect x="100" y="35" width="32" height="21" rx="3" fill="#e0e7ff"/>
                <text x="116" y="48" text-anchor="middle" fill="#172b75" font-size="8" font-weight="800" font-family="sans-serif">ENG</text>
                <!-- Animated Timeline Track -->
                <rect x="20" y="61" width="112" height="16" rx="3" fill="#1e293b"/>
                <rect x="24" y="65" width="34" height="8" rx="2" fill="#38bdf8"/>
                <rect x="61" y="65" width="40" height="8" rx="2" fill="#ea384c"/>
                <rect x="104" y="65" width="24" height="8" rx="2" fill="#f59e0b"/>
                <rect x="46" y="60" width="2.5" height="18" fill="#ffffff" class="svc-anim-playhead"/>
                <!-- Keyboard Base -->
                <rect x="0" y="90" width="152" height="50" rx="6" fill="#cbd5e1"/>
                <rect x="12" y="96" width="128" height="26" rx="3" fill="#475569"/>
                <rect x="56" y="126" width="40" height="10" rx="2" fill="#94a3b8"/>
            </g>

            <!-- Top-Right Cinema Camera / Lens Icon -->
            <g transform="translate(332, 28)">
                <rect x="0" y="8" width="68" height="42" rx="8" fill="#1e293b"/>
                <rect x="20" y="2" width="28" height="8" rx="3" fill="#334155"/>
                <circle cx="34" cy="29" r="14" fill="#475569"/>
                <circle cx="34" cy="29" r="9" fill="#0ea5e9" class="svc-anim-pulse"/>
                <circle cx="31" cy="26" r="2.5" fill="#ffffff"/>
                <circle cx="56" cy="16" r="3" fill="#ea384c"/>
            </g>

            <!-- Right Vertical Reel Phone Preview -->
            <g transform="translate(342, 92)">
                <rect x="0" y="0" width="46" height="80" rx="9" fill="#1e293b"/>
                <rect x="4" y="7" width="38" height="64" rx="5" fill="#fff1f2"/>
                <rect x="9" y="13" width="28" height="34" rx="4" fill="#172b75"/>
                <polygon points="20,25 28,30 20,35" fill="#ffffff"/>
                <rect x="9" y="52" width="28" height="4" rx="2" fill="#ea384c" class="svc-anim-bar-1"/>
                <rect x="9" y="59" width="20" height="3.5" rx="1.75" fill="#64748b"/>
            </g>

            <!-- Animated Hands -->
            <g class="svc-anim-hand-left">
                <rect x="166" y="156" width="20" height="48" rx="8" fill="#ea384c"/>
                <rect x="166" y="152" width="20" height="8" rx="3" fill="#ffffff"/>
                <circle cx="176" cy="146" r="9" fill="#f1c27d"/>
            </g>
            <g class="svc-anim-hand-right">
                <rect x="274" y="156" width="20" height="48" rx="8" fill="#ea384c"/>
                <rect x="274" y="152" width="20" height="8" rx="3" fill="#ffffff"/>
                <circle cx="284" cy="146" r="9" fill="#f1c27d"/>
            </g>
        </svg>`;
    };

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
            return `
            <article id="${s.id}" class="${isHighlighted ? 'yrs-card-highlight' : 'yrs-card bg-white'} w-full p-5 sm:p-7 reveal">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
                    <!-- ZONE 1 (4 Cols): Outcome Headline, Problem-to-Solution Narrative & Action CTAs -->
                    <div class="lg:col-span-4 flex flex-col justify-between lg:pr-6 lg:border-r lg:border-slate-200/80">
                        <div>
                            <div class="flex flex-wrap items-center gap-2 mb-3">
                                <span class="w-9 h-9 rounded-lg ${isHighlighted ? 'bg-[#ea384c]' : 'bg-[#172b75]'} text-white flex items-center justify-center text-xs shrink-0">
                                    <i class="fas ${s.icon}"></i>
                                </span>
                                <span class="text-xs font-extrabold uppercase tracking-wider ${isHighlighted ? 'text-[#ea384c]' : 'text-[#172b75]'}">Service ${s.code} · ${esc(s.category)}</span>
                            </div>

                            <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">${esc(s.title)}</h2>
                            <p class="text-sm font-bold text-[#172b75] mb-3">${esc(s.headline)}</p>
                            ${s.challenge ? `<p class="text-xs sm:text-sm bg-[#fff1f2]/80 border-l-3 border-[#ea384c] text-slate-700 px-3 py-2 rounded-r-lg mb-3 leading-relaxed"><strong class="text-[#ea384c]">The Gap:</strong> ${esc(s.challenge)}</p>` : ''}
                            <p class="text-slate-600 text-base leading-relaxed mb-5"><strong class="text-slate-900">Our Solution:</strong> ${esc(s.short)}</p>
                        </div>

                        <div class="flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-100">
                            <button type="button" onclick="requestService('${s.title.replace(/'/g, "\'")}')" class="${isHighlighted ? 'btn-contrast' : 'btn-primary'} !py-2.5 !px-4 !text-sm">
                                <i class="fas fa-paper-plane text-[11px]"></i> Request Quote
                            </button>
                            <a href="https://wa.me/919840046168?text=${encodeURIComponent('Hi YRS Infotech, I am interested in ' + s.title + ' for my business. Can we discuss?')}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#f0fdf4] text-[#15803d] hover:bg-[#16a34a] hover:text-white border border-[#bbf7d0] font-bold !text-sm transition">
                                <i class="fab fa-whatsapp text-sm"></i> WhatsApp
                            </a>
                        </div>
                    </div>

                    <!-- ZONE 2 (4 Cols): Scope Tags & Concrete Business Outcomes -->
                    <div class="lg:col-span-4 flex flex-col justify-between bg-slate-50/90 border border-slate-200/80 rounded-xl p-4 sm:p-5">
                        <div>
                            <div class="flex items-center justify-between gap-2 mb-3">
                                <span class="text-xs font-extrabold uppercase tracking-wider text-[#172b75]">Scope &amp; Specializations</span>
                                <span class="yrs-tag !py-1 !px-2.5 !text-xs bg-[#fff8eb] border border-[#fde68a] text-slate-800">
                                    <i class="far fa-clock mr-1 text-[#172b75]"></i>${esc(s.timeline)}
                                </span>
                            </div>

                            ${s.subServices ? `<div class="flex flex-wrap gap-1.5 mb-4">${s.subServices.map(sub => `<span class="yrs-tag !py-1 !px-2.5 !text-xs bg-white text-[#172b75] border border-[#c7d2fe] shadow-2xs">${esc(sub)}</span>`).join('')}</div>` : ''}
                        </div>

                        <div class="pt-3 border-t border-slate-200/70">
                            <p class="!text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">What You Get</p>
                            <ul class="space-y-2 text-sm text-slate-700">
                                ${s.bullets.map(b => `<li class="flex items-start gap-2"><i class="fas fa-circle-check text-[#ea384c] mt-1 text-xs shrink-0"></i><span>${esc(b)}</span></li>`).join('')}
                            </ul>
                        </div>
                    </div>

                    <!-- ZONE 3 (4 Cols): Full-Fill Animated Service Illustration + Execution Steps Footer -->
                    <div class="lg:col-span-4 flex flex-col">
                        <div class="service-media-stage bg-[#f4f6fb] border border-slate-200 rounded-xl overflow-hidden shadow-sm h-full flex flex-col">
                            <div class="relative flex-1 min-h-[245px] sm:min-h-[270px] w-full overflow-hidden bg-[#f4f6fb]">
                                ${getServiceVectorAnimation(s.id)}

                                <div class="absolute top-2.5 left-2.5 right-2.5 flex flex-wrap items-center justify-between gap-1.5 pointer-events-none">
                                    <span class="yrs-tag !py-1 !px-2.5 !text-xs bg-[#172b75]/95 backdrop-blur-md text-white border border-white/20 shadow-xs">
                                        <i class="fas ${s.icon} text-[#fca5a5] mr-1"></i> ${esc(s.mediaBadge)}
                                    </span>
                                    <span class="yrs-tag !py-1 !px-2.5 !text-xs bg-[#ea384c] text-white shadow-xs">
                                        ${esc(s.metric)}
                                    </span>
                                </div>
                            </div>

                            <div class="bg-white p-3.5 border-t border-slate-200 shrink-0">
                                <p class="!text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Execution Steps</p>
                                <div class="flex flex-nowrap items-center justify-between gap-1 overflow-x-auto no-scrollbar">
                                    ${s.flow.map((step, i) => `<span class="yrs-tag !py-1 !px-2 !text-[11px] xl:!text-xs whitespace-nowrap bg-[#eef2ff] text-[#172b75] shrink-0">${i + 1}. ${esc(step)}</span>${i < s.flow.length - 1 ? '<span class="text-[#ea384c] font-bold !text-xs shrink-0">→</span>' : ''}`).join('')}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </article>`;
        }).join('');
    }

    window.requestService = serviceName => {
        const select = $('#ps');
        if (select) select.value = serviceName;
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

                <div class="work-reveal-body">
                    <div class="work-reveal-details">
                        <div class="work-reveal-details-inner">
                            <div class="flex items-center gap-3.5 mb-5">
                                <div class="bg-white px-3 py-2 rounded-xl shadow-md shrink-0 flex items-center justify-center">
                                    <img src="${w.logo}" alt="${esc(w.title)} Logo" loading="lazy" class="h-9 sm:h-10 w-auto max-w-[115px] object-contain">
                                </div>
                                <h3 class="font-display font-bold text-white text-xl sm:text-2xl tracking-tight leading-snug">${esc(w.title)}</h3>
                            </div>

                            <div class="pt-3.5 border-t border-white/20 flex items-center justify-between gap-3">
                                <a href="${esc(w.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn-contrast !py-2.5 !px-4 !text-xs inline-flex items-center gap-1.5">
                                    <span>View Website</span> <i class="fas fa-arrow-up-right-from-square text-[11px]"></i>
                                </a>
                                <button type="button" onclick="openWork(${i})" class="font-bold text-xs sm:text-sm text-white hover:text-[#fca5a5] inline-flex items-center gap-1.5 transition-colors">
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
            <article class="yrs-card overflow-hidden flex flex-col justify-between bg-white shrink-0 w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                <div>
                    <div class="relative h-52 border-b border-slate-200 overflow-hidden bg-slate-50">
                        ${m.photo
                            ? `<img src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy" class="w-full h-full object-cover object-top">`
                            : getTeamAnimatedAvatar(m.avatarStyle, m.name)
                        }
                        <span class="yrs-tag absolute bottom-3 left-3 bg-[#172b75] text-white !text-xs shadow-xs">${esc(m.dept)}</span>
                    </div>
                    <div class="p-6">
                        <h3 class="card-headline text-xl mb-1">${esc(m.name)}</h3>
                        <p class="text-xs font-extrabold uppercase tracking-wider text-[#ea384c] mb-3">${esc(m.role)}</p>
                        <p class="text-sm text-slate-600 leading-relaxed">${esc(m.bio)}</p>
                    </div>
                </div>
                <div class="px-6 py-3.5 bg-slate-50 border-t border-slate-100 text-xs font-bold text-[#172b75] flex items-center justify-between">
                    <span><i class="fas fa-location-dot text-[#ea384c] mr-1.5"></i>Chennai Studio</span>
                    <span class="text-slate-400">YRS Team</span>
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
                    <p class="text-xs font-extrabold uppercase tracking-wider text-[#ea384c] mb-1.5">${esc(a.org)}</p>
                    <h3 class="card-headline mb-2">${esc(a.title)}</h3>
                    <p class="text-base text-slate-700 leading-relaxed flex-1">${esc(a.desc)}</p>
                </div>
            </article>
        `).join('');
    }

    /* Testimonials Grid */
    const testimonialsGrid = $('#testimonialsGrid');
    if (testimonialsGrid && D.TESTIMONIALS) {
        testimonialsGrid.innerHTML = D.TESTIMONIALS.map(item => `
            <figure class="yrs-card p-5 flex flex-col">
                <div class="flex items-center justify-between mb-3">
                    <span class="w-8 h-8 rounded-lg bg-[#eef2ff] text-[#172b75] flex items-center justify-center text-xs"><i class="fas fa-quote-left"></i></span>
                    <span class="text-[11px] font-semibold text-[#172b75]"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></span>
                </div>
                <blockquote class="text-slate-800 text-base mb-5 flex-1 leading-relaxed">${esc(item.quote)}</blockquote>
                <figcaption class="font-bold text-slate-900 text-base border-t border-slate-100 pt-3.5">
                    ${esc(item.author)}
                    <span class="block font-medium text-sm text-slate-500 mt-0.5">${esc(item.location)}</span>
                </figcaption>
            </figure>
        `).join('');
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
                    <button type="button" class="btn-primary shrink-0 !py-3 !px-5 !text-sm" onclick="openJob('${j.title.replace(/'/g, "\\'")}')">Apply now</button>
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
