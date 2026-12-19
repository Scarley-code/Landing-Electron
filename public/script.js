const formulario = document.querySelector("form");
const cambiar = document.getElementById("cambiar");
const titulo = document.getElementById("titulo");
const boton = document.getElementById("submit");
const clave = document.getElementById("passwd");
const error = document.getElementById("error");

let registro = false;

// Usamos el mismo formulario para entrar y para crear una cuenta.
cambiar.addEventListener("click", function () {
  registro = !registro;
  error.textContent = "";
  clave.value = "";

  if (registro) {
    formulario.action = "/registro";
    titulo.textContent = "Crear cuenta";
    boton.textContent = "Registrarme";
    cambiar.textContent = "Ya tengo cuenta";
    clave.autocomplete = "new-password";
  } else {
    formulario.action = "/login";
    titulo.textContent = "Iniciar sesión";
    boton.textContent = "Entrar";
    cambiar.textContent = "Crear una cuenta";
    clave.autocomplete = "current-password";
  }
});

formulario.addEventListener("submit", async function (evento) {
  evento.preventDefault();

  const correo = document.getElementById("mail").value;

  try {
    const respuesta = await fetch(formulario.action, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correo: correo, clave: clave.value })
    });

    if (respuesta.ok) {
      window.location.href = "/gracias.html";
    } else {
      error.textContent = await respuesta.text();
    }
  } catch {
    error.textContent = "No se pudo conectar con el servidor.";
  }
});
