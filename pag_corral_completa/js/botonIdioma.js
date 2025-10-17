document.addEventListener("DOMContentLoaded", function () {
    // Estado
    let idiomaActual = "es";

    // Elementos
    const boton = document.getElementById("botonIdioma");
    const bandera = document.getElementById("bandera");
    const tituloMenu = document.getElementById("titulomenu");
    const tituloRecomendados = document.getElementById("titulorecomendados");

    // Seguridad: si algo no existe, salimos
    if (!boton || !bandera || !tituloMenu || !tituloRecomendados) {
      console.warn("Faltan IDs en el HTML para el cambio de idioma.");
      return;
    }

    // Click en la bandera
    boton.addEventListener("click", function (e) {
      e.preventDefault();

      if (idiomaActual === "es") {
        // Cambiar a inglés
        idiomaActual = "en";
        tituloMenu.textContent = "Our Menu";
        tituloRecomendados.textContent = "Recommended";
        bandera.src = "./img/flag.png"; 
        bandera.alt = "English";
      } else {
        // Volver a español
        idiomaActual = "es";
        tituloMenu.textContent = "Nuestro menú";
        tituloRecomendados.textContent = "Recomendados";
        bandera.src = "./img/colombia.png";
        bandera.alt = "Español";
      }
    });
  });
