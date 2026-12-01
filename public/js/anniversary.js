/* ========================================
   ELEMENT REFERENCES
======================================== */

const dateCounter = document.getElementById('dateCounter');

const openingScreen = document.getElementById('openingScreen');
const nextScreen = document.getElementById('nextScreen');


/* ========================================
   COUNTDOWN CONFIGURATION
======================================== */

// Starting date: February 26, 2027
const startDate = new Date(Date.UTC(2027, 1, 26));

// Target date: October 29, 2025
const targetDate = new Date(Date.UTC(2025, 9, 29));


/* ========================================
   DATE FORMATTER
======================================== */

let dateFormatter = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
});

function updateDateFormatter(language) {
    const locale = language === 'cs' ? 'cs-CZ' : 'en-GB';

    dateFormatter = new Intl.DateTimeFormat(locale, {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC'
    });
}


/* ========================================
   DISPLAY DATE
======================================== */

function displayDate(date) {
    dateCounter.textContent = dateFormatter.format(date);
}


/* ========================================
   INITIAL DATE
======================================== */

let currentDate = new Date(startDate.getTime());

displayDate(currentDate);


/* ========================================
   COUNTDOWN SPEED CONTROL
======================================== */

function getCountdownSpeed() {

    const totalDays = Math.round(
        (currentDate.getTime() - targetDate.getTime())
        / (1000 * 60 * 60 * 24)
    );

    if (totalDays >= 477) return 1000;
    if (totalDays >= 466) return 400;
    if (totalDays >= 454) return 100;
    if (totalDays >= 406) return 50;
    if (totalDays >= 30) return 8;
    if (totalDays >= 6) return 100;

    return 1000;
}


/* ========================================
   FAST-FORWARD COUNTDOWN
======================================== */

function countdownStep() {

    if (currentDate.getTime() <= targetDate.getTime()) {

        displayDate(targetDate);

        setTimeout(() => {
            transitionToTimeline();
        }, 2000);

        return;
    }

    currentDate.setUTCDate(currentDate.getUTCDate() - 1);

    displayDate(currentDate);

    setTimeout(countdownStep, getCountdownSpeed());
}


/* ========================================
   START COUNTDOWN
======================================== */

setTimeout(() => {
    countdownStep();
}, 1300);


/* ========================================
   TRANSITION TO OUR STORY
======================================== */

function transitionToTimeline() {

    openingScreen.classList.add('exit');

    setTimeout(() => {

        nextScreen.classList.add('visible');

        setTimeout(() => {

            document
                .getElementById('continuePrompt')
                .classList.add('visible');

        }, 1500);

    }, 500);
}


/* ========================================
   CONTINUE TO TIMELINE
======================================== */

const continueButton = document.getElementById('continueButton');

const timelineScreen = document.getElementById('timelineScreen');

const storySlider = document.getElementById('storySlider');


/* ========================================
   SCREEN TRANSITION
======================================== */

continueButton.addEventListener('click', () => {

    continueButton.disabled = true;

    nextScreen.classList.add('transition-out');

    timelineScreen.classList.add('active');

    const pageMenu = document.getElementById('pageMenu');

    if (pageMenu) {
        pageMenu.classList.add('visible');
    }

    startMusicPlayer();

});


/* ========================================
   STORY SLIDE TRANSITIONS
======================================== */

const storySlides = document.querySelectorAll('.story-slide');

let currentSlideIndex = 0;
let isTransitioning = false;
let pendingSlideIndex = null;

const slideTransitionDuration = 700;


/* ========================================
   INITIAL ACTIVE SLIDE
======================================== */

const initialActiveSlide = document.querySelector(
    '.story-slide.active'
);

if (initialActiveSlide) {

    currentSlideIndex = Array.from(storySlides).indexOf(
        initialActiveSlide
    );

}


/* ========================================
   SHOW STORY SLIDE
======================================== */

