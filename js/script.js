const audioRayo = document.getElementById("audioRayo");
const audioBienvenida = document.getElementById("audioBienvenida");
const audioTroll = document.getElementById("audioTroll");
const boton = document.getElementById("modoSecreto");

let modoTroll = false;

boton.addEventListener("click", activarModo);

function activarModo(){

    if(modoTroll) return;

    modoTroll = true;

    const flash = document.querySelector(".flash");

    flash.classList.remove("activar");

    void flash.offsetWidth;

    flash.classList.add("activar");

    setTimeout(cambiarPagina,600);

}

function cambiarPagina(){

    document.body.classList.add("troll");

    // Título
    document.getElementById("titulo").innerHTML =
    "👹 EL PELADO TROLL 👹";

    // Subtítulo
    document.getElementById("subtitulo").innerHTML =
    "Donde otros ganan partidas... él encuentra la forma de complicarlas.";

    // Biografía
    document.getElementById("bioTitulo").innerHTML =
    "Biografía";

    document.getElementById("bioTexto").innerHTML =
    `El Pelado Troll es la contraparte caótica de la Divinidad Pelada.

    Se distrae con cualquier cosa, cambia de idea a mitad de la partida y
    tiene un talento especial para convertir una victoria asegurada en una
    partida de 60 minutos.

    Sus compañeros nunca saben qué esperar de él.`;

    // Defectos
    document.getElementById("tituloPoderes").innerHTML =
    "Defectos Legendarios";

    document.getElementById("poder1").innerHTML =
    "🧠 TDA Máximo";

    document.getElementById("textoPoder1").innerHTML =
    "Empieza una jugada... y se olvida de terminarla.";

    document.getElementById("poder2").innerHTML =
    "📱 Distracción Suprema";

    document.getElementById("textoPoder2").innerHTML =
    "Se distrae con cualquier cosa antes de mirar el minimapa.";

    document.getElementById("poder3").innerHTML =
    "🤡 Maestro del Trolleo";

    document.getElementById("textoPoder3").innerHTML =
    "Tiene el don de complicar las partidas más fáciles.";

    document.getElementById("poder4").innerHTML =
    "⏳ Nunca Terminar";

    document.getElementById("textoPoder4").innerHTML =
    "Cuando el nexo está abierto... decide ir a hacer otro objetivo.";

    // Campeones
    document.getElementById("tituloCampeones").innerHTML =
    "Campeones con los que más trolea";

    document.getElementById("champ1").innerHTML =
    "Mordekaiser";

    document.getElementById("champTexto1").innerHTML =
    "Entra al Reino de la Muerte... y se olvida por qué.";

    document.getElementById("champ2").innerHTML =
    "Shaco";

    document.getElementById("champTexto2").innerHTML =
    "Hasta sus propias cajas logran sorprenderlo.";

    document.getElementById("champ3").innerHTML =
    "Aphelios";

    document.getElementById("champTexto3").innerHTML =
    "Cinco armas distintas... pero nunca tiene equipada la correcta.";

    // Frase final
    document.getElementById("fraseFinal").innerHTML =
    "\"La victoria era una opción... el trolleo era inevitable.\"";

    // Imagen
    document.getElementById("fotoPrincipal").src =
    "images/5.jpeg";
    
}
window.addEventListener("load", () => {

    setTimeout(() => {
        audioRayo.play();
    }, 1600);

    setTimeout(() => {
        audioBienvenida.play();
    }, 2500);


});
function activarModo() {

    if (modoTroll) return;

    modoTroll = true;

    const flash = document.querySelector(".flash");

    flash.classList.remove("activar");
    void flash.offsetWidth;
    flash.classList.add("activar");

    // Suena el rayo
    audioRayo.currentTime = 0;
    audioRayo.play();

    // Espera a que termine el efecto del rayo
    setTimeout(() => {

        cambiarPagina();

        // Ahora sí suena el audio del Pelado Troll
        audioTroll.currentTime = 0;
        audioTroll.play();

    }, 600);

}