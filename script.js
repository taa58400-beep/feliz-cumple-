document.addEventListener("DOMContentLoaded", function () {
    // 1. Capturamos los elementos
    const btnEmpezar = document.getElementById("btnEmpezar");
    const seccionPregunta = document.getElementById("seccionPregunta");
    const tituloPortada = document.getElementById("tituloPortada");
    const btnSi = document.getElementById("btnSi");
    const btnNo = document.getElementById("btnNo");
    const mensajeError = document.getElementById("mensajeError");
    
    const pantallaInicio = document.getElementById("pantallaInicio");
    const pantallaSobre = document.getElementById("pantallaSobre");
    const clicSobre = document.getElementById("clicSobre");
    const tapaSobre = document.getElementById("tapaSobre");
    
    const pantallaCarta = document.getElementById("pantallaCarta");
    const pantallaAlbum = document.getElementById("pantallaAlbum");
    const btnControlMusica = document.getElementById("btnControlMusica");

    // Configuración de la música de fondo (Inicia desde el principio)
    const audio = new Audio("musica.mp3");
    audio.loop = true;
    audio.volume = 0.5;

    // Estado inicial limpio
    if (pantallaInicio) pantallaInicio.style.display = "flex";
    if (pantallaSobre) pantallaSobre.style.display = "none";
    if (pantallaCarta) pantallaCarta.style.display = "none";
    if (pantallaAlbum) pantallaAlbum.style.display = "none";

    // 2. Clic en "Presiona aquí" (Aquí arranca la música desde el inicio)
    if (btnEmpezar) {
        btnEmpezar.addEventListener("click", function () {
            // Reproducir música inmediatamente con la primera interacción
            audio.play().then(() => {
                console.log("Música iniciada correctamente al comienzo");
            }).catch(error => {
                console.log("Autoplay bloqueado, pero se intentará reproducir:", error);
            });

            btnEmpezar.style.display = "none";
            tituloPortada.style.display = "none";
            if (seccionPregunta) seccionPregunta.style.display = "block";
        });
    }

    // 3. Clic en "Sí"
    if (btnSi) {
        btnSi.addEventListener("click", function () {
            if (pantallaInicio) {
                pantallaInicio.style.display = "none";
                pantallaInicio.style.visibility = "hidden";
            }
            if (pantallaSobre) {
                pantallaSobre.style.display = "flex";
            }
        });
    }

    // 4. Clic en "No"
    if (btnNo) {
        btnNo.addEventListener("click", function () {
            if (mensajeError) {
                mensajeError.textContent = "Mmm... creo que te has equivocado de persona 🤭";
            }
        });
    }

    // 5. Apertura del sobre para mostrar la carta
    if (clicSobre || tapaSobre) {
        const disparadorSobre = clicSobre || tapaSobre;
        disparadorSobre.addEventListener("click", function () {
            if (pantallaSobre) pantallaSobre.style.display = "none";
            if (pantallaCarta) pantallaCarta.style.display = "flex";

            // Inicializar el libro de la carta con Turn.js
            if (typeof $ !== 'undefined' && $("#book").turn) {
                if (!$("#book").data('turn')) {
                    $("#book").turn({
                        width: 760,
                        height: 500,
                        autoCenter: true,
                        gradients: true,
                        acceleration: true,
                        pages: 4 // Asegúrate de que coincida con el número de páginas de tu carta
                    });
                }
            }
        });
    }

    // 6. Control de música (Botón flotante)
    let mIsPlaying = true;
    if (btnControlMusica) {
        btnControlMusica.addEventListener("click", function () {
            if (mIsPlaying) {
                audio.pause();
                btnControlMusica.textContent = "🔇";
            } else {
                audio.play();
                btnControlMusica.textContent = "🎵";
            }
            mIsPlaying = !mIsPlaying;
        });
    }
});