function showStorySlide(slideIndex) {

    if (slideIndex < 0 || slideIndex >= storySlides.length) {
        return;
    }

    if (slideIndex === currentSlideIndex && !isTransitioning) {
        return;
    }

    if (isTransitioning) {
        pendingSlideIndex = slideIndex;
        return;
    }

    const currentSlide = storySlides[currentSlideIndex];
    const nextSlide = storySlides[slideIndex];

    if (!currentSlide || !nextSlide) {
        return;
    }

    const movingForward = slideIndex > currentSlideIndex;

    isTransitioning = true;

    nextSlide.style.transition = 'none';

    nextSlide.style.transform = movingForward
        ? 'translateX(100%)'
        : 'translateX(-100%)';

    nextSlide.style.visibility = 'visible';
    nextSlide.style.zIndex = '1';

    void nextSlide.offsetWidth;

    nextSlide.style.transition =
        `transform ${slideTransitionDuration}ms cubic-bezier(0.16, 1, 0.3, 1)`;

    currentSlide.style.transition =
        `transform ${slideTransitionDuration}ms cubic-bezier(0.16, 1, 0.3, 1)`;

    if (movingForward) {

        nextSlide.style.transform = 'translateX(0)';
        currentSlide.style.transform = 'translateX(-100%)';

    } else {

        nextSlide.style.transform = 'translateX(0)';
        currentSlide.style.transform = 'translateX(100%)';

    }

    currentSlideIndex = slideIndex;

    storySlider.value = slideIndex;

    setTimeout(() => {

        currentSlide.style.transition = 'none';
        currentSlide.style.visibility = 'hidden';
        currentSlide.style.transform = 'translateX(100%)';
        currentSlide.style.zIndex = '';

        currentSlide.classList.remove('active');

        nextSlide.style.transition = 'none';
        nextSlide.style.visibility = 'visible';
        nextSlide.style.transform = 'translateX(0)';
        nextSlide.style.zIndex = '2';

        nextSlide.classList.add('active');

        void currentSlide.offsetWidth;
        void nextSlide.offsetWidth;

        currentSlide.style.transition = '';
        nextSlide.style.transition = '';

        isTransitioning = false;

        if (pendingSlideIndex !== null) {

            const nextIndex = pendingSlideIndex;

            pendingSlideIndex = null;

            if (nextIndex !== currentSlideIndex) {
                showStorySlide(nextIndex);
            }

        }

    }, slideTransitionDuration);

}


/* ========================================
   STORY SLIDER EVENT
======================================== */

storySlider.addEventListener('input', () => {

    const slideIndex = Number(storySlider.value);

    showStorySlide(slideIndex);

});


/* ========================================
   SLIDE 3 - INTERNAL MEDIA NAVIGATION
======================================== */

const slide3 = document.querySelector('.slide3');

