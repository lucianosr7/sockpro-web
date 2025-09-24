document.getElementById("formulario").addEventListener("submit", function(e) {
  let nombre = document.getElementById("nombre").value.trim();
  let email = document.getElementById("email").value.trim();
  let mensaje = document.getElementById("mensaje").value.trim();

  if (nombre === "" || email === "" || mensaje === "") {
    e.preventDefault();
    alert("Por favor, completa todos los campos.");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    e.preventDefault();
    alert("Por favor, ingresa un correo válido.");
  }
});