// 7. Función global para abrir el álbum de fotos al hacer clic en el botón de la carta
function abrirAlbumFotos() {
    const pantallaCarta = document.getElementById("pantallaCarta");
    const pantallaAlbum = document.getElementById("pantallaAlbum");

    if (pantallaCarta) pantallaCarta.style.display = "none";
    if (pantallaAlbum) pantallaAlbum.style.display = "flex";

    // Inicializar el Turn.js del álbum de fotos (9 páginas exactas)
    if (typeof $ !== 'undefined' && $("#albumFotos").turn) {
        if (!$("#albumFotos").data('turn')) {
            $("#albumFotos").turn({
                width: 760,
                height: 500,
                autoCenter: true,
                gradients: true,
                acceleration: true,
                pages: 9,
                page: 1
            });
        }
    }
}
document.addEventListener("DOMContentLoaded", function() {
    const btnEmpezar = document.getElementById("btnEmpezar");
    const contenedorRegresiva = document.getElementById("contenedorCuentaRegresiva");
    const seccionPregunta = document.getElementById("seccionPregunta");
    const btnSi = document.getElementById("btnSi");
    const btnNo = document.getElementById("btnNo");
    const mensajeError = document.getElementById("mensajeError");
    
    const pantallaInicio = document.getElementById("pantallaInicio");
    const pantallaSobre = document.getElementById("pantallaSobre");
    const pantallaCarta = document.getElementById("pantallaCarta");
    const pantallaAlbum = document.getElementById("pantallaAlbum");

    // Fecha objetivo: 9 de agosto de 2026 a las 00:00 hrs
    const fechaObjetivo = new Date("2026-08-09T00:00:00").getTime();

    function actualizarReloj() {
        const ahora = new Date().getTime();
        const diferencia = fechaObjetivo - ahora;

        if (diferencia <= 0) {
            // ¡Llegó el día! Se oculta el reloj y aparece el botón para entrar
            clearInterval(intervaloTiempo);
            contenedorRegresiva.style.display = "none";
            btnEmpezar.style.display = "inline-block";
        } else {
            // Calcular días, horas, minutos y segundos exactos
            const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
            const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
            const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

            // Inyectar los valores en pantalla asegurando dos dígitos
            document.getElementById("dias").innerText = String(dias).padStart(2, '0');
            document.getElementById("horas").innerText = String(horas).padStart(2, '0');
            document.getElementById("minutos").innerText = String(minutos).padStart(2, '0');
            document.getElementById("segundos").innerText = String(segundos).padStart(2, '0');
        }
    }

    // Ejecutar inmediatamente y mantener actualizándose cada segundo
    actualizarReloj();
    const intervaloTiempo = setInterval(actualizarReloj, 1000);

    // Acción del botón al iniciar (cuando ya esté desbloqueado)
    if(btnEmpezar) {
        btnEmpezar.addEventListener("click", function() {
            btnEmpezar.style.display = "none";
            seccionPregunta.style.display = "block";
        });
    }

    // --- VERIFICACIÓN DE NOMBRE ---
    if(btnSi) {
        btnSi.addEventListener("click", function() {
            pantallaInicio.style.display = "none";
            pantallaSobre.style.display = "flex";
        });
    }

    if(btnNo) {
        btnNo.addEventListener("click", function() {
            mensajeError.innerText = "Mmm... creo que te equivocaste de persona 🤭 Este detalle es exclusivo para Elena.";
        });
    }

    // --- ABRIR CARTA (SOBRE 3D) ---
    const clicSobre = document.getElementById("clicSobre");
    if(clicSobre) {
        clicSobre.addEventListener("click", function() {
            pantallaSobre.style.display = "none";
            pantallaCarta.style.display = "flex";
            
            if ($('#book').length && !$('#book').data('turn')) {
                $('#book').turn({
                    width: 700,
                    height: 450,
                    autoCenter: true,
                    elevation: 50,
                    gradients: true
                });
            }
        });
    }
});

// --- FUNCIÓN PARA SALTAR AL ÁLBUM DE FOTOS ---
function abrirAlbumFotos() {
    document.getElementById("pantallaCarta").style.display = "none";
    document.getElementById("pantallaAlbum").style.display = "flex";

    if ($('#albumFotos').length && !$('#albumFotos').data('turn')) {
        $('#albumFotos').turn({
            width: 750,
            height: 500,
            autoCenter: true,
            elevation: 50,
            gradients: true
        });
    }
}