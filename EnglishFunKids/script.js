//======================================
// ENGLISH FUN KIDS
// SCRIPT PRINCIPAL
//======================================

const zonaJuego = document.getElementById("zonaJuego");

function mostrarJuego(juego){

if(juego=="memoria"){

zonaJuego.innerHTML=`

<h2>🃏 Juego de Memoria</h2>

<p>Encuentra las parejas iguales.</p>

<div class="memory">

<button onclick="voltear(this,'🍎')">❓</button>

<button onclick="voltear(this,'🐱')">❓</button>

<button onclick="voltear(this,'🐶')">❓</button>

<button onclick="voltear(this,'🍎')">❓</button>

<button onclick="voltear(this,'🐱')">❓</button>

<button onclick="voltear(this,'🐶')">❓</button>

</div>

`;

}

else if(juego=="unir"){

zonaJuego.innerHTML=`

<h2>🍎 Une la Imagen</h2>

<p>Selecciona la respuesta correcta.</p>

<div class="quiz">

<p>🍎 corresponde a:</p>

<button onclick="correcto()">Apple</button>

<button onclick="incorrecto()">Dog</button>

<button onclick="incorrecto()">Cat</button>

</div>

`;

}

else if(juego=="completar"){

zonaJuego.innerHTML=`

<h2>✍ Completa la palabra</h2>

<p>A _ P L E</p>

<input type="text" id="respuesta">

<br><br>

<button onclick="comprobarPalabra()">

Comprobar

</button>

`;

}

else if(juego=="quiz"){

zonaJuego.innerHTML=`

<h2>✔ Quiz</h2>

<p>¿Cómo se dice GATO en inglés?</p>

<button onclick="incorrecto()">Dog</button>

<button onclick="correcto()">Cat</button>

<button onclick="incorrecto()">House</button>

`;

}

}

function correcto(){

alert("🎉 ¡Correcto! ⭐");

}

function incorrecto(){

alert("❌ Inténtalo nuevamente.");

}

function comprobarPalabra(){

let texto=document.getElementById("respuesta").value;

texto=texto.toUpperCase();

if(texto=="P"){

alert("🎉 Muy bien. La palabra es APPLE.");

}

else{

alert("Respuesta incorrecta.");

}

}
let primeraCarta=null;
let segundaCarta=null;

function voltear(boton,emoji){

if(boton.innerHTML!="❓"){
return;
}

boton.innerHTML=emoji;

if(primeraCarta==null){

primeraCarta=boton;

}

else{

segundaCarta=boton;

setTimeout(verificar,700);

}

}

function verificar(){

if(primeraCarta.innerHTML==segundaCarta.innerHTML){

alert("🎉 ¡Encontraste una pareja!");

primeraCarta.style.background="#4CAF50";
segundaCarta.style.background="#4CAF50";

}

else{

primeraCarta.innerHTML="❓";
segundaCarta.innerHTML="❓";

}

primeraCarta=null;
segundaCarta=null;

}
