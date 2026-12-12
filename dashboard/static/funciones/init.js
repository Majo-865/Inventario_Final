//INICIO DE SESIÓN - MARIAJOSÉ ECHAVARRÍA
const form = document.getElementById("loginForm");
const mensaje = document.getElementById("mensaje");

// Usuario y contraseña de prueba (solo para prácticas o prototipos)
const usuarioDemo = "admin";
const passwordDemo = "1234";

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const usuarioIngresado = document.getElementById("usuario").value.trim();
  const passwordIngresada = document.getElementById("contraseña").value;

  if (usuarioIngresado === usuarioDemo && passwordIngresada === passwordDemo) {
    localStorage.setItem("sesionActiva", usuarioIngresado);
    mensaje.textContent = "¡Inicio de sesión exitoso!";
    // Aquí puedes redirigir: window.location.href = "panel.html";
  } else {
    mensaje.textContent = "Usuario o contraseña incorrectos.";
  }
});
