// QUIZ

function respuesta(opcion){

let resultado=document.getElementById("resultado");

if(opcion=="bien"){

resultado.innerHTML="✅ Correcto. La práctica mejora la seguridad al hablar.";

resultado.style.color="green";

}

else{

resultado.innerHTML="❌ Incorrecto. Siempre es importante prepararse.";

resultado.style.color="red";

}

}




// FORMULARIO

document.getElementById("formulario")
.addEventListener("submit",function(event){

event.preventDefault();


let nombre=document.getElementById("nombre").value;


document.getElementById("mensajeForm").innerHTML=
"🌸 Gracias "+nombre+" . Tu mensaje fue enviado correctamente.";


this.reset();

});
Readme 

