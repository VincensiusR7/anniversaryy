/* ========================================
   COUNTDOWN TIMER
======================================== */

// Relationship timeline
const startDate = new Date(2025, 9, 29, 0, 0, 0).getTime();

// Ellie arrives in Indonesia
const targetDate = new Date(2027, 1, 26, 0, 0, 0).getTime();

// Circle circumference: 2 × PI × radius 330
const circumference = 2 * Math.PI * 330;

const daysElement = document.getElementById('days');
const hoursElement = document.getElementById('hours');
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');

const circleRemaining = document.getElementById('circleRemaining');

// Initialize SVG circle
circleRemaining.style.strokeDasharray = circumference;
circleRemaining.style.strokeDashoffset = 0;


function updateCountdown() {

    const now = new Date().getTime();
    const difference = targetDate - now;

    // Calculate remaining circle progress
    const totalDuration = targetDate - startDate;

    const remainingRatio = Math.max(
        0,
        Math.min(1, difference / totalDuration)
    );

    const offset = circumference * (1 - remainingRatio);

    circleRemaining.style.strokeDashoffset = offset;


    // Countdown completed
    if (difference <= 0) {

        daysElement.textContent = '000';
        hoursElement.textContent = '00';
        minutesElement.textContent = '00';
        secondsElement.textContent = '00';

        return;
    }


    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60)) /
        1000
    );


    daysElement.textContent = String(days).padStart(3, '0');
    hoursElement.textContent = String(hours).padStart(2, '0');
    minutesElement.textContent = String(minutes).padStart(2, '0');
    secondsElement.textContent = String(seconds).padStart(2, '0');

}

updateCountdown();
setInterval(updateCountdown, 1000);


/* ========================================
   LANGUAGE SWITCHER
======================================== */

const languageSwitcher = document.getElementById('languageSwitcher');
const languageButton = document.getElementById('languageButton');
const currentLanguageFlag = document.getElementById('currentLanguageFlag');

const languageOptions = document.querySelectorAll('.language-option');


function changeLanguage(language) {

    document.documentElement.lang = language;

    const elements = document.querySelectorAll('[data-en][data-cs]');

    elements.forEach(element => {
        element.textContent = element.dataset[language];
    });


    if (language === 'cs') {

        currentLanguageFlag.innerHTML =
            '<img src="https://flagcdn.com/w40/cz.png" alt="Czech">';

    } else {

        currentLanguageFlag.innerHTML =
            '<img src="https://flagcdn.com/w40/gb.png" alt="English">';

    }


    languageOptions.forEach(option => {

        const isActive = option.dataset.language === language;

        option.classList.toggle('active', isActive);

        const check = option.querySelector('.language-check');

        if (check) {
            check.textContent = isActive ? '✓' : '';
        }

    });


    languageSwitcher.classList.remove('open');
    languageButton.setAttribute('aria-expanded', 'false');

}


languageButton.addEventListener('click', function (event) {

    event.stopPropagation();

    const isOpen = languageSwitcher.classList.toggle('open');

    languageButton.setAttribute('aria-expanded', String(isOpen));

    pageMenu.classList.remove('open');
    pageMenuButton.setAttribute('aria-expanded', 'false');

});


languageOptions.forEach(option => {

    option.addEventListener('click', function () {

        changeLanguage(this.dataset.language);

    });

});


/* ========================================
   HAMBURGER MENU
======================================== */

const pageMenu = document.getElementById('pageMenu');
const pageMenuButton = document.getElementById('pageMenuButton');


pageMenuButton.addEventListener('click', function (event) {

    event.stopPropagation();

    const isOpen = pageMenu.classList.toggle('open');

    pageMenuButton.setAttribute('aria-expanded', String(isOpen));

    languageSwitcher.classList.remove('open');
    languageButton.setAttribute('aria-expanded', 'false');

});


/* ========================================
   CLOSE DROPDOWNS
======================================== */

document.addEventListener('click', function (event) {

    if (!languageSwitcher.contains(event.target)) {

        languageSwitcher.classList.remove('open');
        languageButton.setAttribute('aria-expanded', 'false');

    }

    if (!pageMenu.contains(event.target)) {

        pageMenu.classList.remove('open');
        pageMenuButton.setAttribute('aria-expanded', 'false');

    }

});


/* ========================================
   AUTOMATIC BACKGROUND MUSIC
======================================== */

const countdownAudio = document.getElementById('countdownAudio');

let musicStarted = false;


async function startBackgroundMusic() {

    if (musicStarted) {
        return;
    }

    try {

        await countdownAudio.play();

        musicStarted = true;

        console.log("Background music started.");

    } catch (error) {

        console.log(
            "Browser blocked autoplay. Waiting for user interaction."
        );

    }

}


// Attempt autoplay when page opens
startBackgroundMusic();


// If autoplay is blocked, start music after the first interaction
function startMusicAfterInteraction() {

    if (musicStarted) {
        return;
    }

    startBackgroundMusic();

}


document.addEventListener(
    'pointerdown',
    startMusicAfterInteraction,
    { once: true }
);

document.addEventListener(
    'keydown',
    startMusicAfterInteraction,
    { once: true }
);