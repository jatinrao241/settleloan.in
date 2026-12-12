
"use strict";

const bankConfiguration = {

    "hdfc-bank": {
        logo: "/img/bank-logo/hdfc-bank.jpg",
        shortName: "HDFC Bank",
        description: "Loan settlement guide, real settlement letters and complete settlement process.",
        guideUrl: "/loan-settlement/hdfc-bank.html"
    },

    "icici-bank": {
        logo: "/img/bank-logo/icici-bank.jpg",
        shortName: "ICICI Bank",
        description: "Settlement examples, negotiation process and genuine settlement documents.",
        guideUrl: "/loan-settlement/icici-bank.html"
    },

    "sbi-bank": {
        logo: "/img/bank-logo/sbi-bank.jpg",
        shortName: "SBI Bank",
        description: "Explore SBI loan settlement letters and complete settlement guidance.",
        guideUrl: "/loan-settlement/sbi-bank.html"
    },

    "axis-bank": {
        logo: "/img/bank-logo/axis-bank.jpg",
        shortName: "Axis Bank",
        description: "Verified settlement proofs with complete settlement procedure.",
        guideUrl: "/loan-settlement/axis-bank.html"
    },

    "kotak-bank": {
        logo: "/img/bank-logo/kotak-bank.jpg",
        shortName: "Kotak Mahindra Bank",
        description: "View Kotak settlement letters and understand the settlement process.",
        guideUrl: "/loan-settlement/kotak-bank.html"
    },

    "idfc-bank": {
        logo: "/img/bank-logo/idfc-bank.jpg",
        shortName: "IDFC FIRST Bank",
        description: "Real settlement documents with expert settlement guidance.",
        guideUrl: "/loan-settlement/idfc-bank.html"
    }

};

if (!bankSettlementLetters["all-bank"]) {
    bankSettlementLetters["all-bank"] = {
        bankName: "All Banks",
        letters: Object.keys(bankSettlementLetters)
        .filter(bankKey => bankKey !== "all-bank")
        .flatMap(bankKey =>
            bankSettlementLetters[bankKey].letters.map(letter => ({
                ...letter,
                bankKey,
                bankName: bankSettlementLetters[bankKey].bankName
            }))
        )
    };
}

const bankCardContainer = document.getElementById("bankCards");
const galleryContainer = document.getElementById("settlementGallery");
const previousButton = document.getElementById("galleryPrev");
const nextButton = document.getElementById("galleryNext");

/* CREATE BANK CARD */
function createBankCard(bankKey){
    const bank = bankConfiguration[bankKey];
    const totalLetters = bankSettlementLetters[bankKey].letters.length;
    return `
        <div class="main-bank-card">
            <div class="main-bank-card-logo">
                <img src="${bank.logo}" alt="${bank.shortName}" loading="lazy">
            </div>
            <h3> ${bank.shortName} </h3>
            <p> ${bank.description} </p>
            <a href="${bank.guideUrl || '/contact-us.html'}" class="main-bank-card-btn">
                View Settlement Letters
                <i class="fa-solid fa-arrow-right"></i>
            </a>
        </div>
    `;
}

/* RENDER BANK CARDS */
function renderBankCards(){
    if(!bankCardContainer){
        return;
    }

    let html = "";

    Object.keys(bankConfiguration)
    .forEach(function(bankKey){
        html += createBankCard(bankKey);
    });
    bankCardContainer.innerHTML = html;
}
renderBankCards();

/* RENDER SETTLEMENT GALLERY */
let galleryData = bankSettlementLetters["all-bank"].letters;
let currentSlide = 0;

