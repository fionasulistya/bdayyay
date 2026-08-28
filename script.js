
let friendName = "";

/* =========================================================
   PAGE NAVIGATION
========================================================= */

function nextPage(pageID) {
    const currentPage = document.querySelector(".page.active");
    const nextPageElement = document.getElementById(pageID);

    if (!nextPageElement) {
        console.error("Page not found:", pageID);
        return;
    }

    if (currentPage === nextPageElement) return;

    if (currentPage) {
        currentPage.classList.remove("active");
    }

    setTimeout(() => {
        nextPageElement.classList.add("active");

        // Always start new pages at the top
        window.scrollTo({
            top: 0,
            behavior: "instant"
        });
    }, 100);
}


/* =========================================================
   PAGE 1 — NAME
========================================================= */

function enterName() {
    const input = document.getElementById("nameInput");

    if (!input) return;

    friendName = input.value.trim();

    if (friendName === "") {
        input.placeholder = "Enter your name first";
        input.focus();
        return;
    }

    const finalName = document.getElementById("finalName");

    if (finalName) {
        finalName.textContent = friendName;
    }

    nextPage("page2");
}


/* =========================================================
   PAGE 2
========================================================= */

function chooseYes() {
    nextPage("page3pin");

    setTimeout(() => {
        const pinInput = document.getElementById("pinInput");

        if (pinInput) {
            pinInput.focus();
        }
    }, 250);
}


function chooseNo() {
    nextPage("page3no");
}


/* =========================================================
   RETURN TO START
========================================================= */

function returnToStart() {
    nextPage("page1");
}


/* =========================================================
   START OVER
========================================================= */

function startOver() {
    friendName = "";

    const nameInput = document.getElementById("nameInput");

    if (nameInput) {
        nameInput.value = "";
        nameInput.placeholder = "Your name";
    }

    const pinInput = document.getElementById("pinInput");

    if (pinInput) {
        pinInput.value = "";
    }

    const pinError = document.getElementById("pinError");

    if (pinError) {
        pinError.textContent = "";
    }

    // Reset letter
    const envelope = document.getElementById("letterEnvelope");
    const letter = document.getElementById("realLetter");

    if (envelope) {
        envelope.style.display = "";
    }

    if (letter) {
        letter.classList.remove("show");
    }

    closeMemory();

    nextPage("page1");
}


/* =========================================================
   SECRET PIN
========================================================= */

function checkPin() {
    const pinInput = document.getElementById("pinInput");
    const error = document.getElementById("pinError");

    if (!pinInput) {
        console.error("PIN input not found!");
        return;
    }

    const pin = pinInput.value.trim();
    const correctPin = "290810";

    console.log("PIN entered:", pin);

    if (pin === correctPin) {

        console.log("CORRECT PIN!");

        if (error) {
            error.textContent = "";
        }

        // Disable button briefly so it cannot be clicked twice
        const unlockButton = document.querySelector(".unlock-button");

        if (unlockButton) {
            unlockButton.disabled = true;
            unlockButton.textContent = "Unlocked ❤️";
        }

        // START PARTICLE SCREEN
        startConfettiScreen();

    } else {

        console.log("WRONG PIN!");

        if (error) {
            error.textContent = "wrong PIN buddy 😭 try again.";
        }

        pinInput.value = "";
        pinInput.focus();
    }
}


/* =========================================================
   ENTER KEY FOR PIN
========================================================= */

document.addEventListener("keydown", function(event) {

    if (event.key !== "Enter") return;

    const pinPage = document.getElementById("page3pin");

    if (
        pinPage &&
        pinPage.classList.contains("active")
    ) {
        checkPin();
    }

});


/* =========================================================
   HEART PARTICLE SYSTEM
========================================================= */

let particleCanvas = null;
let particleCtx = null;

let heartParticles = [];
let heartAnimation = null;

let confettiClicks = 0;
const requiredClicks = 3;

let heartFormation = 0;
let heartRotation = 0;


/* =========================================================
   START PARTICLE SCREEN
========================================================= */

function startConfettiScreen() {

    const screen = document.getElementById("confettiScreen");

    const instruction =
        document.getElementById("confettiInstruction");

    const counter =
        document.getElementById("clickCounter");

    particleCanvas =
        document.getElementById("particleCanvas");

    if (!screen || !particleCanvas) {
        console.error("Particle screen elements missing.");
        return;
    }

    particleCtx =
        particleCanvas.getContext("2d");

    resizeParticleCanvas();

    confettiClicks = 0;
    heartFormation = 0;
    heartRotation = 0;

    if (instruction) {
        instruction.style.display = "block";
        instruction.style.opacity = "1";
        instruction.style.transform = "translateY(0)";
    }

    if (counter) {
        counter.textContent = "3 clicks to unlock";
    }

    screen.classList.remove("finish");

    // Make absolutely sure the screen is clickable
    screen.style.pointerEvents = "auto";

    screen.classList.add("show");

    createScatteredParticles();

    cancelAnimationFrame(heartAnimation);

    animateHeart();
}