if (slide3) {

    const mediaItems = slide3.querySelectorAll('.slide3-media-item');

    const prevButton = slide3.querySelector('#slide3Prev');
    const nextButton = slide3.querySelector('#slide3Next');

    const counter = slide3.querySelector('#slide3Counter');
    const title = slide3.querySelector('#slide3Title');
    const date = slide3.querySelector('#slide3Date');
    const description = slide3.querySelector('#slide3Description');

    const dots = slide3.querySelectorAll('.slide3-dots button');
    const gallery = slide3.querySelector('.slide3-gallery');

    let currentMediaIndex = 0;

    let touchStartX = 0;
    let touchEndX = 0;

    function showMedia(index) {

        if (index < 0 || index >= mediaItems.length) {
            return;
        }

        const currentVideo = mediaItems[currentMediaIndex]
            .querySelector('video');

        if (currentVideo) {
            currentVideo.pause();
            currentVideo.currentTime = 0;
        }

        currentMediaIndex = index;

        mediaItems.forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });

        const activeItem = mediaItems[index];

        counter.textContent =
            `${String(index + 1).padStart(2, '0')} / ${String(mediaItems.length).padStart(2, '0')}`;

        const language = document.documentElement.lang === 'cs' ? 'cs' : 'en';

        const slide6 = document.querySelector('.slide6');

        if (slide6) {
            slide6.scrollTo({
                top: 0,
                behavior: 'instant'
            });
        }

        title.textContent = language === 'cs'
            ? activeItem.dataset.titleCs || activeItem.dataset.title || ''
            : activeItem.dataset.title || '';

        date.textContent = language === 'cs'
            ? activeItem.dataset.dateCs || activeItem.dataset.date || ''
            : activeItem.dataset.date || '';

        description.textContent = language === 'cs'
            ? activeItem.dataset.captionCs || activeItem.dataset.caption || ''
            : activeItem.dataset.caption || '';

    }


    function nextMedia() {

        const nextIndex =
            (currentMediaIndex + 1) % mediaItems.length;

        showMedia(nextIndex);

    }


    function previousMedia() {

        const previousIndex =
            (currentMediaIndex - 1 + mediaItems.length) % mediaItems.length;

        showMedia(previousIndex);

    }


    prevButton.addEventListener('click', previousMedia);
    nextButton.addEventListener('click', nextMedia);


    dots.forEach((dot) => {

        dot.addEventListener('click', () => {
            showMedia(Number(dot.dataset.index));
        });

    });


    gallery.addEventListener('click', (event) => {

        if (
            event.target.closest('.slide3-arrow') ||
            event.target.closest('video')
        ) {
            return;
        }

        const rect = gallery.getBoundingClientRect();

        const clickPosition = event.clientX - rect.left;

        if (clickPosition < rect.width / 2) {
            previousMedia();
        } else {
            nextMedia();
        }

    });


    gallery.addEventListener('touchstart', (event) => {
        touchStartX = event.changedTouches[0].screenX;
    }, { passive: true });


    gallery.addEventListener('touchend', (event) => {

        touchEndX = event.changedTouches[0].screenX;

        const difference = touchStartX - touchEndX;

        if (Math.abs(difference) < 50) {
            return;
        }

        if (difference > 0) {
            nextMedia();
        } else {
            previousMedia();
        }

    }, { passive: true });


    showMedia(0);

}


/* ========================================
   MUSIC PLAYER
======================================== */

// Lanjutkan dengan Bagian 2 di bawah ini.

/* ========================================
   MUSIC PLAYER
======================================== */

// Music elements
const musicPlayer = document.getElementById('musicPlayer');
const musicToggle = document.getElementById('musicToggle');

const musicTitle = document.getElementById('musicTitle');
const musicArtist = document.getElementById('musicArtist');

const musicPlayPause = document.getElementById('musicPlayPause');
const musicPrevious = document.getElementById('musicPrevious');
const musicNext = document.getElementById('musicNext');

const musicMute = document.getElementById('musicMute');

const musicProgress = document.getElementById('musicProgress');
const musicCurrentTime = document.getElementById('musicCurrentTime');
const musicDuration = document.getElementById('musicDuration');

const musicVolume = document.getElementById('musicVolume');
const musicVolumeValue = document.getElementById('musicVolumeValue');


/* ========================================
   PLAYLIST
======================================== */

const playlist = [
    {
        title: 'Here Comes the Sun',
        artist: 'The Beatles',
        src: '/audio/herecomes.mp3'
    },
    {
        title: 'The Scientist',
        artist: 'Coldplay',
        src: '/audio/scientist.mp3'
    },
    {
        title: 'There Is A Light That Never Goes Out',
        artist: 'The Smiths',
        src: '/audio/thesmiths.mp3'
    }
];


/* ========================================
   AUDIO CONFIGURATION
======================================== */

const audio = new Audio();

audio.preload = 'auto';
audio.volume = 0.65;

let currentTrackIndex = 0;
let isMusicStarted = false;


/* ========================================
   FORMAT TIME
======================================== */