/* CREATE GALLERY CARD */
function createGalleryCard(letter,index){    
    const bank = bankConfiguration[letter.bankKey];
    const guideUrl = bank?.guideUrl || "/contact-us.html";
    return `
        <div class="main-bank-gallery-card" data-index="${index}" data-bank="${letter.bankKey}">
            <img src="${letter.image}" alt="${letter.alt}" loading="lazy">
            <div class="main-bank-gallery-info">
                <div>
                    <h4> Settlement Letter </h4>
                    <p> Verified settlement document </p>
                </div>
                <a href="${guideUrl}" class="main-bank-gallery-view" aria-label="Open Settlement Guide">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
            </div>
        </div>
    `;
}

/* RENDER GALLERY */
function renderSettlementGallery(){
    if(!galleryContainer){
        return;
    }

    let galleryHTML = "";

    galleryData.forEach(function(letter,index){
        galleryHTML +=
        createGalleryCard(letter,index);
    });

    galleryContainer.innerHTML = galleryHTML;

    galleryCards = document.querySelectorAll(
        ".main-bank-gallery-card"
    );

    updateGallery();
}

let galleryCards = [];

function updateGallery() {
    if (!galleryCards.length) return;
    const total = galleryCards.length;
    galleryCards.forEach((card, index) => {
        card.classList.remove(
            "active",
            "previous",
            "next",
            "hidden-left",
            "hidden-right"
        );        

        if (index === currentSlide) {
            card.classList.add("active");
        }

        else if (
            index === (currentSlide - 1 + total) % total
        ) {
            card.classList.add("previous");
        }
        else if (
            index === (currentSlide + 1) % total
        ) {
            card.classList.add("next");
        }
        else if (
            index < currentSlide
        ) {
            card.classList.add("hidden-left");
        }
        else {
            card.classList.add("hidden-right");
        }
    });
}

/* NEXT */
function nextSlide() {
    currentSlide++;
    if (
        currentSlide >= galleryCards.length
    ) {
        currentSlide = 0;
    }
    updateGallery();
}

/* PREVIOUS */
function previousSlide() {
    currentSlide--;
    if (
        currentSlide < 0
    ) {
        currentSlide = galleryCards.length - 1;
    }
    updateGallery();
}

/* BUTTON EVENTS */
if (nextButton) {
    nextButton.addEventListener(
        "click",
        nextSlide
    );
}

if (previousButton) {
    previousButton.addEventListener(
        "click",
        previousSlide
    );
}

/* CARD CLICK */
document.addEventListener(
    "click",
    function (event) {
        const card = event.target.closest(".main-bank-gallery-card");
        if (!card) return;
        const index = parseInt(
            card.dataset.index
        );

        if (index !== currentSlide) {
            currentSlide = index;
            updateGallery();
        }
    }
);

/* AUTOPLAY */
let autoplay = null;
function startAutoplay() {
    stopAutoplay();
    autoplay = setInterval(
        nextSlide,
        3500
    );
}

function stopAutoplay() {
    clearInterval(autoplay);
}

function restartAutoplay() {
    stopAutoplay();
    startAutoplay();
}

/* PAUSE ON HOVER */
if (galleryContainer) {
    galleryContainer.addEventListener(
        "mouseenter",
        stopAutoplay
    );

    galleryContainer.addEventListener(
        "mouseleave",
        startAutoplay
    );
}

/* TOUCH SUPPORT */
let touchStart = 0;
let touchEnd = 0;
galleryContainer.addEventListener(
    "touchstart",
    function (event) {
        touchStart = event.changedTouches[0].screenX;
        stopAutoplay();
    }
);

galleryContainer.addEventListener(
    "touchend",
    function (event) {
        touchEnd = event.changedTouches[0].screenX;
        const distance = touchStart - touchEnd;
        if (Math.abs(distance) > 50) {
            if (distance > 0) {
                nextSlide();
            }
            else {
                previousSlide();
            }
        }
        restartAutoplay();
    }
);

/* KEYBOARD */
document.addEventListener(
    "keydown",
    function (event) {
        if (event.key === "ArrowRight") {
            nextSlide();
        }

        if (event.key === "ArrowLeft") {
            previousSlide();
        }
    }
);

renderSettlementGallery();
startAutoplay();