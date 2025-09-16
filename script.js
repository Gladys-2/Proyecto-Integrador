document.addEventListener("DOMContentLoaded", () => {

  // ===== REGISTRO =====
  const registroForm = document.getElementById("registroForm");
  if (registroForm) {
    registroForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.getElementById("nombre").value;
      const correo = document.getElementById("correo").value;
      const usuario = document.getElementById("usuario").value;
      const password = document.getElementById("password").value;
      const curso = document.getElementById("curso").value;

      // VALIDAR CORREO INSTITUCIONAL
      const dominioValido = /@colegio\.edu$|@instituto\.edu$/i;
      if (!dominioValido.test(correo)) {
        alert("⚠️ Ingresa un correo institucional válido (ejemplo@colegio.edu).");
        return;
      }

      // VALIDAR USUARIO
      const usuarioValido = /^[a-zA-Z0-9]{4,12}$/;
      if (!usuarioValido.test(usuario)) {
        alert("⚠️ El usuario debe tener 4-12 caracteres, solo letras y números, sin espacios ni símbolos.");
        return;
      }

      if (nombre && correo && usuario && password && curso) {
        const data = { nombre, correo, usuario, password, curso };
        localStorage.setItem(usuario, JSON.stringify(data));
        alert(`✅ Registro exitoso de ${nombre}`);
        window.location.href = "login.html";
      } else {
        alert("⚠️ Complete todos los campos.");
      }
    });
  }

  // ===== LOGIN =====
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const usuario = document.getElementById("loginUsuario").value;
      const password = document.getElementById("loginPassword").value;

      const data = localStorage.getItem(usuario);
      if (!data) {
        alert("❌ Usuario no encontrado.");
        return;
      }

      const usuarioData = JSON.parse(data);
      if (usuarioData.password === password) {
        localStorage.setItem("usuarioActual", usuario);
        alert(`✅ Bienvenido ${usuarioData.nombre}`);
        window.location.href = "dashboard.html";
      } else {
        alert("❌ Usuario o contraseña incorrecta.");
      }
    });
  }

  // ===== DASHBOARD =====
  const tablaUsuarios = document.getElementById("tablaUsuarios");
  const logoutBtn = document.getElementById("logoutBtn");

  if (tablaUsuarios) {
    tablaUsuarios.innerHTML = "";
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key === "usuarioActual") continue;
      const usuario = JSON.parse(localStorage.getItem(key));
      if (usuario && usuario.nombre) {
        const fila = `
          <tr>
            <td>${usuario.nombre}</td>
            <td>${usuario.correo}</td>
            <td>${usuario.usuario}</td>
            <td>${usuario.curso}</td>
          </tr>
        `;
        tablaUsuarios.innerHTML += fila;
      }
    }
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("usuarioActual");
      alert("👋 Sesión cerrada correctamente");
      window.location.href = "login.html";
    });
  }
});