function formatMusicTime(seconds) {

    if (!Number.isFinite(seconds)) {
        return '0:00';
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;

}


/* ========================================
   LOAD TRACK
======================================== */

function loadMusicTrack(index) {

    if (index < 0 || index >= playlist.length) {
        return;
    }

    currentTrackIndex = index;

    const track = playlist[currentTrackIndex];

    audio.pause();

    audio.src = track.src;
    audio.load();

    musicTitle.textContent = track.title;
    musicArtist.textContent = track.artist;

    musicProgress.value = 0;

    musicCurrentTime.textContent = '0:00';
    musicDuration.textContent = '0:00';

    musicPlayPause.textContent = '▶';

    musicPlayPause.setAttribute(
        'aria-label',
        'Play music'
    );

}


/* ========================================
   PLAY MUSIC
======================================== */

async function playMusic() {

    try {

        await audio.play();

    } catch (error) {

        musicPlayPause.textContent = '▶';

        musicPlayPause.setAttribute(
            'aria-label',
            'Play music'
        );

        console.error('Music playback failed:', error);

    }

}


/* ========================================
   PAUSE MUSIC
======================================== */

function pauseMusic() {
    audio.pause();
}


/* ========================================
   PLAY / PAUSE BUTTON
======================================== */

function toggleMusic() {

    if (audio.paused) {
        playMusic();
    } else {
        pauseMusic();
    }

}


/* ========================================
   NEXT TRACK
======================================== */

function nextMusic() {

    const nextIndex =
        (currentTrackIndex + 1) % playlist.length;

    loadMusicTrack(nextIndex);

    playMusic();

}


/* ========================================
   PREVIOUS TRACK
======================================== */

function previousMusic() {

    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }

    const previousIndex =
        (currentTrackIndex - 1 + playlist.length) % playlist.length;

    loadMusicTrack(previousIndex);

    playMusic();

}


/* ========================================
   START PLAYER AFTER CONTINUE
======================================== */

function startMusicPlayer() {

    musicPlayer.classList.add('ready');

    if (isMusicStarted) {
        return;
    }

    isMusicStarted = true;

    loadMusicTrack(0);

    playMusic();

}


/* ========================================
   OPEN / CLOSE PLAYER
======================================== */

musicToggle.addEventListener('click', () => {

    const isOpen = musicPlayer.classList.toggle('open');

    musicToggle.setAttribute(
        'aria-expanded',
        String(isOpen)
    );

    musicToggle.setAttribute(
        'aria-label',
        isOpen ? 'Close music player' : 'Open music player'
    );

});


/* ========================================
   PLAYBACK BUTTON EVENTS
======================================== */

musicPlayPause.addEventListener('click', toggleMusic);

musicNext.addEventListener('click', nextMusic);

musicPrevious.addEventListener('click', previousMusic);


/* ========================================
   AUDIO PLAY / PAUSE STATE
======================================== */

audio.addEventListener('play', () => {

    musicPlayPause.textContent = 'Ⅱ';

    musicPlayPause.setAttribute(
        'aria-label',
        'Pause music'
    );

});


audio.addEventListener('pause', () => {

    musicPlayPause.textContent = '▶';

    musicPlayPause.setAttribute(
        'aria-label',
        'Play music'
    );

});


/* ========================================
   UPDATE PROGRESS
======================================== */

audio.addEventListener('timeupdate', () => {

    if (!Number.isFinite(audio.duration) || audio.duration <= 0) {
        return;
    }

    const progress =
        (audio.currentTime / audio.duration) * 100;

    musicProgress.value = progress;

    musicCurrentTime.textContent =
        formatMusicTime(audio.currentTime);

});


/* ========================================
   UPDATE DURATION
======================================== */

audio.addEventListener('loadedmetadata', () => {

    musicDuration.textContent =
        formatMusicTime(audio.duration);

});


/* ========================================
   SEEK MUSIC
======================================== */

musicProgress.addEventListener('input', () => {

    if (!Number.isFinite(audio.duration) || audio.duration <= 0) {
        return;
    }

    audio.currentTime =
        (Number(musicProgress.value) / 100) * audio.duration;

});


/* ========================================
   VOLUME CONTROL
======================================== */

musicVolume.addEventListener('input', () => {

    audio.volume = Number(musicVolume.value);

    musicVolumeValue.textContent =
        `${Math.round(audio.volume * 100)}%`;

    if (audio.volume > 0 && audio.muted) {
        audio.muted = false;
    }

    musicMute.textContent =
        audio.muted || audio.volume === 0 ? '×' : '♫';

});


