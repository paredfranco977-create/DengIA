const chatbotFlow = {
    inicio: {
        mensaje: "¡Hola! 🦟 Soy tu asistente contra el dengue.\n¿Qué querés saber hoy?\nElegí una de las opciones abajo.",
        opciones: [
            { texto: "Sobre el mosquito", destino: "sobre_mosquito" },
            { texto: "¿Cómo evitar picaduras de mosquitos?", destino: "evitar_picaduras" },
            { texto: "Síntomas", destino: "sintomas" },
            { texto: "Cómo prevenir", destino: "como_prevenir" },
            { texto: "¿Sospechas que tenés dengue?", destino: "sospecha_dengue" },
            { texto: "¿Qué hacer ante un diagnóstico positivo de dengue?", destino: "diagnostico_positivo" },
            { texto: "Vacunación", destino: "vacunacion" },
            { texto: "Información oficial", destino: "info_oficial" }
        ]
    },
    sobre_mosquito: {
        mensaje: "🦟 **¿Cómo identifico al mosquito?**\nEl Aedes aegypti es negro con franjas blancas en sus patas y abdomen. Es el principal transmisor.\n\n¿Querés saber dónde suele reproducirse?",
        opciones: [
            { texto: "Sí", destino: "donde_reproduce" },
            { texto: "No, volver al menú", destino: "inicio" }
        ]
    },
    donde_reproduce: {
        mensaje: "🪣 **¿Dónde se reproduce?**\nEn recipientes que acumulan agua: baldes, macetas, neumáticos. Deja huevos pegados en las paredes internas (resisten meses secos). Limpiá todo el año.\n\n¿Querés saber cómo se transmite?",
        opciones: [
            { texto: "Sí", destino: "como_transmite" },
            { texto: "No, volver al menú", destino: "inicio" }
        ]
    },
    como_transmite: {
        mensaje: "🔁 **¿Cómo se transmite?**\nPor picadura de mosquito infectado. NO se contagia de persona a persona.\n\n¿Querés saber cuáles son los síntomas?",
        opciones: [
            { texto: "Sí", destino: "sintomas" },
            { texto: "No, volver al menú", destino: "inicio" }
        ]
    },
    evitar_picaduras: {
        mensaje: "🛡️ **¿Cómo evitar picaduras de mosquitos?**\nAdemás de las acciones de prevención para la formación de criaderos del Aedes aegypti, también es importante prevenir las picaduras del mosquito. Para ello:\n- Usar siempre repelentes, siguiendo cuidadosamente las recomendaciones del envase.\n- Utilizar ropa clara que cubra los brazos y las piernas, especialmente durante las actividades al aire libre.\n- Colocar mosquiteros en puertas y ventanas, y cuando sea posible usar ventiladores o aire acondicionado en las habitaciones.\n- Proteger cunas y cochecitos de bebés con telas mosquiteras.\n- Utilizar repelentes ambientales como tabletas (interior) y espirales (exterior).\n\n⚠️ **¡Importante!**\nLas personas embarazadas deben extremar los cuidados para protegerse de las picaduras.",
        opciones: [
            { texto: "Sobre los repelentes comerciales y su aplicación", destino: "repelentes_comerciales" },
            { texto: "Volver al menú", destino: "inicio" }
        ]
    },
    repelentes_comerciales: {
        mensaje: "🧴 **Sobre los repelentes comerciales y su aplicación**\nExisten numerosos repelentes comerciales para insectos disponibles en el mercado, cada uno de los cuales contiene un principio activo (sustancia) específico. El más usado es el DEET cuya concentración puede variar de un producto a otro de acuerdo a la marca, forma de presentación (crema/ spray, aerosol, etc.).\n\n⚠️ **¡Importante!**\nCuando se usa repelente en un niño, el adulto debe aplicarlo en sus propias manos y después extenderlo sobre la piel del niño, y no aplicarlo sobre su ropa.\n\nEs importante conocer la concentración de DEET de un repelente, debido a que la duración de la protección que nos da un repelente contra las picaduras de mosquitos depende de la concentración. Por ejemplo, un producto con DEET al 10% protege durante 2/3 horas mientras que uno con DEET al 25% protege durante 6 horas en promedio. Por eso es importante revisar la etiqueta del producto para conocer su concentración.\n\n⚠️ **¡Importante!**\nSi usamos un repelente de menor concentración de DEET, hay que aplicarlo con mayor frecuencia.",
        opciones: [
            { texto: "Más información sobre repelentes", link: "https://www.argentina.gob.ar/anmat/" },
            { texto: "Volver al menú", destino: "inicio" }
        ]
    },
    sintomas: {
        mensaje: "🤒 **¿Cuáles son los síntomas?**\nArrancan con fiebre de 38° o más (2 a 7 días). Prestá atención a:\n- Dolor de cabeza fuerte (detrás de los ojos).\n- Dolores musculares/articulares.\n- Cansancio extremo.\n- Náuseas o vómitos.\n- Sarpullido o sangrado.\n⚠️ No te automediques.\n\n¿Querés buscar el centro de salud más cercano?",
        opciones: [
            { texto: "Sí, buscar en el mapa", accion: "ir_mapa" },
            { texto: "No, volver al menú", destino: "inicio" }
        ]
    },
    como_prevenir: {
        mensaje: "🏡 **¿Cómo prevenir criaderos en mi casa?**\nHagamos un chequeo rápido. ¿Tenés alguno de estos en tu casa?\n- Macetas\n- Baldes o recipientes\n- Bebederos de animales\n- Canaletas o desagües\n- Piscina",
        opciones: [
            { texto: "Sí, tengo", destino: "prevenir_criaderos_si" },
            { texto: "No tengo. Volver al menú", destino: "inicio" },
            { texto: "Encontré un posible criadero", destino: "encontre_criadero" },
            { texto: "¿Cómo prevenir picaduras?", destino: "evitar_picaduras" }
        ]
    },
    prevenir_criaderos_si: {
        mensaje: "💧 La forma más eficaz es eliminar, vaciar o tapar todos los recipientes que acumulen agua limpia.\n- Eliminá objetos en desuso.\n- Da vuelta los objetos útiles.\n- Tapá los depósitos de agua.\n- Limpiá bebederos cada 3 días.\n\n¿Querés saber cómo prevenir picaduras?",
        opciones: [
            { texto: "Sí", destino: "evitar_picaduras" },
            { texto: "No, volver al menú", destino: "inicio" }
        ]
    },
    encontre_criadero: {
        mensaje: "🔍 **Encontré un posible criadero**\n¿Dónde lo encontraste?",
        opciones: [
            { texto: "En mi casa", destino: "criadero_casa" },
            { texto: "En la calle/espacio público", destino: "criadero_calle" },
            { texto: "Volver al menú", destino: "inicio" }
        ]
    },
    criadero_casa: {
        mensaje: "🏠 Si el recipiente puede eliminarse, descartalo. Si necesitás conservarlo, mantenelo tapado, dado vuelta o protegido de la lluvia.",
        opciones: [
            { texto: "Volver al menú", destino: "inicio" }
        ]
    },
    criadero_calle: {
        mensaje: "🗺️ Podés reportarlo en nuestro MAPA COLABORATIVO para que quede registrado. Podés agregar una foto y la ubicación.",
        opciones: [
            { texto: "Ir al mapa de Deng.IA", accion: "ir_mapa" },
            { texto: "Volver al menú", destino: "inicio" }
        ]
    },
    sospecha_dengue: {
        mensaje: "🩺 **¿Sospechas que tenés dengue?**\n**No te automediques.**\nLa reacción más común suele ser intentar bajar la fiebre (u otros síntomas) con medicamentos que no son recomendables para tratar un posible cuadro de dengue (por ejemplo, aspirina, ibuprofeno, ketorolac, inyectables intramusculares).\n\nDirigíte al centro de salud más cercano, para que te puedan evaluar y, en el caso que sea necesario, realizar los estudios correspondientes.\n\n⚠️ **¡Importante!**\nLas personas embarazadas y/o con alguna comorbilidad (hipertensión, diabetes, etc.) deben extremar los cuidados y acudir inmediatamente al servicio de salud en caso de sospecha de dengue.",
        opciones: [
            { texto: "Buscar centro de salud en el mapa", accion: "ir_mapa" },
            { texto: "Volver al menú", destino: "inicio" }
        ]
    },
    diagnostico_positivo: {
        mensaje: "📋 **¿Qué hacer ante un diagnóstico positivo de dengue?**\nSi el personal de salud te confirma que tenés dengue, prestá atención a las siguientes indicaciones para tratar los síntomas y la evolución de la enfermedad:\n- El tratamiento consiste en mucho reposo e hidratación (3 a 4 litros por día). La insistencia en la hidratación se debe a que puede evitar los cuadros graves de la enfermedad.\n- Asistí a los controles indicados por el personal de salud hasta obtener el alta médica. Es importante que no dejes de asistir aun cuando baja o desaparece la fiebre. Al contrario, es cuando más atento/a tenés que estar.\n- Prestá atención a la aparición de los llamados **“signos de alarma”** durante la fiebre o luego de ella:\n  • Dolor abdominal intenso;\n  • Irritabilidad, somnolencia y/o letargo;\n  • Sangrado de mucosas (encías, nariz, etc.);\n  • Vómitos persistentes;\n  • Dificultad para respirar.",
        opciones: [
            { texto: "Volver al menú", destino: "inicio" }
        ]
    },
    vacunacion: {
        mensaje: "💉 **¿Qué vacunas hay y dónde me puedo vacunar?**\nEn Argentina está aprobada la vacuna QDENGA (TAK-003). El Ministerio de Salud prioriza a personas de 15 a 39 años en zonas con más casos. Consultá disponibilidad en tu centro de salud.\n\n¿Querés buscar el centro de salud más cercano?",
        opciones: [
            { texto: "Sí, buscar en el mapa", accion: "ir_mapa" },
            { texto: "No, volver al menú", destino: "inicio" }
        ]
    },
    info_oficial: {
        mensaje: "Quiero acceder a...",
        opciones: [
            { texto: "Ministerio de Salud de la Nación", link: "https://www.argentina.gob.ar/salud/dengue" },
            { texto: "Información OPS/OMS", link: "https://www.paho.org/es/temas/dengue" },
            { texto: "Volver al menú", destino: "inicio" }
        ]
    }
};

