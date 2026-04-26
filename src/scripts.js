/* Theme Toggle */
        (function(){
            var toggle=document.querySelector('[data-theme-toggle]'),html=document.documentElement;
            var stored=localStorage.getItem('theme');
            var dark=stored?stored==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
            html.setAttribute('data-theme',dark?'dark':'light');
            function setIcon(d){
                toggle.innerHTML=d
                    ?'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
                    :'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
                toggle.setAttribute('aria-label','Switch to '+(d?'light':'dark')+' mode');
            }
            setIcon(dark);
            toggle.addEventListener('click',function(){
                dark=!dark;
                html.setAttribute('data-theme',dark?'dark':'light');
                localStorage.setItem('theme',dark?'dark':'light');
                setIcon(dark);
            });
        })();

        /* Mobile Hamburger */
        (function(){
            var btn=document.getElementById('hamburger'),links=document.getElementById('navLinks');
            btn.addEventListener('click',function(){
                var open=links.classList.toggle('open');
                btn.setAttribute('aria-expanded',open);
                btn.children[0].style.transform=open?'rotate(45deg) translate(5px, 5px)':'';
                btn.children[1].style.opacity=open?'0':'1';
                btn.children[2].style.transform=open?'rotate(-45deg) translate(5px, -5px)':'';
            });
            links.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){
                links.classList.remove('open');
                btn.setAttribute('aria-expanded','false');
                btn.children[0].style.transform='';btn.children[1].style.opacity='1';btn.children[2].style.transform='';
            });});
        })();

        /* Active Nav */
        (function(){
            if(!('IntersectionObserver' in window)) return;
            var navLinks=document.querySelectorAll('.nav-links a[href^="#"]');
            var sections=Array.from(navLinks).map(function(a){return document.querySelector(a.getAttribute('href'));}).filter(Boolean);
            var obs=new IntersectionObserver(function(entries){
                entries.forEach(function(entry){
                    if(entry.isIntersecting){
                        navLinks.forEach(function(a){a.classList.remove('active');});
                        var active=document.querySelector('.nav-links a[href="#'+entry.target.id+'"]');
                        if(active) active.classList.add('active');
                    }
                });
            },{rootMargin:'-20% 0px -60% 0px'});
            sections.forEach(function(s){obs.observe(s);});
        })();

        /* Scroll to Top */
        (function(){
            var btn=document.getElementById('scrollTop');
            window.addEventListener('scroll',function(){btn.classList.toggle('visible',window.scrollY>400);},{passive:true});
            btn.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
        })();

        /* Scroll Progress */
        (function(){
            var bar=document.getElementById('scrollProgress');
            function update(){
                var scrollTop=window.scrollY;
                var docHeight=document.documentElement.scrollHeight-window.innerHeight;
                bar.style.width=(docHeight>0?(scrollTop/docHeight)*100:0)+'%';
            }
            window.addEventListener('scroll',update,{passive:true});
            update();
        })();

        /* Animated Counters */
        (function(){
            if(!('IntersectionObserver' in window)) return;
            var counters=document.querySelectorAll('.counter');
            var obs=new IntersectionObserver(function(entries){
                entries.forEach(function(entry){
                    if(entry.isIntersecting){
                        var el=entry.target;
                        var target=parseInt(el.getAttribute('data-target'),10);
                        var duration=1800;var startTime=performance.now();
                        function easeOut(t){return 1-Math.pow(1-t,4);}
                        function tick(now){
                            var elapsed=now-startTime;
                            var progress=Math.min(elapsed/duration,1);
                            el.textContent=Math.round(easeOut(progress)*target);
                            if(progress<1) requestAnimationFrame(tick);
                        }
                        requestAnimationFrame(tick);
                        obs.unobserve(el);
                    }
                });
            },{threshold:0.3});
            counters.forEach(function(c){obs.observe(c);});
        })();

        /* Scroll Reveal */
        (function(){
            if(!('IntersectionObserver' in window)) return;
            var style=document.createElement('style');
            style.textContent='.reveal{opacity:0;transform:translateY(24px);transition:opacity 0.6s cubic-bezier(0.16,1,0.3,1),transform 0.6s cubic-bezier(0.16,1,0.3,1);}.reveal.visible{opacity:1;transform:none;}';
            document.head.appendChild(style);
            var targets=document.querySelectorAll('.section,.sidebar-card,.exp-entry,.competency-card,.project-card,.impact-card,.method-step');
            var obs=new IntersectionObserver(function(entries){
                entries.forEach(function(e){
                    if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}
                });
            },{threshold:0.06});
            targets.forEach(function(el,i){
                el.classList.add('reveal');
                el.style.transitionDelay=(i%6)*60+'ms';
                obs.observe(el);
            });
        })();