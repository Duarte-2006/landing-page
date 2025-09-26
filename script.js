
// ------------------- Modo Estelar -------------------
document.getElementById("cambiarColorBtn").addEventListener("click", function () {
    document.body.classList.toggle("modo-estelar");
    if (document.body.classList.contains("modo-estelar")) {
        document.body.style.backgroundColor = "#E94560";
        document.body.style.color = "#1A1A2E";
        this.textContent = "Modo Normal 🌍";
    } else {
        document.body.style.backgroundColor = "#1A1A2E";
        document.body.style.color = "#FFFFFF";
        this.textContent = "Modo Estelar ✨";
    }
});

// ------------------- Validación de Formulario -------------------
document.getElementById("registroForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();

    if (nombre.length < 3) {
        alert("El nombre debe tener al menos 3 caracteres.");
        return;
    }

    if (correo === "" || !correo.includes("@")) {
        alert("Por favor ingresa un correo válido.");
        return;
    }

    alert("🚀 Registro exitoso, pronto recibirás noticias cósmicas!");
    this.reset();
});

// ------------------- Mostrar contenido oculto -------------------
document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
        document.getElementById("infoOculta").classList.remove("hidden");
    }, 3000); // Mostrar después de 3 segundos
});