/* =========================================================
   CREATE SCATTERED PARTICLES
========================================================= */

function createScatteredParticles() {

    heartParticles = [];

    const amount = 1100;

    for (let i = 0; i < amount; i++) {

        const scatterX =
            Math.random() * window.innerWidth;

        const scatterY =
            Math.random() * window.innerHeight;

        const target = createHeartPoint();

        heartParticles.push({

            x: scatterX,
            y: scatterY,

            startX: scatterX,
            startY: scatterY,

            targetX: target.x,
            targetY: target.y,

            depth:
                Math.random() * 2 - 1,

            size:
                0.7 + Math.random() * 1.8,

            alpha:
                0.45 + Math.random() * 0.55,

            phase:
                Math.random() * Math.PI * 2,

            speed:
                0.4 + Math.random() * 1.2,

            drift:
                0.3 + Math.random() * 0.8
        });
    }
}


/* =========================================================
   HOLLOW HEART
========================================================= */

function createHeartPoint() {

    const t =
        Math.random() *
        Math.PI *
        2;

    const x =
        16 *
        Math.pow(Math.sin(t), 3);

    const y =
        13 * Math.cos(t)
        - 5 * Math.cos(2 * t)
        - 2 * Math.cos(3 * t)
        - Math.cos(4 * t);

    const thickness =
        (Math.random() - 0.5) * 1.4;

    const length =
        Math.sqrt(x * x + y * y);

    const normalizedX =
        length === 0 ? 0 : x / length;

    const normalizedY =
        length === 0 ? 0 : y / length;

    const scale = 17;

    return {

        x:
            (x + normalizedX * thickness) *
            scale,

        y:
            -(y + normalizedY * thickness) *
            scale
    };
}


/* =========================================================
   HEART ANIMATION
========================================================= */

function animateHeart() {

    if (!particleCanvas || !particleCtx) {
        return;
    }

    particleCtx.clearRect(
        0,
        0,
        particleCanvas.width,
        particleCanvas.height
    );

    const centerX =
        particleCanvas.width / 2;

    const centerY =
        particleCanvas.height / 2;

    const time =
        Date.now() * 0.001;

    // Slow sideways rotation
    heartRotation += 0.003;

    const cosY =
        Math.cos(heartRotation);

    const sinY =
        Math.sin(heartRotation);

    heartParticles.forEach(function(p) {

        const targetX =
            centerX + p.targetX;

        const targetY =
            centerY + p.targetY;

        /*
            Move toward heart.
            When formation = 0,
            particles stay scattered.
        */

        p.x +=
            (targetX - p.x) *
            heartFormation *
            0.035;

        p.y +=
            (targetY - p.y) *
            heartFormation *
            0.035;

        const floatX =
            Math.sin(
                time * p.speed + p.phase
            ) * p.drift;

        const floatY =
            Math.cos(
                time * p.speed * 0.8 + p.phase
            ) * p.drift;

        let drawX = p.x;
        let drawY = p.y;

        if (heartFormation > 0.01) {

            const localX =
                p.x - centerX;

            const localDepth =
                p.depth *
                55 *
                heartFormation;

            // Y-axis rotation
            drawX =
                centerX +
                localX * cosY +
                localDepth * sinY;

            drawY = p.y;
        }

        drawX += floatX;
        drawY += floatY;

        const alpha =
            p.alpha *
            (0.55 + heartFormation * 0.45);

        const depthScale =
            0.8 +
            (p.depth + 1) * 0.18;

        const size =
            p.size * depthScale;

        particleCtx.beginPath();

        particleCtx.arc(
            drawX,
            drawY,
            size,
            0,
            Math.PI * 2
        );

        particleCtx.fillStyle =
            `rgba(
                255,
                ${25 + Math.floor(55 * (1 - p.depth))},
                ${45 + Math.floor(70 * (1 - p.depth))},
                ${alpha}
            )`;

        particleCtx.shadowBlur = 10;

        particleCtx.shadowColor =
            "rgba(255, 40, 70, 0.8)";

        particleCtx.fill();
    });

    particleCtx.shadowBlur = 0;

    heartAnimation =
        requestAnimationFrame(
            animateHeart
        );
}


/* =========================================================
   PARTICLE SCREEN CLICK
========================================================= */

