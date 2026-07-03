// ==========================
// Premium Cinematic Script
// ==========================

// Typing Effect
const typing = document.getElementById("typing");

const text = "Samira ❤️";

let i = 0;

function typeText() {

    if (i < text.length) {
        typing.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeText, 170);
    }

}

typeText();


// Loader

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.opacity = "0";

        setTimeout(() => {

            document.getElementById("loader").style.display = "none";

        }, 800);

    }, 1800);

});


// Floating Hearts

const heartContainer = document.querySelector(".hearts");

function createHeart() {

    const heart = document.createElement("span");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    heart.style.animationDuration = (5 + Math.random() * 6) + "s";

    heartContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 11000);

}

setInterval(createHeart, 250);


// Button

const startBtn = document.getElementById("startBtn");

const music = document.getElementById("bgMusic");

const sections = document.querySelectorAll(".hidden");

startBtn.onclick = () => {

    music.play();

    sections.forEach((section, index) => {

        setTimeout(() => {

            section.style.display = "block";

            section.style.animation = "fadeUp 1s";

        }, index * 500);

    });

    window.scrollTo({

        top: window.innerHeight,

        behavior: "smooth"

    });

}


// Proposal

const yesBtn = document.getElementById("yesBtn");
const celebration = document.getElementById("celebration");

yesBtn.addEventListener("click", () => {
    alert("❤️ Thank You Samira ❤️\n\nForever Yours,\nKZ Sizan");

    celebration.style.display = "flex";
    startConfetti();
});

// Reveal Animation

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    })

})

sections.forEach(section => {

    section.style.opacity = "0";

    section.style.transform = "translateY(80px)";

    section.style.transition = "1s";

    observer.observe(section);

});
// ==========================
// Stars
// ==========================

const stars = document.getElementById("stars");

for (let i = 0; i < 250; i++) {

    let star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";

    star.style.top = Math.random() * 100 + "%";

    star.style.animationDuration =
        (1 + Math.random() * 5) + "s";

    stars.appendChild(star);

}

// ==========================
// Rose Petals
// ==========================

const petals = document.getElementById("petals");

function makePetal() {

    let petal = document.createElement("div");

    petal.className = "petal";

    petal.innerHTML = "🌹";

    petal.style.left = Math.random() * 100 + "%";

    petal.style.animationDuration =
        (6 + Math.random() * 5) + "s";

    petals.appendChild(petal);

    setTimeout(() => {

        petal.remove();

    }, 12000);

}

setInterval(makePetal, 500);

// ==========================
// Music Button
// ==========================

const musicBtn = document.getElementById("musicBtn");

let playing = false;

// ==========================
// Music Button
// ==========================

musicBtn.onclick = () => {
    playing = !playing;

    if (playing) {
        music.play().catch(console.error);
        musicBtn.innerHTML = "🎵";
    } else {
        music.pause();
        musicBtn.innerHTML = "🔇";
    }
};
// ==========================
// Love Counter
// ==========================

const startDate = new Date("2024-07-04 00:00:00");

function updateCounter() {

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

}

setInterval(updateCounter, 1000);

updateCounter();


// ==========================
// Cursor Glow
// ==========================

const glow = document.getElementById("cursorGlow");

document.addEventListener("mousemove", (e) => {

    glow.style.left = e.clientX - 15 + "px";

    glow.style.top = e.clientY - 15 + "px";

});


// ==========================
// Letter Typing Effect
// ==========================

const letter = document.querySelector(".glass p");

const fullText = letter.innerHTML;

letter.innerHTML = "";

let index = 0;

function writeLetter() {

    if (index < fullText.length) {

        letter.innerHTML += fullText.charAt(index);

        index++;

        setTimeout(writeLetter, 25);

    }

}

setTimeout(writeLetter, 2500);
// ==========================
// Premium Gallery Lightbox
// ==========================

const galleryImages = document.querySelectorAll(".gallery-grid img");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const closeBtn = document.getElementById("closeLightbox");

const prevBtn = document.getElementById("prevBtn");

const nextBtn = document.getElementById("nextBtn");

let currentIndex = 0;

galleryImages.forEach((img, index) => {

    img.addEventListener("click", () => {

        currentIndex = index;

        showImage();

    });

});

function showImage() {

    lightbox.style.display = "flex";

    lightboxImage.src = galleryImages[currentIndex].src;

}

closeBtn.onclick = () => {

    lightbox.style.display = "none";

}

nextBtn.onclick = () => {

    currentIndex++;

    if (currentIndex >= galleryImages.length) {

        currentIndex = 0;

    }

    showImage();

}

prevBtn.onclick = () => {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = galleryImages.length - 1;

    }

    showImage();

}

lightbox.onclick = (e) => {

    if (e.target === lightbox) {

        lightbox.style.display = "none";

    }

}

// ==========================
// Auto Gallery Slider
// ==========================

setInterval(() => {

    currentIndex++;

    if (currentIndex >= galleryImages.length) {

        currentIndex = 0;

    }

    if (lightbox.style.display === "flex") {

        showImage();

    }

}, 4000);


// ---------------------
// Simple Confetti
// ---------------------

const canvas = document.getElementById("confettiCanvas");

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;

canvas.height = window.innerHeight;

const confetti = [];

function startConfetti() {

    for (let i = 0; i < 180; i++) {

        confetti.push({

            x: Math.random() * canvas.width,

            y: -20,

            r: 4 + Math.random() * 5,

            vy: 2 + Math.random() * 4

        });

    }

}

function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confetti.forEach(c => {

        ctx.beginPath();

        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);

        ctx.fillStyle = `hsl(${Math.random() * 360},100%,60%)`;

        ctx.fill();

        c.y += c.vy;

    });

    requestAnimationFrame(animate);

}

animate();

window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

});