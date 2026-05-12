document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Evita que la página se recargue sola

            // Obtenemos los datos (en un proyecto real aquí irían a la base de datos)
            const name = document.getElementById('regName').value;
            const email = document.getElementById('regEmail').value;

            // Simulamos una carga estética
            const btn = e.target.querySelector('button');
            btn.innerText = "PROCESANDO...";
            btn.disabled = true;

            setTimeout(() => {
                alert(`¡Bienvenido a RËVA, ${name}! Tu cuenta ha sido creada con éxito.`);
                // Te redirige automáticamente al login después de 1 segundo
                window.location.href = 'login.html';
            }, 1500);
        });
    }
});