document.addEventListener("click", function(event) {

    const screen =
        document.getElementById("confettiScreen");

    if (
        !screen ||
        !screen.classList.contains("show")
    ) {
        return;
    }

    /*
        Only the particle screen itself
        should respond to these clicks.
    */

    if (
        event.target !== screen &&
        event.target !== particleCanvas
    ) {
        return;
    }

    confettiClicks++;

    const instruction =
        document.getElementById(
            "confettiInstruction"
        );

    const counter =
        document.getElementById(
            "clickCounter"
        );

    if (confettiClicks === 1) {

        heartFormation = 0.35;

        if (instruction) {
            instruction.style.opacity = "0";
            instruction.style.transform =
                "translateY(-10px)";
        }

        if (counter) {
            counter.textContent =
                "keep going...";
        }

    } else if (confettiClicks === 2) {

        heartFormation = 0.7;

        if (counter) {
            counter.textContent =
                "one more...";
        }

    } else if (confettiClicks >= requiredClicks) {

        heartFormation = 1;

        if (counter) {
            counter.textContent = "";
        }

        finishConfettiScreen();
    }

});


/* =========================================================
   FINISH PARTICLE SCREEN
========================================================= */

function finishConfettiScreen() {

    const screen =
        document.getElementById(
            "confettiScreen"
        );

    if (!screen) return;

    heartFormation = 1;

    setTimeout(function() {

        screen.classList.add("finish");

        setTimeout(function() {

            screen.classList.remove("show");
            screen.classList.remove("finish");

            screen.style.pointerEvents = "none";

            cancelAnimationFrame(
                heartAnimation
            );

            heartParticles = [];

            // Re-enable PIN input
            const pinInput =
                document.getElementById(
                    "pinInput"
                );

            if (pinInput) {
                pinInput.disabled = false;
            }

            nextPage("page3yes");

        }, 800);

    }, 1200);
}


/* =========================================================
   RESIZE PARTICLE CANVAS
========================================================= */

function resizeParticleCanvas() {

    if (!particleCanvas) return;

    particleCanvas.width =
        window.innerWidth;

    particleCanvas.height =
        window.innerHeight;
}


window.addEventListener(
    "resize",
    resizeParticleCanvas
);


/* =========================================================
   LETTER — CLOSED → OPEN
========================================================= */

function openLetter() {

    const envelope =
        document.getElementById(
            "letterEnvelope"
        );

    const letter =
        document.getElementById(
            "realLetter"
        );

    if (!envelope || !letter) return;

    /*
        Prevent double-click weirdness.
    */

    if (letter.classList.contains("show")) {
        return;
    }

    envelope.classList.add("opening");

    /*
        Let the envelope animation
        happen before revealing the letter.
    */

    setTimeout(function() {

        envelope.style.display = "none";

        letter.classList.add("show");

        /*
            Put the letter at the top.
        */

        const page =
            document.getElementById(
                "page3yes"
            );

        if (page) {
            page.scrollTop = 0;
        }

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

    }, 450);
}


/* =========================================================
   MEMORY PHOTO VIEWER
========================================================= */

function openMemory(image) {

    const viewer =
        document.getElementById(
            "memoryViewer"
        );

    const expanded =
        document.getElementById(
            "expandedMemory"
        );

    if (!viewer || !expanded || !image) {
        return;
    }

    expanded.src = image.src;

    expanded.alt =
        image.alt || "Memory";

    viewer.classList.add("show");

    /*
        Prevent background scrolling
        while the photo is open.
    */

    document.body.style.overflow =
        "hidden";
}


/* =========================================================
   CLOSE MEMORY VIEWER
========================================================= */

function closeMemory() {

    const viewer =
        document.getElementById(
            "memoryViewer"
        );

    if (!viewer) return;

    viewer.classList.remove("show");

    document.body.style.overflow = "";
}


/* =========================================================
   PREVENT PHOTO CLICK FROM CLOSING VIEWER
========================================================= */

document.addEventListener("DOMContentLoaded", function() {

    const expanded =
        document.getElementById(
            "expandedMemory"
        );

    if (expanded) {

        expanded.addEventListener(
            "click",
            function(event) {
                event.stopPropagation();
            }
        );
    }

});


/* =========================================================
   ESC → CLOSE MEMORY
========================================================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Escape") {
            closeMemory();
        }

    }
);


/* =========================================================
   MEMORY VIEWER BACKGROUND CLICK
========================================================= */

document.addEventListener(
    "click",
    function(event) {

        const viewer =
            document.getElementById(
                "memoryViewer"
            );

        if (
            !viewer ||
            !viewer.classList.contains("show")
        ) {
            return;
        }

        if (event.target === viewer) {
            closeMemory();
        }

    }
);

