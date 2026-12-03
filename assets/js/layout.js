(function () {
    // Brand Intro Audio Controller (`assets/audio/yrs-infotech-brand-intro.mp3`)
    // Plays at 1.15x rate so the riser + whoosh crest + tail align seamlessly with the 4.15s reveal -> 0.80s navbar dock.
    let introAudio = null;
    let fadeTimer = null;
    let fadeStartTimer = null;

    const getIntroAudio = () => {
        if (!introAudio) {
            introAudio = new Audio('assets/audio/yrs-infotech-brand-intro.mp3');
            introAudio.preload = 'auto';
            introAudio.playsInline = true;
        }
        return introAudio;
    };

    const stopIntroAudioImmediate = () => {
        if (fadeStartTimer) {
            clearTimeout(fadeStartTimer);
            fadeStartTimer = null;
        }
        if (fadeTimer) {
            clearInterval(fadeTimer);
            fadeTimer = null;
        }
        if (introAudio) {
            introAudio.pause();
            introAudio.currentTime = 0;
        }
    };

    window.playYrsSplashSound = async function () {
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
        const audio = getIntroAudio();
        if (!audio) return false;

        stopIntroAudioImmediate();

        try {
            audio.playbackRate = 1.65;
            audio.volume = 0.90;
            const p = audio.play();
            if (p !== undefined) await p;

            // Fade out smoothly across the final navbar docking tail (4.05s -> 4.95s)
            fadeStartTimer = setTimeout(() => {
                if (!audio || audio.paused) return;
                fadeTimer = setInterval(() => {
                    if (audio.volume > 0.05) {
                        audio.volume = Math.max(0, audio.volume - 0.05);
                    } else {
                        stopIntroAudioImmediate();
                    }
                }, 50);
            }, 2150);

            return true;
        } catch (_) {
            return false;
        }
    };

    // Premium Brand Identity Splash Animation (Runs on Homepage Load, Browser Reload, and Brand Replay)
    const runHomeSplash = () => {
        const existing = document.getElementById('yrsSplash');
        if (existing) existing.remove();

        const splash = document.createElement('div');
        splash.id = 'yrsSplash';
        splash.className = 'yrs-splash';
        splash.setAttribute('role', 'status');
        splash.setAttribute('aria-label', 'YRS Infotech');
        splash.innerHTML = `
            <div class="yrs-splash-backdrop" aria-hidden="true">
                <div class="yrs-splash-grid"></div>
                <div class="yrs-splash-orb yrs-splash-orb-blue"></div>
                <div class="yrs-splash-orb yrs-splash-orb-red"></div>
                <div class="yrs-splash-orb yrs-splash-orb-gold"></div>
                <div class="yrs-splash-halo"></div>
                <span class="yrs-splash-corner tl"></span>
                <span class="yrs-splash-corner tr"></span>
                <span class="yrs-splash-corner bl"></span>
                <span class="yrs-splash-corner br"></span>
            </div>

            <div class="yrs-splash-stage" id="yrsSplashStage">
                <svg id="yrsSplashLogoSvg" class="yrs-logo-formation-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 728 304" width="728" height="304" role="img" aria-label="YRS Infotech">
                    <defs>
                        <!-- Exact geometric clip regions mapped onto the official 728x304 YRS Infotech logo -->
                        <clipPath id="yrsClipTopRed">
                            <polygon points="0,0 352,0 291,36 60,36" />
                        </clipPath>
                        <clipPath id="yrsClipLeftBlue">
                            <polygon points="0,0 60,36 175,235 175,304 0,304" />
                        </clipPath>
                        <clipPath id="yrsClipRightGold">
                            <path fill-rule="evenodd" d="M 352 0 L 352 304 L 175 304 L 175 235 L 291 36 Z M 115 38 L 405 38 L 405 196 L 115 196 Z" />
                        </clipPath>
                        <clipPath id="yrsClipYrsText">
                            <rect x="115" y="38" width="290" height="158" />
                        </clipPath>
                        <clipPath id="yrsClipInfotechText">
                            <rect x="408" y="0" width="320" height="304" />
                        </clipPath>
                    </defs>

                    <!-- Scene 1: Subtle Geometric Triangular Outlines -->
                    <polygon class="yrs-guide-outline" stroke="#e5231b" points="4,2 348,2 290,36 60,36" />
                    <polygon class="yrs-guide-outline" stroke="#232c7d" points="4,2 60,36 174,234 174,300" />
                    <polygon class="yrs-guide-outline" stroke="#ea9d16" points="348,2 290,36 176,234 176,300" />

                    <!-- Scene 2: Three-Colour Geometric Formation (Original Logo Artwork) -->
                    <g class="yrs-part-red" clip-path="url(#yrsClipTopRed)">
                        <image href="assets/img/logo/yrs-infotech-chennai-logo.svg" x="0" y="0" width="728" height="304" preserveAspectRatio="xMidYMid meet" />
                    </g>
                    <g class="yrs-part-blue" clip-path="url(#yrsClipLeftBlue)">
                        <image href="assets/img/logo/yrs-infotech-chennai-logo.svg" x="0" y="0" width="728" height="304" preserveAspectRatio="xMidYMid meet" />
                    </g>
                    <g class="yrs-part-gold" clip-path="url(#yrsClipRightGold)">
                        <image href="assets/img/logo/yrs-infotech-chennai-logo.svg" x="0" y="0" width="728" height="304" preserveAspectRatio="xMidYMid meet" />
                    </g>

                    <!-- Scene 3: Red 'YRS' Lettering Reveal -->
                    <g class="yrs-part-yrs" clip-path="url(#yrsClipYrsText)">
                        <image href="assets/img/logo/yrs-infotech-chennai-logo.svg" x="0" y="0" width="728" height="304" preserveAspectRatio="xMidYMid meet" />
                    </g>

                    <!-- Scene 4: Navy-Blue 'Infotech' Lettering Left-to-Right Reveal -->
                    <g class="yrs-part-infotech" clip-path="url(#yrsClipInfotechText)">
                        <image href="assets/img/logo/yrs-infotech-chennai-logo.svg" x="0" y="0" width="728" height="304" preserveAspectRatio="xMidYMid meet" />
                    </g>
                </svg>
            </div>

            <!-- Subtle Studio Caption & Sleek Continuous Hairline -->
            <div class="yrs-splash-footer" aria-hidden="true">
                <p class="yrs-splash-caption">Your Digital Growth Studio</p>
                <div class="yrs-splash-line-track">
                    <div class="yrs-splash-line-fill"></div>
                </div>
            </div>
        `;
        document.body.prepend(splash);

        const stage = splash.querySelector('#yrsSplashStage');
        const logoSvg = splash.querySelector('#yrsSplashLogoSvg');
        let startedDock = false;
        let finished = false;

        const revealHeaderLogoAndCleanup = () => {
            if (finished) return;
            finished = true;
            const navLogo = document.querySelector('#siteHeader .brand-logo');
            if (navLogo) {
                navLogo.style.transition = 'none';
                navLogo.style.opacity = '1';
                requestAnimationFrame(() => {
                    navLogo.style.opacity = '';
                    navLogo.style.transition = '';
                });
            }
            splash.remove();
        };

        // Scene 5: Hold completed logo briefly (4.15s), then scale & glide cleanly (0.80s) into #siteHeader .brand-logo
        const dockLogoIntoHeader = () => {
            if (startedDock || finished) return;
            startedDock = true;
            splash.classList.add('is-docking');

            const navLogo = document.querySelector('#siteHeader .brand-logo');
            if (navLogo) {
                navLogo.style.transition = 'none';
                navLogo.style.opacity = '0';
            }

            requestAnimationFrame(() => {
                if (navLogo && logoSvg && stage && typeof stage.animate === 'function') {
                    const fromRect = logoSvg.getBoundingClientRect();
                    const toRect = navLogo.getBoundingClientRect();

                    if (fromRect.width > 0 && toRect.width > 0) {
                        const fromCx = fromRect.left + fromRect.width / 2;
                        const fromCy = fromRect.top + fromRect.height / 2;
                        const toCx = toRect.left + toRect.width / 2;
                        const toCy = toRect.top + toRect.height / 2;

                        const dx = toCx - fromCx;
                        const dy = toCy - fromCy;
                        const scale = toRect.height / fromRect.height;

                        const anim = stage.animate(
                            [
                                { transform: 'translate3d(0px, 0px, 0) scale(1)' },
                                { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale})` }
                            ],
                            {
                                duration: 620,
                                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                                fill: 'forwards'
                            }
                        );

                        anim.onfinish = revealHeaderLogoAndCleanup;
                        setTimeout(revealHeaderLogoAndCleanup, 680);
                        return;
                    }
                }
                splash.classList.add('is-hidden');
                setTimeout(revealHeaderLogoAndCleanup, 320);
            });
        };

        const dockDelay = 2250;

        if (document.readyState === 'complete') {
            setTimeout(dockLogoIntoHeader, dockDelay);
        } else {
            window.addEventListener('load', () => {
                setTimeout(dockLogoIntoHeader, dockDelay);
            }, { once: true });
        }

        // Play riser-whoosh audio on load/reload; silently unlock on first interaction if browser blocks unmuted autoplay
        const unlockSplashSound = () => {
            if (document.getElementById('yrsSplash')) {
                window.playYrsSplashSound();
            }
            window.removeEventListener('pointerdown', unlockSplashSound);
            window.removeEventListener('keydown', unlockSplashSound);
        };

        window.playYrsSplashSound().then(played => {
            if (!played && document.getElementById('yrsSplash')) {
                window.addEventListener('pointerdown', unlockSplashSound, { once: true, passive: true });
                window.addEventListener('keydown', unlockSplashSound, { once: true });
            }
        });

        // Reliable fallback if an external asset stalls
        setTimeout(dockLogoIntoHeader, dockDelay + 1000);
    };

    window.replayYrsSplashWithSound = () => {
        runHomeSplash();
    };

    const isHomePage = (document.body && document.body.dataset.page === 'home');
    if (isHomePage) {
        runHomeSplash();
    }
})();

(function () {
    const D = window.YRS_DATA || {};
    const activePage = document.body.dataset.page || 'home';
    const navCls = key => activePage === key ? 'nav-link active' : 'nav-link';
    const mobCls = key => activePage === key ? 'mob-nav-link active' : 'mob-nav-link';

    const headerMount = document.getElementById('siteHeaderMount');
    if (headerMount) {
        headerMount.innerHTML = `
        <header id="siteHeader" class="topbar">
            <div class="container-yrs h-[90px] flex justify-between items-center">
                <a href="index.html" id="yrsHeaderBrandLink" class="flex items-center gap-3" aria-label="YRS Infotech home">
                    <img src="assets/img/logo/yrs-infotech-chennai-logo.svg"
                         onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20650%20220%22%20width%3D%22650%22%20height%3D%22220%22%20fill%3D%22none%22%3E%0A%20%20%3C%21--%20Exact%20Beveled%203-Color%20Inverted%20Triangle%20Emblem%20matching%20YRS%20Infotech%20brand%20mark%20--%3E%0A%20%20%3Cg%20transform%3D%22translate%288%2C%208%29%20scale%280.60%29%22%3E%0A%20%20%20%20%3C%21--%20Top%20Red%20Bevel%20Trapezoid%20--%3E%0A%20%20%20%20%3Cpolygon%20points%3D%220%2C0%20380%2C0%20297%2C48%2083%2C48%22%20fill%3D%22%23e5231b%22/%3E%0A%20%20%20%20%3C%21--%20Left%20Navy%20Blue%20Bevel%20Trapezoid%20--%3E%0A%20%20%20%20%3Cpolygon%20points%3D%220%2C0%2083%2C48%20190%2C233%20190%2C329%22%20fill%3D%22%23232c7d%22/%3E%0A%20%20%20%20%3C%21--%20Right%20Amber-Gold%20Bevel%20Trapezoid%20%28Upper%20segment%20above%20YRS%29%20--%3E%0A%20%20%20%20%3Cpolygon%20points%3D%22380%2C0%20297%2C48%20274%2C88%20329%2C88%22%20fill%3D%22%23ea9d16%22/%3E%0A%20%20%20%20%3C%21--%20Right%20Amber-Gold%20Bevel%20Trapezoid%20%28Lower%20segment%20below%20YRS%29%20--%3E%0A%20%20%20%20%3Cpolygon%20points%3D%22212%2C195%20267%2C195%20190%2C329%20190%2C233%22%20fill%3D%22%23ea9d16%22/%3E%0A%20%20%20%20%3C%21--%20Bold%20Red%20YRS%20Breaking%20Through%20Right%20Edge%20--%3E%0A%20%20%20%20%3Ctext%20x%3D%22128%22%20y%3D%22186%22%20font-family%3D%22Arial%20Black%2C%20%27Plus%20Jakarta%20Sans%27%2C%20Impact%2C%20sans-serif%22%20font-weight%3D%22900%22%20font-size%3D%22132%22%20letter-spacing%3D%22-3%22%20fill%3D%22%23e5231b%22%3EYRS%3C/text%3E%0A%20%20%3C/g%3E%0A%20%20%3C%21--%20Navy%20Blue%20%27Infotech%27%20Wordmark%20beside%20emblem%20--%3E%0A%20%20%3Ctext%20x%3D%22284%22%20y%3D%22130%22%20font-family%3D%22%27Plus%20Jakarta%20Sans%27%2C%20Arial%2C%20sans-serif%22%20font-weight%3D%22800%22%20font-size%3D%2268%22%20letter-spacing%3D%22-1.5%22%20fill%3D%22%23232c7d%22%3EInfotech%3C/text%3E%0A%3C/svg%3E';"
                         alt="YRS Infotech" class="brand-logo">
                </a>

                <nav class="hidden lg:flex gap-7 xl:gap-9 items-center whitespace-nowrap" aria-label="Primary">
                    <a href="index.html" class="${navCls('home')}">Home</a>
                    <a href="services.html" class="${navCls('services')}">Services</a>
                    <a href="our-works.html" class="${navCls('our-works')}">Our Works</a>
                    <a href="about.html" class="${navCls('about')}">About</a>
                    <!-- <a href="careers.html" class="${navCls('careers')}">Careers</a> -->
                    <a href="contact.html" class="${navCls('contact')}">Contact</a>
                </nav>

                <!-- Icon-Only Hamburger Button (No 'Menu' Text) -->
                <button id="mobileMenuBtn" class="lg:hidden hamb-btn" onclick="toggleMobileMenu()" aria-label="Open navigation" aria-expanded="false" aria-controls="mobileDrawer">
                    <i class="fas fa-bars"></i>
                </button>
            </div>
        </header>

        <div id="mobileOverlay" class="overlay fixed inset-0 bg-slate-900/40 z-50 lg:hidden" onclick="closeMobileMenu()"></div>
        <aside id="mobileDrawer" class="drawer fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white z-50 lg:hidden shadow-2xl border-l border-slate-200 overflow-y-auto" aria-label="Mobile navigation">
            <div class="flex justify-between items-center p-5 border-b border-slate-200">
                <img src="assets/img/logo/yrs-infotech-chennai-logo.svg"
                     onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20650%20220%22%20width%3D%22650%22%20height%3D%22220%22%20fill%3D%22none%22%3E%0A%20%20%3C%21--%20Exact%20Beveled%203-Color%20Inverted%20Triangle%20Emblem%20matching%20YRS%20Infotech%20brand%20mark%20--%3E%0A%20%20%3Cg%20transform%3D%22translate%288%2C%208%29%20scale%280.60%29%22%3E%0A%20%20%20%20%3C%21--%20Top%20Red%20Bevel%20Trapezoid%20--%3E%0A%20%20%20%20%3Cpolygon%20points%3D%220%2C0%20380%2C0%20297%2C48%2083%2C48%22%20fill%3D%22%23e5231b%22/%3E%0A%20%20%20%20%3C%21--%20Left%20Navy%20Blue%20Bevel%20Trapezoid%20--%3E%0A%20%20%20%20%3Cpolygon%20points%3D%220%2C0%2083%2C48%20190%2C233%20190%2C329%22%20fill%3D%22%23232c7d%22/%3E%0A%20%20%20%20%3C%21--%20Right%20Amber-Gold%20Bevel%20Trapezoid%20%28Upper%20segment%20above%20YRS%29%20--%3E%0A%20%20%20%20%3Cpolygon%20points%3D%22380%2C0%20297%2C48%20274%2C88%20329%2C88%22%20fill%3D%22%23ea9d16%22/%3E%0A%20%20%20%20%3C%21--%20Right%20Amber-Gold%20Bevel%20Trapezoid%20%28Lower%20segment%20below%20YRS%29%20--%3E%0A%20%20%20%20%3Cpolygon%20points%3D%22212%2C195%20267%2C195%20190%2C329%20190%2C233%22%20fill%3D%22%23ea9d16%22/%3E%0A%20%20%20%20%3C%21--%20Bold%20Red%20YRS%20Breaking%20Through%20Right%20Edge%20--%3E%0A%20%20%20%20%3Ctext%20x%3D%22128%22%20y%3D%22186%22%20font-family%3D%22Arial%20Black%2C%20%27Plus%20Jakarta%20Sans%27%2C%20Impact%2C%20sans-serif%22%20font-weight%3D%22900%22%20font-size%3D%22132%22%20letter-spacing%3D%22-3%22%20fill%3D%22%23e5231b%22%3EYRS%3C/text%3E%0A%20%20%3C/g%3E%0A%20%20%3C%21--%20Navy%20Blue%20%27Infotech%27%20Wordmark%20beside%20emblem%20--%3E%0A%20%20%3Ctext%20x%3D%22284%22%20y%3D%22130%22%20font-family%3D%22%27Plus%20Jakarta%20Sans%27%2C%20Arial%2C%20sans-serif%22%20font-weight%3D%22800%22%20font-size%3D%2268%22%20letter-spacing%3D%22-1.5%22%20fill%3D%22%23232c7d%22%3EInfotech%3C/text%3E%0A%3C/svg%3E';"
                     alt="YRS Infotech" class="h-12 w-auto">
                <button onclick="closeMobileMenu()" class="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[#fff1f2] hover:text-[#ea384c] text-slate-700 transition" aria-label="Close navigation">
                    <i class="fas fa-times text-lg"></i>
                </button>
            </div>
            <nav class="p-5 flex flex-col gap-1.5" aria-label="Mobile">
                <a href="index.html" class="${mobCls('home')}"><span>Home</span><span class="text-xs opacity-75">→</span></a>
                <a href="services.html" class="${mobCls('services')}"><span>Services</span><span class="text-xs opacity-75">→</span></a>
                <a href="our-works.html" class="${mobCls('our-works')}"><span>Our Works</span><span class="text-xs opacity-75">→</span></a>
                <a href="about.html" class="${mobCls('about')}"><span>About</span><span class="text-xs opacity-75">→</span></a>
                <!-- <a href="careers.html" class="${mobCls('careers')}"><span>Careers</span><span class="text-xs opacity-75">→</span></a> -->
                <a href="contact.html" class="${mobCls('contact')}"><span>Contact</span><span class="text-xs opacity-75">→</span></a>
            </nav>
        </aside>`;

        const brandLink = document.getElementById('yrsHeaderBrandLink');
        if (brandLink) {
            brandLink.addEventListener('click', (e) => {
                if (document.body && document.body.dataset.page === 'home' && typeof window.replayYrsSplashWithSound === 'function') {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    window.replayYrsSplashWithSound();
                }
            });
        }
    }

    const footerMount = document.getElementById('siteFooterMount');
    if (footerMount) {
        footerMount.innerHTML = `
        <footer class="yrs-footer-solid yrs-blue-surface text-slate-100 py-10 sm:py-12 border-t border-[#0e1c54]">
            <div class="container-yrs">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-6 border-b border-white/15 items-start">
                    <!-- Brand & Both Chennai Office Addresses (5 Cols on Desktop) -->
                    <div class="lg:col-span-5 flex flex-col justify-between gap-4">
                        <a href="index.html" class="footer-logo-glass self-start shrink-0" aria-label="YRS Infotech home">
                            <img src="assets/img/logo/yrs-infotech-chennai-logo.svg"
                                 alt="YRS Infotech" class="footer-logo-clear">
                        </a>
                        <div class="grid sm:grid-cols-2 gap-3 text-sm">
                            <div class="bg-white/5 border border-white/10 rounded-xl p-3">
                                <p class="font-bold text-white uppercase tracking-wider text-xs mb-1">
                                    <i class="fas fa-location-dot text-[#ea384c] mr-1.5"></i>Head Office · West Mambalam
                                </p>
                                <p class="text-slate-300 leading-relaxed">No:10/1, Jayaram Street, Ethiraj Nagar, West Mambalam, Chennai 600033</p>
                            </div>
                            <div class="bg-white/5 border border-white/10 rounded-xl p-3">
                                <p class="font-bold text-white uppercase tracking-wider text-xs mb-1">
                                    <i class="fas fa-building text-[#ea384c] mr-1.5"></i>Branch Office · West Mambalam
                                </p>
                                <p class="text-slate-300 leading-relaxed">20, Annamalai Nagar 3rd St, Ethiraj Nagar, West Mambalam, Chennai 600033</p>
                            </div>
                        </div>
                    </div>

                    <!-- Enlarged Quick Links -->
                    <div class="lg:col-span-4 lg:flex lg:flex-col lg:items-center">
                        <div class="w-full sm:w-auto">
                            <h4 class="text-white font-bold text-sm sm:text-base uppercase tracking-[0.14em] mb-4 lg:text-center">Quick Links</h4>
                            <ul class="grid grid-cols-2 w-full sm:w-max gap-x-10 sm:gap-x-12 gap-y-3">
                                <li><a class="footer-link footer-quick-link" href="index.html">Home</a></li>
                                <li><a class="footer-link footer-quick-link" href="services.html">Services</a></li>
                                <li><a class="footer-link footer-quick-link" href="our-works.html">Our Works</a></li>
                                <li><a class="footer-link footer-quick-link" href="about.html">About</a></li>
                                <li><a class="footer-link footer-quick-link" href="contact.html">Contact</a></li>
                                <li><button type="button" onclick="openModal('projModal')" class="footer-link footer-quick-link text-left">Get a Quote</button></li>
                            </ul>
                        </div>
                    </div>

                    <!-- Connect (3 Cols on Desktop) -->
                    <div class="lg:col-span-3 pt-2 md:pt-0 border-t border-white/10 md:border-t-0">
                        <h4 class="text-white font-bold text-sm sm:text-base uppercase tracking-[0.14em] mb-4">Connect</h4>
                        <div class="flex flex-wrap lg:flex-col items-center lg:items-start justify-between gap-3.5">
                            <ul class="space-y-2.5 text-sm sm:text-base">
                                <li><a class="footer-link" href="mailto:admin@yrsinfotech.com">admin@yrsinfotech.com</a></li>
                                <li><a class="footer-link" href="tel:+919840046168">+91 98400 46168</a></li>
                            </ul>
                            <div class="flex gap-2 shrink-0">
                                <a href="https://www.facebook.com/profile.php?id=61575268995037" target="_blank" rel="noopener noreferrer" class="w-8 h-8 rounded-lg bg-white/10 border border-white/20 hover:bg-[#ea384c] hover:border-[#ea384c] text-white flex items-center justify-center transition" aria-label="Facebook"><i class="fab fa-facebook-f text-xs"></i></a>
                                <a href="https://www.instagram.com/yrsinfotech/" target="_blank" rel="noopener noreferrer" class="w-8 h-8 rounded-lg bg-white/10 border border-white/20 hover:bg-[#ea384c] hover:border-[#ea384c] text-white flex items-center justify-center transition" aria-label="Instagram"><i class="fab fa-instagram text-xs"></i></a>
                                <a href="https://www.linkedin.com/company/yrs-infotech" target="_blank" rel="noopener noreferrer" class="w-8 h-8 rounded-lg bg-white/10 border border-white/20 hover:bg-[#ea384c] hover:border-[#ea384c] text-white flex items-center justify-center transition" aria-label="LinkedIn"><i class="fab fa-linkedin-in text-xs"></i></a>
                                <a href="https://wa.me/919840046168" target="_blank" rel="noopener noreferrer" class="w-8 h-8 rounded-lg bg-white/10 border border-white/20 hover:bg-[#ea384c] hover:border-[#ea384c] text-white flex items-center justify-center transition" aria-label="WhatsApp"><i class="fab fa-whatsapp text-xs"></i></a>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Compact Copyright Bar with right clearance so floating buttons never overlap -->
                <div class="pt-4 pr-16 lg:pr-20 flex flex-row justify-between items-center gap-2 text-sm text-slate-200">
                    <p>© 2026 YRS Infotech Pvt. Ltd.</p>
                    <a href="#top" class="footer-link text-xs shrink-0">Back to top ↑</a>
                </div>
            </div>
        </footer>

        <!-- FIXED BOTTOM-RIGHT CALL & WHATSAPP QUICK ACTIONS -->
        <div class="fab-dock" aria-label="Quick Contact Actions">
            <a href="tel:+919840046168" class="fab-btn fab-call" aria-label="Call YRS Infotech">
                <i class="fas fa-phone text-lg"></i>
                <span class="fab-tooltip"><span class="inline-block w-2 h-2 rounded-full bg-[#ea384c] mr-1.5"></span>Hey, I am interested in your services · Call Now</span>
            </a>
            <a href="https://wa.me/919840046168?text=Hey%2C%20I%20am%20interested%20in%20your%20services." target="_blank" rel="noopener noreferrer" class="fab-btn fab-wa" aria-label="Chat on WhatsApp">
                <i class="fab fa-whatsapp"></i>
                <span class="fab-tooltip"><span class="inline-block w-2 h-2 rounded-full bg-[#16a34a] mr-1.5"></span>Hey, I am interested in your services</span>
            </a>
        </div>`;
    }

    const modalsMount = document.getElementById('globalModalsMount');
    if (modalsMount) {
        modalsMount.innerHTML = `
        <!-- START A PROJECT MODAL -->
        <div id="projModal" class="modal-hide fixed inset-0 z-[60] bg-slate-900/45 items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="projT">
            <div class="modal-box bg-white rounded-2xl max-w-md w-full p-7 relative max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200">
                <button class="absolute top-4 right-4 w-9 h-9 rounded-lg hover:bg-[#fff1f2] hover:text-[#ea384c] text-slate-600 transition" onclick="closeModal()" aria-label="Close"><i class="fas fa-times"></i></button>
                <span class="eyebrow-label mb-2">Start a Project</span>
                <h3 id="projT" class="font-bold text-slate-900 text-2xl mb-1">Discuss your project</h3>
                <p class="text-sm text-slate-500 mb-5">Fill in your project details and send your enquiry directly to <strong>admin@yrsinfotech.com</strong>.</p>
                <form id="projF" class="space-y-4" novalidate>
                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1" for="pn">Your name</label>
                        <input id="pn" name="name" class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#ea384c]" autocomplete="name" placeholder="Full name">
                        <p class="err hidden text-xs text-[#ea384c] font-semibold mt-1">Please enter your name.</p>
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1" for="pe">Work email</label>
                        <input id="pe" name="email" type="email" class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#ea384c]" autocomplete="email" placeholder="you@company.com">
                        <p class="err hidden text-xs text-[#ea384c] font-semibold mt-1">Please enter a valid email address.</p>
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1" for="pp">Phone <span class="text-slate-400 font-normal">(optional)</span></label>
                        <input id="pp" name="phone" type="tel" class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#ea384c]" autocomplete="tel" placeholder="+91 98400 00000">
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1" for="ps">Service needed</label>
                        <select id="ps" name="service" class="w-full pl-3.5 pr-11 py-2.5 border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#ea384c]">
                            <option value="">Choose a service</option>
                            ${(D.SERVICES || []).map(s => `<option>${s.title}</option>`).join('')}
                        </select>
                        <p class="err hidden text-xs text-[#ea384c] font-semibold mt-1">Please choose a service.</p>
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1" for="pm">About your project <span class="text-slate-400 font-normal">(optional)</span></label>
                        <textarea id="pm" name="msg" rows="3" class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#ea384c]" placeholder="Website goals, campaign target, or timeline…"></textarea>
                    </div>
                    <button class="btn-contrast w-full">Send Enquiry →</button>
                </form>
            </div>
        </div>

        <!-- PROJECT DETAIL MODAL -->
        <div id="workModal" class="modal-hide fixed inset-0 z-[60] bg-slate-900/45 items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="workT">
            <div class="modal-box bg-white rounded-2xl max-w-2xl w-full overflow-hidden relative max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200">
                <button class="absolute top-4 right-4 z-10 w-9 h-9 rounded-lg bg-white hover:bg-[#fff1f2] hover:text-[#ea384c] text-slate-700 border border-slate-200 flex items-center justify-center transition" onclick="closeModal()" aria-label="Close"><i class="fas fa-times"></i></button>
                <div class="relative h-56 sm:h-64 bg-slate-100 border-b border-slate-200">
                    <img id="workImg" src="" alt="" class="w-full h-full object-cover object-top">
                    <div class="absolute bottom-4 left-6 bg-white/95 backdrop-blur-xs px-3.5 py-2 rounded-xl border border-slate-200 shadow-md">
                        <img id="workLogo" src="" alt="" class="h-9 w-auto max-w-[140px] object-contain">
                    </div>
                </div>
                <div class="p-6 sm:p-8">
                    <span id="workCat" class="inline-block px-2.5 py-1 rounded bg-[#fff1f2] text-[#ea384c] text-xs font-bold uppercase tracking-wider mb-2"></span>
                    <h3 id="workT" class="font-bold text-slate-900 text-2xl leading-tight mb-3"></h3>
                    <p id="workSummary" class="text-slate-600 text-sm leading-relaxed mb-6"></p>
                    <div class="grid sm:grid-cols-2 gap-4 mb-6">
                        <div class="bg-slate-50 rounded-xl p-4 border border-slate-200">
                            <p class="text-xs font-bold uppercase tracking-wider text-[#172b75] mb-2">Deliverables</p>
                            <ul id="workDeliverables" class="space-y-1.5 text-sm text-slate-700"></ul>
                        </div>
                        <div class="bg-[#eef2ff] rounded-xl p-4 border border-[#c7d2fe]">
                            <p class="text-xs font-bold uppercase tracking-wider text-[#172b75] mb-2">Platforms &amp; Tools</p>
                            <div id="workTools" class="flex flex-wrap gap-1.5"></div>
                        </div>
                    </div>
                    <div class="pt-5 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <p class="text-sm font-medium text-slate-700">Need a similar website or campaign?</p>
                        <button id="workCta" type="button" class="btn-contrast w-full sm:w-auto">Discuss similar scope</button>
                    </div>
                </div>
            </div>
        </div>

        `;
    }

})();


/* ==================== ZERO-RELOAD SMOOTH CLIENT-SIDE PAGE NAVIGATION ==================== */
(function () {
    if (!window.history || !window.fetch || !window.DOMParser) return;

    const LOCAL_PAGES = new Set([
        '', 'index.html', 'services.html', 'our-works.html', 'about.html', 'careers.html', 'contact.html'
    ]);

    let isNavigating = false;

    const getCleanFileName = (urlObj) => {
        const parts = urlObj.pathname.split('/');
        return parts[parts.length - 1] || 'index.html';
    };

    const syncActiveNav = (newPageKey) => {
        document.body.dataset.page = newPageKey;
        document.querySelectorAll('.nav-link').forEach(link => {
            const href = link.getAttribute('href') || '';
            const key = href === 'index.html' ? 'home' : href.replace('.html', '');
            link.classList.toggle('active', key === newPageKey);
        });
        document.querySelectorAll('.mob-nav-link').forEach(link => {
            const href = link.getAttribute('href') || '';
            const key = href === 'index.html' ? 'home' : href.replace('.html', '');
            link.classList.toggle('active', key === newPageKey);
        });
    };

    const reinitDynamicWidgets = () => {
        // Re-run main.js dynamic renderers (client marquee, service scope builder, works, team slider, achievements, testimonials, counters, reveal observer)
        const oldMain = document.querySelector('script[src="assets/js/main.js"]');
        if (oldMain) {
            const freshScript = document.createElement('script');
            freshScript.src = 'assets/js/main.js';
            oldMain.replaceWith(freshScript);
        }
    };

    const navigateWithoutReload = async (targetUrl, pushState = true) => {
        if (isNavigating) return;
        isNavigating = true;

        try {
            const res = await fetch(targetUrl.href, { credentials: 'same-origin' });
            if (!res.ok) {
                window.location.href = targetUrl.href;
                return;
            }
            const htmlText = await res.text();
            const doc = new DOMParser().parseFromString(htmlText, 'text/html');
            const incomingMain = doc.querySelector('main#main');
            const currentMain = document.querySelector('main#main');

            if (!incomingMain || !currentMain) {
                window.location.href = targetUrl.href;
                return;
            }

            if (typeof window.closeMobileMenu === 'function') {
                window.closeMobileMenu();
            }

            // Smooth subtle fade swap of <main> without touching the header or re-triggering splash
            currentMain.style.transition = 'opacity 0.16s ease';
            currentMain.style.opacity = '0.25';

            await new Promise(r => setTimeout(r, 140));

            document.title = doc.title || document.title;
            const newPageKey = (doc.body && doc.body.dataset.page) || 'home';
            currentMain.innerHTML = incomingMain.innerHTML;
            syncActiveNav(newPageKey);

            // Execute any page-specific inline scripts inside the fetched document (e.g. contact.html map switcher)
            doc.querySelectorAll('body > script:not([src])').forEach(s => {
                const inlineScript = document.createElement('script');
                inlineScript.textContent = s.textContent;
                document.body.appendChild(inlineScript);
                inlineScript.remove();
            });

            if (pushState) {
                window.history.pushState({ url: targetUrl.href }, '', targetUrl.href);
            }

            reinitDynamicWidgets();

            if (targetUrl.hash) {
                const targetEl = document.querySelector(targetUrl.hash);
                if (targetEl) {
                    targetEl.scrollIntoView({ behavior: 'smooth' });
                } else {
                    window.scrollTo({ top: 0, behavior: 'instant' });
                }
            } else {
                window.scrollTo({ top: 0, behavior: 'instant' });
            }

            requestAnimationFrame(() => {
                currentMain.style.opacity = '1';
                setTimeout(() => {
                    currentMain.style.transition = '';
                    currentMain.style.opacity = '';
                }, 180);
            });
        } catch (err) {
            window.location.href = targetUrl.href;
        } finally {
            isNavigating = false;
        }
    };

    document.addEventListener('click', (e) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const anchor = e.target.closest('a[href]');
        if (!anchor) return;
        if (anchor.target === '_blank' || anchor.hasAttribute('download')) return;

        const rawHref = anchor.getAttribute('href');
        if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:') || rawHref.startsWith('javascript:')) return;

        let urlObj;
        try {
            urlObj = new URL(anchor.href, window.location.href);
        } catch (_) {
            return;
        }

        if (urlObj.origin !== window.location.origin) return;
        const fileName = getCleanFileName(urlObj);
        if (!LOCAL_PAGES.has(fileName)) return;

        // If staying on the exact same page with only a hash change, let default smooth scroll handle it
        if (urlObj.pathname === window.location.pathname) return;

        e.preventDefault();
        navigateWithoutReload(urlObj, true);
    });

    window.addEventListener('popstate', () => {
        const urlObj = new URL(window.location.href);
        const fileName = getCleanFileName(urlObj);
        if (LOCAL_PAGES.has(fileName)) {
            navigateWithoutReload(urlObj, false);
        }
    });
})();
