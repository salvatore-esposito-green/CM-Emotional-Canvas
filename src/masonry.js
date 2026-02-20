const MasonryModule = {
    getRandomSize() {
        const rand = Math.random();
        if (rand < 0.5) return '';       // 50% Standard
        if (rand < 0.7) return 'span-v'; // 20% Vertical
        if (rand < 0.9) return 'span-h'; // 20% Horizontal
        return 'span-big';               // 10% Big (Focus)
    },

    render(imageArray, container) {
        container.innerHTML = '';
        const grid = document.createElement('div');
        grid.className = 'masonry-grid';
        grid.setAttribute('role', 'group');
        grid.setAttribute('aria-label', 'Mosaico foto evento');
        container.appendChild(grid);

        const isMobile = window.innerWidth <= 768;

        // Prioritize the latest arrivals (e.g., the last 4 photos)
        // This makes the screen feel "live" for those who just took a picture
        const recentCount = isMobile ? 2 : 4;

        const recent = imageArray.slice(-recentCount);
        const others = imageArray.slice(0, -recentCount)
            .sort(() => 0.5 - Math.random())
            .slice(0, isMobile ? 4 : 6); // Take fewer "other" photos on mobile

        // Merge and shuffle the final set so the new ones aren't all together
        const selection = [...recent, ...others].sort(() => 0.5 - Math.random());

        const elements = selection.map(url => {
            const wrapper = document.createElement('div');
            wrapper.className = `masonry-item ${this.getRandomSize()}`;

            const img = document.createElement('img');
            img.src = url;
            img.alt = 'Foto evento';
            // Note: loading="lazy" is optional here because we use the Engine's preloader

            wrapper.appendChild(img);
            grid.appendChild(wrapper);
            return wrapper;
        });

        gsap.fromTo(elements,
            {
                opacity: 0,
                scale: prefersReducedMotion ? 1 : 0.8,
                y: prefersReducedMotion ? 0 : 40,
                rotateX: prefersReducedMotion ? 0 : -15
            },
            {
                opacity: 1,
                scale: 1,
                y: 0,
                rotateX: 0,
                duration: prefersReducedMotion ? 0 : 1.5,
                stagger: prefersReducedMotion ? 0 : 0.1,
                ease: "expo.out"
            }
        );
    }
};