/* ========================================
   MUTE / UNMUTE
======================================== */

musicMute.addEventListener('click', () => {

    audio.muted = !audio.muted;

    musicMute.textContent =
        audio.muted ? '×' : '♫';

});


/* ========================================
   AUTOMATIC NEXT TRACK
======================================== */

audio.addEventListener('ended', () => {
    nextMusic();
});


/* ========================================
   AUDIO ERROR HANDLING
======================================== */

audio.addEventListener('error', () => {

    console.error(
        'Unable to load audio file:',
        playlist[currentTrackIndex].src
    );

});

/* ========================================
   LANGUAGE SWITCHER
======================================== */

const languageSwitcher = document.getElementById('languageSwitcher');
const languageButton = document.getElementById('languageButton');
const currentLanguageFlag = document.getElementById('currentLanguageFlag');

const languageOptions = document.querySelectorAll('.language-option');

let currentLanguage = 'en';

const languageFlags = {
    en: 'https://flagcdn.com/w40/gb.png',
    cs: 'https://flagcdn.com/w40/cz.png'
};


/* ========================================
   OPEN / CLOSE DROPDOWN
======================================== */

languageButton.addEventListener('click', (event) => {

    event.stopPropagation();

    const isOpen = languageSwitcher.classList.toggle('open');

    languageButton.setAttribute(
        'aria-expanded',
        String(isOpen)
    );

});


/* ========================================
   TRANSLATE PAGE
======================================== */

function translatePage(language) {

    currentLanguage = language;

    document.querySelectorAll('[data-en][data-cs]').forEach(element => {

        const translatedText = element.getAttribute(`data-${language}`);

        if (translatedText !== null) {
            element.textContent = translatedText;
        }

    });

    currentLanguageFlag.innerHTML = `
        <img
            src="${languageFlags[language]}"
            alt="${language === 'cs' ? 'Czech flag' : 'UK flag'}"
        >
    `;

    languageOptions.forEach(option => {

        const isActive = option.dataset.language === language;

        option.classList.toggle('active', isActive);

        const check = option.querySelector('.language-check');

        if (check) {
            check.textContent = isActive ? '✓' : '';
        }

    });

    document.documentElement.lang = language;

    // Update currently active Slide 3 memory
    const activeMediaItem = document.querySelector('.slide3-media-item.active');

    if (activeMediaItem) {

        const slide3Title = document.getElementById('slide3Title');
        const slide3Date = document.getElementById('slide3Date');
        const slide3Description = document.getElementById('slide3Description');

        const isCzech = language === 'cs';

        slide3Title.textContent = isCzech
            ? activeMediaItem.dataset.titleCs || activeMediaItem.dataset.title
            : activeMediaItem.dataset.title;

        slide3Date.textContent = isCzech
            ? activeMediaItem.dataset.dateCs || activeMediaItem.dataset.date
            : activeMediaItem.dataset.date;

        slide3Description.textContent = isCzech
            ? activeMediaItem.dataset.captionCs || activeMediaItem.dataset.caption
            : activeMediaItem.dataset.caption;

    }

    // Update currently active Slide 19 gallery caption
    const activeSlide19Media = document.querySelector('.slide19-media-item.active');

    if (activeSlide19Media) {

        const slide19Title = document.getElementById('slide19Title');
        const slide19Date = document.getElementById('slide19Date');
        const slide19Description = document.getElementById('slide19Description');

        if (slide19Title && slide19Date && slide19Description) {

            slide19Title.textContent = language === 'cs'
                ? activeSlide19Media.dataset.titleCs || activeSlide19Media.dataset.title || ''
                : activeSlide19Media.dataset.title || '';

            slide19Date.textContent = language === 'cs'
                ? activeSlide19Media.dataset.dateCs || activeSlide19Media.dataset.date || ''
                : activeSlide19Media.dataset.date || '';

            slide19Description.textContent = language === 'cs'
                ? activeSlide19Media.dataset.captionCs || activeSlide19Media.dataset.caption || ''
                : activeSlide19Media.dataset.caption || '';

        }

    }

    updateDateFormatter(language);
    displayDate(currentDate);

}