let historial = [];
const chatHistory = document.getElementById('chat-history');
const chatOptionsContainer = document.getElementById('chat-options-container');
const btnVolverAtras = document.getElementById('btn-volver-atras');
const chatWindow = document.getElementById('chat-window');
const btnFlotante = document.getElementById('btn-iniciar-chat-flotante');

function scrollBottom() {
    setTimeout(() => {
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }, 50);
}

function showTypingIndicator() {
    const row = document.createElement('div');
    row.className = 'msg-row bot typing-row';
    row.innerHTML = `
        <div class="bot-avatar"><img src="avatar.png" alt="Bot"></div>
        <div class="typing-indicator">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        </div>
    `;
    chatHistory.appendChild(row);
    scrollBottom();
    return row;
}

function appendBotMessage(text) {
    const row = document.createElement('div');
    row.className = 'msg-row bot';
    const formattedText = text.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
    row.innerHTML = `
        <div class="bot-avatar"><img src="avatar.png" alt="Bot"></div>
        <div class="bubble bot">${formattedText}</div>
    `;
    chatHistory.appendChild(row);
    scrollBottom();
}

function appendUserMessage(text) {
    const row = document.createElement('div');
    row.className = 'msg-row user';
    row.innerHTML = `<div class="bubble user">${text}</div>`;
    chatHistory.appendChild(row);
    scrollBottom();
}

