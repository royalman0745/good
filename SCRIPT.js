let images = [
    "img1.jpeg",
    "img2.jpeg",
    "img3.jpeg",
    "img4.jpeg",
    "img5.jpeg"
];

let index = 0;

function showSurprise() {
    // Step 1: show only text
    document.getElementById("title").innerHTML = "🎂 Wish You Many More Happy Returns Of The Day Srikanth 💗🎉";
    document.getElementById("message").innerHTML = "Wishing you happiness 💗";

    // play music
    document.getElementById("music").play();

    // Step 2: after 3 seconds → show everything
    setTimeout(() => {
        let img = document.getElementById("slide");
        img.style.display = "block";

        // slideshow
        setInterval(() => {
            index = (index + 1) % images.length;
            img.src = images[index];
        }, 3000);

        createBalloons();
        createConfetti();
        createFireworks();

    }, 3000);
}

// 🎈 balloons
function createBalloons() {
    setInterval(() => {
        let b = document.createElement("div");
        b.className = "balloon";
        b.innerHTML = "🎈✨";
        b.style.left = Math.random() * 100 + "vw";
        document.body.appendChild(b);

        setTimeout(() => b.remove(), 6000);
    }, 300);
}

// 🎉 confetti
function createConfetti() {
    for (let i = 0; i < 80; i++) {
        let c = document.createElement("div");
        c.className = "confetti";
        c.style.left = Math.random() * 100 + "vw";
        c.style.backgroundColor =
            "hsl(" + Math.random() * 360 + ",100%,50%)";
        c.style.animationDuration = (Math.random() * 3 + 2) + "s";

        document.body.appendChild(c);

        setTimeout(() => c.remove(), 5000);
    }
}

// 🎆 fireworks
function createFireworks() {
    setInterval(() => {
        let x = Math.random() * window.innerWidth;
        let y = Math.random() * window.innerHeight / 2;

        for (let i = 0; i < 20; i++) {
            let f = document.createElement("div");
            f.className = "firework";

            let angle = Math.random() * 2 * Math.PI;
            let distance = Math.random() * 100;

            f.style.left = x + "px";
            f.style.top = y + "px";
            f.style.backgroundColor =
                "hsl(" + Math.random() * 360 + ",100%,50%)";

            f.style.setProperty("--x", Math.cos(angle) * distance + "px");
            f.style.setProperty("--y", Math.sin(angle) * distance + "px");

            document.body.appendChild(f);

            setTimeout(() => f.remove(), 1000);
        }
    }, 1500);
}