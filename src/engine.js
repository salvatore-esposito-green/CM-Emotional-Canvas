const TRANSITION_DURATION = 1.2; // in seconds
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const Engine = {
    async preload(urls) {
        const promises = urls.map(url => new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(url);
            img.onerror = () => resolve(null); // Don't block if one image fails
            img.src = url;
        }));
        return Promise.all(promises);
    },

    async transitionTo(callback) {
        const canvas = document.getElementById('canvas');
        const duration = prefersReducedMotion ? 0 : TRANSITION_DURATION;

        await gsap.to(canvas, { filter: "blur(30px)", opacity: 0, duration, ease: "power2.in" });

        callback();

        gsap.to(canvas, { filter: "blur(0px)", opacity: 1, duration, ease: "power2.out" });
    }
};