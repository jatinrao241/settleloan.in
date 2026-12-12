(function () {
    'use strict';

    const wrap = document.querySelector('.city-review-wrap');
    const track = document.querySelector('[data-review-track]');

    if (!wrap || !track) return;

    const speed = 42;

    let offset = 0;
    let lastTime = performance.now();
    let paused = false;
    let animationFrame = null;

    const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    const originalCards = Array.from(track.children);

    if (originalCards.length < 2) return;

    originalCards.forEach(function (card) {
        const clone = card.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
    });

    let loopWidth = 0;

    function calculateLoopWidth() {

        if (!originalCards[0]) return;

        const firstCard = originalCards[0];
        const lastOriginalCard =
            originalCards[originalCards.length - 1];

        const firstLeft = firstCard.offsetLeft;

        const lastRight = lastOriginalCard.offsetLeft + lastOriginalCard.offsetWidth;

        loopWidth = lastRight - firstLeft;

    }

    function setTransform(value) {
        track.style.transform = 'translate3d(' + value + 'px, 0, 0)';
    }

    function pauseSlider() {
        paused = true;
    }

    function resumeSlider() {
        paused = false;
        lastTime = performance.now();
    }

    function animate(now) {
        const delta = Math.min( now - lastTime, 40 );

        lastTime = now;

        if ( !paused && !reduceMotion.matches && loopWidth > 0 ) {            
            offset +=
                (speed * delta) / 1000;            
            if (offset >= loopWidth) {
                offset -= loopWidth;
            }
            setTransform(-offset);
        }
        animationFrame = requestAnimationFrame(animate);
    }

    calculateLoopWidth();

    window.addEventListener(
        'load',
        function () {
            calculateLoopWidth();
        }
    );

    window.addEventListener(
        'resize',
        function () {
            offset = 0;
            calculateLoopWidth();
            setTransform(0);
            lastTime = performance.now();
        }
    );

    wrap.addEventListener(
        'mouseenter',
        pauseSlider
    );

    wrap.addEventListener(
        'mouseleave',
        resumeSlider
    );

    wrap.addEventListener(
        'touchstart',
        pauseSlider,
        { passive: true }
    );

    wrap.addEventListener(
        'touchend',
        resumeSlider,
        { passive: true }
    );

    wrap.addEventListener(
        'touchcancel',
        resumeSlider,
        { passive: true }
    );

    reduceMotion.addEventListener(
        'change',
        function () {
            if (reduceMotion.matches) {
                cancelAnimationFrame(
                    animationFrame
                );
                offset = 0;
                setTransform(0);
            } 
            else {
                lastTime = performance.now();
                animationFrame = requestAnimationFrame(
                    animate
                );
            }
        }
    );

    setTransform(0);

    if (!reduceMotion.matches) {
        animationFrame = requestAnimationFrame(
            animate
        );
    }

})();