/* ========================================
   SELECT LANGUAGE
======================================== */

languageOptions.forEach(option => {

    option.addEventListener('click', () => {

        const selectedLanguage = option.dataset.language;

        translatePage(selectedLanguage);

        languageSwitcher.classList.remove('open');

        languageButton.setAttribute(
            'aria-expanded',
            'false'
        );

    });

});


/* ========================================
   CLOSE DROPDOWN WHEN CLICKING OUTSIDE
======================================== */

document.addEventListener('click', (event) => {

    if (!languageSwitcher.contains(event.target)) {

        languageSwitcher.classList.remove('open');

        languageButton.setAttribute(
            'aria-expanded',
            'false'
        );

    }

});


/* ========================================
   INITIAL LANGUAGE
======================================== */

translatePage('en');


/* ========================================
   PAGE NAVIGATION MENU
======================================== */

const pageMenu = document.getElementById('pageMenu');
const pageMenuButton = document.getElementById('pageMenuButton');

if (pageMenu && pageMenuButton) {

    pageMenuButton.addEventListener('click', (event) => {

        event.stopPropagation();

        const isOpen = pageMenu.classList.toggle('open');

        pageMenuButton.setAttribute(
            'aria-expanded',
            String(isOpen)
        );

    });

    document.addEventListener('click', (event) => {

        if (!pageMenu.contains(event.target)) {

            pageMenu.classList.remove('open');

            pageMenuButton.setAttribute(
                'aria-expanded',
                'false'
            );

        }

    });

    document.addEventListener('keydown', (event) => {

        if (event.key === 'Escape') {

            pageMenu.classList.remove('open');

            pageMenuButton.setAttribute(
                'aria-expanded',
                'false'
            );

        }

    });

}


/* ========================================
   SLIDE 17 - VISA MEDIA GALLERY
======================================== */

document.addEventListener('DOMContentLoaded', function () {

    const gallery = document.getElementById('visaGallery');

    if (!gallery) return;

    const mediaItems = gallery.querySelectorAll('.slide17-media');
    const dots = gallery.querySelectorAll('.slide17-dot');

    const previousButton = gallery.querySelector('.slide17-prev');
    const nextButton = gallery.querySelector('.slide17-next');

    const caption = document.getElementById('visaGalleryCaption');

    const captions = [
        {
            en: 'The message I had been waiting so long to receive. ♡',
            cs: 'Zpráva, na kterou jsem tak dlouho čekal. ♡'
        },
        {
            en: 'After all that waiting, the visa was finally in my passport. ♡',
            cs: 'Po celém tom čekání bylo vízum konečně v mém pasu. ♡'
        }
    ];

    let currentIndex = 0;

    function getCurrentLanguage() {
        return document.documentElement.lang === 'cs' ? 'cs' : 'en';
    }

    function showMedia(index) {

        currentIndex = (index + mediaItems.length) % mediaItems.length;

        mediaItems.forEach(function (item, i) {
            item.classList.toggle('active', i === currentIndex);
        });

        dots.forEach(function (dot, i) {
            dot.classList.toggle('active', i === currentIndex);
        });

        if (caption) {

            const language = getCurrentLanguage();

            caption.textContent = captions[currentIndex][language];

        }

    }

    previousButton.addEventListener('click', function () {
        showMedia(currentIndex - 1);
    });

    nextButton.addEventListener('click', function () {
        showMedia(currentIndex + 1);
    });

    dots.forEach(function (dot, index) {

        dot.addEventListener('click', function () {
            showMedia(index);
        });

    });

    showMedia(0);

});


/* ========================================
   SLIDE 19 - CZECHIA GALLERY
======================================== */