function renderOptions(opciones) {
    chatOptionsContainer.innerHTML = '';
    opciones.forEach((op, index) => {
        const btn = document.createElement('button');
        btn.className = 'chat-option-btn';
        btn.innerText = op.texto;
        btn.style.animationDelay = `${index * 0.05}s`;
        
        btn.onclick = () => {
            if (op.link) {
                window.open(op.link, '_blank');
            } else if (op.accion === "ir_mapa") {
                const target = document.getElementById('content-section');
                if (target) target.scrollIntoView({ behavior: 'smooth' });
                appendUserMessage(op.texto);
                
                setTimeout(() => {
                    chatHistory.innerHTML = '';
                    chatWindow.classList.add('hidden');
                    btnFlotante.classList.remove('hidden');
                }, 1500);
            } else if (op.destino) {
                chatOptionsContainer.innerHTML = ''; 
                if (op.destino !== 'inicio') {
                    appendUserMessage(op.texto);
                }
                const typingRow = showTypingIndicator();
                setTimeout(() => {
                    typingRow.remove();
                    renderNodo(op.destino);
                }, 600);
            }
        };
        chatOptionsContainer.appendChild(btn);
    });
}

function renderNodo(nodoID, isBack = false) {
    if (nodoID === 'inicio' && chatHistory.innerHTML !== '') {
        chatHistory.innerHTML = ''; 
        historial = []; 
    }

    if (!isBack && (historial.length === 0 || historial[historial.length - 1] !== nodoID)) {
        historial.push(nodoID);
    }
    
    const nodo = chatbotFlow[nodoID];
    appendBotMessage(nodo.mensaje);
    renderOptions(nodo.opciones);

    if (historial.length > 1) {
        btnVolverAtras.classList.remove('hidden');
    } else {
        btnVolverAtras.classList.add('hidden');
    }
}

function initChatView() {
    chatHistory.innerHTML = '';
    chatOptionsContainer.innerHTML = '';
    btnVolverAtras.classList.add('hidden');
    chatWindow.classList.add('hidden');
    btnFlotante.classList.remove('hidden');
    historial = [];
}

btnFlotante.addEventListener('click', () => {
    btnFlotante.classList.add('hidden');
    chatWindow.classList.remove('hidden');
    chatOptionsContainer.innerHTML = '';
    const typingRow = showTypingIndicator();
    setTimeout(() => {
        typingRow.remove();
        renderNodo('inicio');
    }, 600);
});

btnVolverAtras.addEventListener('click', () => {
    if (historial.length > 1) {
        historial.pop(); 
        const prevID = historial[historial.length - 1];
        
        chatOptionsContainer.innerHTML = '';
        appendUserMessage("Deshacer / Volver atrás");
        
        const typingRow = showTypingIndicator();
        setTimeout(() => {
            typingRow.remove();
            if (prevID === 'inicio') {
                chatHistory.innerHTML = '';
            }
            renderNodo(prevID, true);
        }, 500);
    }
});

window.addEventListener('DOMContentLoaded', () => {
    initChatView();
});
