let IMAGES_DB = [];

let isFirstLoad = true;
// const ENDPOINT = 'https://backend-esterno.com/api/images';
const ENDPOINT = './data/images.json'; // Local demo, replace with actual URL in production

const canvas = document.getElementById('canvas');

// Fetch images every 30s, regardless of animations.
async function fetchImages() {
    try {
        const response = await fetch(`${ENDPOINT}?nocache=${Date.now()}`);
        const data = await response.json();
        const newUrls = data.images.map(item => item.url);

        // Update only if there are actual changes
        if (JSON.stringify(newUrls) !== JSON.stringify(IMAGES_DB)) {
            IMAGES_DB = newUrls;
            console.log("📸 Database aggiornato:", IMAGES_DB.length, "immagini.");
            // Auto-start only on the first successful load
            if (isFirstLoad && IMAGES_DB.length > 0) {
                isFirstLoad = false;
                startProjector();
            }
        }
    } catch (error) {
        console.error("❌ Errore fetch immagini:", error);
        // Retry after 5 seconds if it's the first load
        if (isFirstLoad) setTimeout(fetchImages, 5000);
    }
}

function showHero(url) {
    canvas.innerHTML = `
        <div class="hero-container" role="img" aria-label="Foto in evidenza dall'evento">
            <img src="${url}" class="hero-img" alt="Foto in evidenza dall'evento">
        </div>`;
    gsap.from(".hero-img", {
        scale: prefersReducedMotion ? 1 : 1.2,
        y: prefersReducedMotion ? 0 : 50,
        opacity: 0,
        duration: prefersReducedMotion ? 0 : 2,
        ease: "power2.out"
    });
}

async function startProjector() {
    while (true) {
        if (IMAGES_DB.length === 0) {
            await new Promise(r => setTimeout(r, 2000));
            continue;
        }

        const mode = Math.random() > 0.3 ? 'masonry' : 'hero';

        try {
            if (mode === 'masonry') {
                const batch = [...IMAGES_DB].sort(() => 0.5 - Math.random()).slice(0, 10);

                await Engine.preload(batch);
                await Engine.transitionTo(() => MasonryModule.render(IMAGES_DB, canvas));

                // Stay on the masonry view for 15 seconds
                await new Promise(r => setTimeout(r, 15000));
            } else {
                // Choose a random photo for the Spotlight
                const heroUrl = IMAGES_DB[Math.floor(Math.random() * IMAGES_DB.length)];

                await Engine.preload([heroUrl]);
                await Engine.transitionTo(() => showHero(heroUrl));

                // Stay on the Hero view for 8 seconds
                await new Promise(r => setTimeout(r, 8000));
            }
        } catch (err) {
            console.warn("⚠️ Skipping loop due to image loading error.");
            await new Promise(r => setTimeout(r, 2000));
        }
    }
}

fetchImages();

setInterval(fetchImages, 30000);