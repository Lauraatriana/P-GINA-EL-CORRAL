const principal = document.getElementById('principal');
const opcion1 = document.getElementById('opcion1');
const opcion2 = document.getElementById('opcion2');
const opcion3 = document.getElementById('opcion3');
const opcion4 = document.getElementById('opcion4');
const opcion5 = document.getElementById('opcion5');
const opcion6 = document.getElementById('opcion6');

opcion1.onclick = function () {
  principal.src = "./img/acomp/papasGrandes.jpg";
};

opcion2.onclick = function () {
  principal.src = "./img/acomp/papasMedianas.jpg";
};

opcion3.onclick = function () {
  principal.src = "./img/acomp/papasCascoGrandes.jpg";
};

opcion4.onclick = function () {
  principal.src = "./img/acomp/papasCascoMedianas.jpg";
};

opcion5.onclick = function () {
  principal.src = "./img/acomp/YucasSinSuero.jpg";
};

opcion6.onclick = function () {
  principal.src = "./img/acomp/ArosDeCebolla.jpg";
};


var num = 0;


function Suma() {
    num++
    Escribir();

}

function Resta() {
    if (num > 1) {
    num--;
    Escribir();
}
}
function Escribir() {
    document.getElementById("demo").innerHTML = num
    if (isEsp) {
        document.getElementById("demo").innerHTML = text[0]
    }
    else {
        document.getElementById("demo").innerHTML = text[1]
    }
}