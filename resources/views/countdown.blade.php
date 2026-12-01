<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Until We Meet Again</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

    <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@400;500;600&display=swap"
        rel="stylesheet">

    <link rel="stylesheet" href="{{ asset('css/countdown.css') }}">
</head>

<body>

    <!-- TOP RIGHT CONTROLS -->
    <div class="top-right-controls">

        <!-- LANGUAGE SWITCHER -->
        <div class="language-switcher" id="languageSwitcher">

            <button type="button"
                    class="language-button"
                    id="languageButton"
                    aria-label="Select language"
                    aria-expanded="false">

                <span id="currentLanguageFlag">
                    <img src="https://flagcdn.com/w40/gb.png" alt="English">
                </span>

                <span class="language-chevron">⌄</span>
            </button>

            <div class="language-dropdown">

                <button type="button"
                        class="language-option active"
                        data-language="en">

                    <img src="https://flagcdn.com/w40/gb.png" alt="UK flag">
                    <span>English</span>
                    <span class="language-check">✓</span>
                </button>

                <button type="button"
                        class="language-option"
                        data-language="cs">

                    <img src="https://flagcdn.com/w40/cz.png" alt="Czech flag">
                    <span>Čeština</span>
                    <span class="language-check"></span>
                </button>

            </div>

        </div>


        <!-- HAMBURGER MENU -->
        <div class="page-menu" id="pageMenu">

            <button type="button"
                    class="page-menu-button"
                    id="pageMenuButton"
                    aria-label="Open navigation menu"
                    aria-expanded="false">

                <span></span>
                <span></span>

            </button>

            <div class="page-menu-dropdown">

                <a href="{{ url('/') }}" class="page-menu-link">

                    <span data-en="Our Story"
                          data-cs="Náš příběh">
                        Our Story
                    </span>

                    <span class="menu-arrow">↗</span>

                </a>

            </div>

        </div>

    </div>


    <!-- COUNTDOWN PAGE -->
    <main class="countdown-page">

        <!-- CIRCULAR COUNTDOWN -->
        <div class="countdown-circle">

            <svg class="circle-progress"
                 viewBox="0 0 700 700"
                 aria-hidden="true">

                <!-- PERMANENT OUTLINE -->
                <circle
                    class="circle-track"
                    cx="350"
                    cy="350"
                    r="330">
                </circle>

                <!-- REMAINING TIME -->
                <circle
                    class="circle-remaining"
                    id="circleRemaining"
                    cx="350"
                    cy="350"
                    r="330">
                </circle>

            </svg>


            <!-- CONTENT INSIDE CIRCLE -->
            <div class="countdown-content">

                <p class="eyebrow"
                   data-en="THE NEXT CHAPTER"
                   data-cs="DALŠÍ KAPITOLA">
                    THE NEXT CHAPTER
                </p>

                <h1
                    data-en="Until We Meet Again"
                    data-cs="Až se znovu setkáme">
                    Until We Meet Again
                </h1>

                <p class="countdown-description"
                   data-en="Every day brings us a little closer. One more sunrise, one less day apart."
                   data-cs="Každý den nás přibližuje. Ještě jeden východ slunce a o jeden den méně od sebe.">
                    Every day brings us a little closer.
                    One more sunrise, one less day apart.
                </p>

                <div class="countdown-date"
                     data-en="26 FEBRUARY 2027"
                     data-cs="26. ÚNORA 2027">
                    26 FEBRUARY 2027
                </div>


                <!-- COUNTDOWN TIMER -->
                <div class="countdown-timer">

                    <div class="countdown-unit">
                        <span id="days">000</span>
                        <p data-en="DAYS" data-cs="DNŮ">DAYS</p>
                    </div>

                    <div class="countdown-separator">:</div>

                    <div class="countdown-unit">
                        <span id="hours">00</span>
                        <p data-en="HOURS" data-cs="HODIN">HOURS</p>
                    </div>

                    <div class="countdown-separator">:</div>

                    <div class="countdown-unit">
                        <span id="minutes">00</span>
                        <p data-en="MINUTES" data-cs="MINUT">MINUTES</p>
                    </div>

                    <div class="countdown-separator">:</div>

                    <div class="countdown-unit">
                        <span id="seconds">00</span>
                        <p data-en="SECONDS" data-cs="SEKUND">SECONDS</p>
                    </div>

                </div>


                <p class="countdown-footer"
                   data-en="Until Indonesia gets to welcome you. ♡"
                   data-cs="Až tě Indonésie bude moci přivítat. ♡">
                    Until Indonesia gets to welcome you. ♡
                </p>

            </div>

        </div>

    </main>


    <!-- BACKGROUND MUSIC -->
    <audio id="countdownAudio" preload="auto">
        <source src="{{ asset('audio/meet.mp3') }}" type="audio/mpeg">
    </audio>


    <script src="{{ asset('js/countdown.js') }}"></script>

</body>
</html>