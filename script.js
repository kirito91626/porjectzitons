/* ========================================= */
/*               PARAMÈTRES                  */
/* ========================================= */

const MOTDEPASSE = "maxleplusfort";

/* ========================================= */
/*               HORLOGE                     */
/* ========================================= */

function updateClock(){

const now = new Date();

document.getElementById("clock").innerHTML =
now.toLocaleTimeString("fr-FR");

}

setInterval(updateClock,1000);

updateClock();

/* ========================================= */
/*          DISPARITION DU BOOT              */
/* ========================================= */

setTimeout(()=>{

document.getElementById("boot").style.display="none";

},3000);

/* ========================================= */
/*        TOUCHE ENTRÉE = VALIDER            */
/* ========================================= */

document
.getElementById("password")
.addEventListener("keydown",function(e){

if(e.key==="Enter"){

verifier();

}

});

/* ========================================= */
/*            MOT DE PASSE                   */
/* ========================================= */

function verifier(){

const input=document.getElementById("password");

if(input.value.toLowerCase()===MOTDEPASSE){

demarrerChargement();

}

else{

input.classList.add("shake");

input.style.borderColor="#ff3b3b";

setTimeout(()=>{

input.classList.remove("shake");

input.style.borderColor="#2d2d2d";

},400);

}

}
/* ========================================= */
/*              CHARGEMENT                   */
/* ========================================= */

function demarrerChargement(){

// Cache complètement la carte
document.querySelector(".card").style.display="none";

// Affiche le chargement
document.getElementById("loading").style.display="flex";

const progress=document.getElementById("progress");
const texte=document.getElementById("loadingText");

let valeur=0;

const timer=setInterval(()=>{

valeur++;

progress.style.width=valeur+"%";

if(valeur<=20){

texte.innerHTML="Connexion au serveur...";

}

else if(valeur<=45){

texte.innerHTML="Déchiffrement des fichiers...";

}

else if(valeur<=70){

texte.innerHTML="Vérification des accès...";

}

else if(valeur<=90){

texte.innerHTML="Préparation de l'indice...";

}

else{

texte.innerHTML="Accès autorisé";

}

if(valeur>=100){

clearInterval(timer);

setTimeout(afficherLogo,500);

}

},30);

}

/* ========================================= */
/*               LOGO                        */
/* ========================================= */

function afficherLogo(){

document.getElementById("loading").style.display="none";

const logo=document.getElementById("logo");

logo.style.display="block";

setTimeout(()=>{

logo.style.opacity="1";

logo.style.filter="blur(0px)";

},100);

// Après 20 secondes on lance l'autodestruction
setTimeout(lancerAutodestruction,20000);

}
/* ========================================= */
/*          AUTODESTRUCTION                  */
/* ========================================= */

function lancerAutodestruction(){

const box=document.getElementById("autodestruction");

box.style.display="block";

let secondes=20;

const compteur=document.getElementById("countdown");

compteur.innerHTML=secondes;

const timer=setInterval(()=>{

secondes--;

compteur.innerHTML=secondes;

if(secondes<=0){

clearInterval(timer);

explosion();

}

},1000);

}

/* ========================================= */
/*              EXPLOSION                    */
/* ========================================= */

function explosion(){

const flash=document.getElementById("flash");

flash.animate([

{opacity:0},

{opacity:1},

{opacity:0}

],{

duration:500

});

document.body.animate([

{transform:"translateX(-8px)"},

{transform:"translateX(8px)"},

{transform:"translateY(-6px)"},

{transform:"translateY(6px)"},

{transform:"translateX(0)"}

],{

duration:450

});

setTimeout(()=>{

document.body.innerHTML=`

<div style="

position:fixed;

inset:0;

background:black;

display:flex;

justify-content:center;

align-items:center;

font-family:Orbitron,sans-serif;

color:white;

font-size:22px;

letter-spacing:4px;

">

CONNEXION TERMINÉE

</div>

`;

},500);

}

/* ========================================= */
/*        RÉVÉLER LA RÉPONSE                 */
/* ========================================= */

function revele(){

document.body.innerHTML=`

<div style="

position:fixed;

inset:0;

background:black;

display:flex;

justify-content:center;

align-items:center;

">

<img

src="doigt.png"

style="

max-width:90%;

width:700px;

">

</div>

`;

}