document.addEventListener('DOMContentLoaded', function () {

    const gallery = document.querySelector('.slide19');

    if (!gallery) return;

    const mediaItems = Array.from(
        gallery.querySelectorAll('.slide19-media-item')
    );

    const previousButton = gallery.querySelector('#slide19Prev');
    const nextButton = gallery.querySelector('#slide19Next');

    const counter = gallery.querySelector('#slide19Counter');

    const dateElement = gallery.querySelector('#slide19Date');
    const titleElement = gallery.querySelector('#slide19Title');
    const descriptionElement = gallery.querySelector('#slide19Description');

    const dotsContainer = gallery.querySelector('#slide19Dots');

    if (
        mediaItems.length === 0 ||
        !previousButton ||
        !nextButton ||
        !counter ||
        !dateElement ||
        !titleElement ||
        !descriptionElement ||
        !dotsContainer
    ) {
        console.warn('Slide 19 gallery is missing one or more required elements.');
        return;
    }

    let currentIndex = 0;

    // Keep each data-index aligned with the media's actual position.
    mediaItems.forEach(function (item, index) {
        item.dataset.index = String(index);
    });

    // Generate one navigation dot for every media item.
    dotsContainer.innerHTML = '';

    mediaItems.forEach(function (_, index) {

        const dot = document.createElement('button');

        dot.type = 'button';
        dot.dataset.index = String(index);

        dot.setAttribute('aria-label', 'Go to memory ' + (index + 1));
        dot.setAttribute('title', 'Memory ' + (index + 1));

        dotsContainer.appendChild(dot);

    });

    const dots = Array.from(dotsContainer.querySelectorAll('button'));

    function getLanguage() {
        return document.documentElement.lang === 'cs' ? 'cs' : 'en';
    }

    function updateCaption() {

        const selectedMedia = mediaItems[currentIndex];
        const language = getLanguage();

        titleElement.textContent = language === 'cs'
            ? selectedMedia.dataset.titleCs || selectedMedia.dataset.title || ''
            : selectedMedia.dataset.title || '';

        dateElement.textContent = language === 'cs'
            ? selectedMedia.dataset.dateCs || selectedMedia.dataset.date || ''
            : selectedMedia.dataset.date || '';

        descriptionElement.textContent = language === 'cs'
            ? selectedMedia.dataset.captionCs || selectedMedia.dataset.caption || ''
            : selectedMedia.dataset.caption || '';

    }

    function showMedia(index) {

        if (index < 0) {
            index = mediaItems.length - 1;
        }

        if (index >= mediaItems.length) {
            index = 0;
        }

        mediaItems.forEach(function (item, itemIndex) {

            const video = item.querySelector('video');

            if (video && itemIndex !== index) {

                video.pause();

                try {
                    video.currentTime = 0;
                } catch (error) {
                    // Seeking may be unavailable before metadata loads.
                }

            }

            item.classList.toggle('active', itemIndex === index);

        });

        currentIndex = index;

        dots.forEach(function (dot, dotIndex) {

            const isActive = dotIndex === currentIndex;

            dot.classList.toggle('active', isActive);

            if (isActive) {
                dot.setAttribute('aria-current', 'true');
            } else {
                dot.removeAttribute('aria-current');
            }

        });

        counter.textContent =
            String(currentIndex + 1).padStart(2, '0') +
            ' / ' +
            String(mediaItems.length).padStart(2, '0');

        updateCaption();

        const activeDot = dots[currentIndex];

        if (activeDot && typeof dotsContainer.scrollTo === 'function') {

            const targetScrollLeft =
                activeDot.offsetLeft -
                (dotsContainer.clientWidth / 2) +
                (activeDot.clientWidth / 2);

            dotsContainer.scrollTo({
                left: Math.max(0, targetScrollLeft),
                behavior: 'smooth'
            });

        }

    }

    previousButton.addEventListener('click', function () {
        showMedia(currentIndex - 1);
    });

    nextButton.addEventListener('click', function () {
        showMedia(currentIndex + 1);
    });

    dots.forEach(function (dot, index) {

        dot.addEventListener('click', function () {
            showMedia(index);
        });

    });

    document.addEventListener('visibilitychange', function () {

        if (document.hidden) {

            const activeVideo = mediaItems[currentIndex].querySelector('video');

            if (activeVideo) {
                activeVideo.pause();
            }

        }

    });

    showMedia(0);

});