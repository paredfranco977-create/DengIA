window.addEventListener('DOMContentLoaded', () => {
    const scrollTarget = document.getElementById('content-section');
    
    const btnMapa = document.getElementById('btn-mapa');
    if (btnMapa) btnMapa.addEventListener('click', () => scrollTarget.scrollIntoView({ behavior: 'smooth' }));
    
    const btnInfo = document.getElementById('btn-info');
    if (btnInfo) btnInfo.addEventListener('click', () => scrollTarget.scrollIntoView({ behavior: 'smooth' }));
    
    const btnVerMas = document.getElementById('btn-ver-mas');
    if (btnVerMas) btnVerMas.addEventListener('click', () => scrollTarget.scrollIntoView({ behavior: 'smooth' }));

    const btnCerrar = document.getElementById('btn-cerrar-chat');
    const chatWindow = document.getElementById('chat-window');
    const btnFlotante = document.getElementById('btn-iniciar-chat-flotante');

    if (btnCerrar) {
        btnCerrar.addEventListener('click', () => {
            if (chatWindow.classList.contains('hidden')) {
                chatWindow.classList.remove('hidden');
                btnCerrar.innerText = "← Cerrar chat";
            } else {
                chatWindow.classList.add('hidden');
                btnCerrar.innerText = "← Abrir chat";
                btnFlotante.classList.remove('hidden');
            }
        });
    }
});
