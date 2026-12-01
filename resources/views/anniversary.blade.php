
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>The Story of Us</title>

    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

    <link
        href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@400;500;600&display=swap"
        rel="stylesheet"
    >

    <!-- CSS -->
    <link rel="stylesheet" href="{{ asset('css/anniversary.css') }}">
</head>

<body>

    <div class="top-right-controls">

        <!-- LANGUAGE SWITCHER -->
        <div class="language-switcher" id="languageSwitcher">

            <button
                type="button"
                class="language-button"
                id="languageButton"
                aria-label="Select language"
                aria-expanded="false"
            >
                <span id="currentLanguageFlag">
                    <img src="https://flagcdn.com/w40/gb.png" alt="English">
                </span>

                <span class="language-chevron">⌄</span>
            </button>

            <div class="language-dropdown">

                <button
                    type="button"
                    class="language-option active"
                    data-language="en"
                >
                    <img src="https://flagcdn.com/w40/gb.png" alt="UK flag">
                    <span>English</span>
                    <span class="language-check">✓</span>
                </button>

                <button
                    type="button"
                    class="language-option"
                    data-language="cs"
                >
                    <img src="https://flagcdn.com/w40/cz.png" alt="Czech flag">
                    <span>Čeština</span>
                    <span class="language-check"></span>
                </button>

            </div>
        </div>

        <!-- HAMBURGER MENU -->
        <div class="page-menu" id="pageMenu">

            <button
                type="button"
                class="page-menu-button"
                id="pageMenuButton"
                aria-label="Open navigation menu"
                aria-expanded="false"
            >
                <span></span>
                <span></span>
            </button>

            <div class="page-menu-dropdown" id="pageMenuDropdown">

                <a href="{{ url('/countdown') }}">
                    <span
                        data-en="Countdown to Indonesia"
                        data-cs="Odpočítávání do Indonésie"
                    >
                        Countdown to Indonesia
                    </span>

                    <span class="menu-arrow">↗</span>
                </a>

            </div>
        </div>

    </div>


    <!-- OPENING SCREEN -->
    <section class="opening-screen" id="openingScreen">

        <div class="opening-content">

            <h1 class="date-counter" id="dateCounter">
                26 FEBRUARY 2027
            </h1>

            <p
                class="subtitle"
                data-en="A STORY OF US"
                data-cs="NÁŠ PŘÍBĚH"
            >
                A STORY OF US
            </p>

        </div>

    </section>


    <!-- OUR STORY SCREEN -->
    <section class="next-screen" id="nextScreen">

        <div class="next-content">

            <h1
                data-en="Our Story"
                data-cs="Náš příběh"
            >
                Our Story
            </h1>

            <p
                data-en="OCTOBER 29, 2025 - FEBRUARY 26, 2027"
                data-cs="29. ŘÍJNA 2025 - 26. ÚNORA 2027"
            >
                OCTOBER 29, 2025 - FEBRUARY 26, 2027
            </p>

        </div>

        <!-- CONTINUE PROMPT -->
        <div class="continue-prompt" id="continuePrompt">

            <button type="button" id="continueButton">

                <span
                    data-en="LET'S TAKE A LOOK BACK"
                    data-cs="POJĎME SE OHLÉDNOUT"
                >
                    LET'S TAKE A LOOK BACK
                </span>

                <span class="down-arrow">
                    ▼
                </span>

            </button>

        </div>

    </section>


    <!-- TIMELINE SCREEN -->
    <section class="timeline-screen" id="timelineScreen">

        <!-- TIMELINE CONTENT -->
        <div class="timeline-content">

            @include('slides.slide1')
            @include('slides.slide2')
            @include('slides.slide3')
            @include('slides.slide4')
            @include('slides.slide5')
            @include('slides.slide6')
            @include('slides.slide7')
            @include('slides.slide8')
            @include('slides.slide9')
            @include('slides.slide10')
            @include('slides.slide11')
            @include('slides.slide12')
            @include('slides.slide13')
            @include('slides.slide14')
            @include('slides.slide15')
            @include('slides.slide16')
            @include('slides.slide17')
            @include('slides.slide18')
            @include('slides.slide19')
            @include('slides.slide20')
            @include('slides.slide21')
            @include('slides.slide22') 

        </div>


        <!-- TIMELINE SLIDER -->
        <div class="timeline-navigation">

           <input
                type="range"
                id="storySlider"
                class="story-slider"
                min="0"
                max="21"
                value="0"
                step="1"
                aria-label="Navigate through our story"
            >

            <div class="timeline-labels">

                <span
                    data-en="OCTOBER 29, 2025"
                    data-cs="29. ŘÍJNA 2025"
                >
                    OCTOBER 29, 2025
                </span>

                <span
                    data-en="FEBRUARY 26, 2027"
                    data-cs="26. ÚNORA 2027"
                >
                    FEBRUARY 26, 2027
                </span>

            </div>

        </div>

    </section>


    <!-- MUSIC PLAYER -->
    <div class="music-player" id="musicPlayer">

        <!-- MUSIC PANEL -->
        <div class="music-panel">

            <!-- CURRENT SONG -->
            <div class="music-track-info">

                <div class="music-cover">
                    ♪
                </div>

                <div class="music-track-details">

                    <p class="music-track-title" id="musicTitle">
                        Here Comes the Sun
                    </p>

                    <p class="music-track-artist" id="musicArtist">
                        The Beatles
                    </p>

                </div>

            </div>


            <!-- PROGRESS -->
            <div class="music-progress-container">

                <input
                    type="range"
                    id="musicProgress"
                    class="music-progress"
                    min="0"
                    max="100"
                    value="0"
                >

                <div class="music-time">
                    <span id="musicCurrentTime">0:00</span>
                    <span id="musicDuration">0:00</span>
                </div>

            </div>


            <!-- PLAYBACK CONTROLS -->
            <div class="music-controls">

                <button
                    type="button"
                    id="musicPrevious"
                    aria-label="Previous song"
                >
                    |◀
                </button>

                <button
                    type="button"
                    id="musicPlayPause"
                    class="music-play-button"
                    aria-label="Play music"
                >
                    ▶
                </button>

                <button
                    type="button"
                    id="musicNext"
                    aria-label="Next song"
                >
                    ▶|
                </button>

            </div>


            <!-- VOLUME -->
            <div class="music-volume">

                <button
                    type="button"
                    id="musicMute"
                    aria-label="Mute music"
                >
                    ♫
                </button>

                <input
                    type="range"
                    id="musicVolume"
                    class="music-volume-slider"
                    min="0"
                    max="1"
                    step="0.01"
                    value="0.65"
                    aria-label="Music volume"
                >

                <span id="musicVolumeValue">65%</span>

            </div>

        </div>


        <!-- TOGGLE BUTTON -->
        <button
            type="button"
            class="music-toggle"
            id="musicToggle"
            aria-label="Open music player"
            aria-expanded="false"
        >
            <span id="musicToggleIcon">♫</span>
        </button>

    </div>


    <!-- JAVASCRIPT -->
    <script src="{{ asset('js/anniversary.js') }}"></script>

</body>
</html>
