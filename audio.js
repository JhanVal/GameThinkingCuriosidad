// ========================================
// Cyberpunk Neuronal - Audio Manager
// audio.js
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    const music =
        document.getElementById("bgMusic");

    const musicBtn =
        document.getElementById("musicBtn");

    // Si la página no tiene audio,
    // no ejecutar nada.
    if (!music) return;

    // ------------------------------------
    // Configuración inicial
    // ------------------------------------

    music.volume = 0.20;

    // ------------------------------------
    // Estado guardado
    // ------------------------------------

    let musicEnabled =
        localStorage.getItem("musicEnabled");

    if (musicEnabled === null) {

        musicEnabled = "true";

        localStorage.setItem(
            "musicEnabled",
            "true"
        );
    }

    // ------------------------------------
    // Actualiza el texto del botón
    // ------------------------------------

    function updateButton() {

        if (!musicBtn) return;

        musicBtn.textContent =
            music.paused
                ? "🔇 Música OFF"
                : "🔊 Música ON";
    }

    // ------------------------------------
    // Reproducir música
    // ------------------------------------

    async function playMusic() {

        try {

            await music.play();

        } catch (error) {

            console.log(
                "Esperando interacción del usuario."
            );
        }

        updateButton();
    }

    // ------------------------------------
    // Pausar música
    // ------------------------------------

    function pauseMusic() {

        music.pause();

        updateButton();
    }

    // ------------------------------------
    // Restaurar estado guardado
    // ------------------------------------

    if (musicEnabled === "true") {

        playMusic();

    } else {

        pauseMusic();
    }

    // ------------------------------------
    // Botón ON/OFF
    // ------------------------------------

    if (musicBtn) {

        musicBtn.addEventListener(
            "click",
            () => {

                if (music.paused) {

                    playMusic();

                    localStorage.setItem(
                        "musicEnabled",
                        "true"
                    );

                } else {

                    pauseMusic();

                    localStorage.setItem(
                        "musicEnabled",
                        "false"
                    );
                }

                updateButton();
            }
        );
    }

    // ------------------------------------
    // Compatibilidad móvil
    // ------------------------------------
    // Algunos navegadores móviles
    // requieren interacción inicial.

    document.addEventListener(
        "click",
        () => {

            if (
                localStorage.getItem(
                    "musicEnabled"
                ) === "true"
            ) {

                if (music.paused) {

                    playMusic();
                }
            }

        },
        { once: true }
    );

    // ------------------------------------
    // Estado inicial del botón
    // ------------------------------------

    updateButton();

});