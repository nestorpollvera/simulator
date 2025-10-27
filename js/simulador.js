// Variables y arrays globales
let tareas = [];
let tareaIdCounter = 1;

// Función para obtener elementos DOM de forma segura
function obtenerElemento(id) {
    return document.getElementById(id);
}

// Función para mostrar mensajes en la consola simulada
function mostrarEnConsola(mensaje) {
    const consoleOutput = obtenerElemento('consoleOutput');
    if (consoleOutput) {
        // Crear un nuevo párrafo para cada mensaje
        const nuevoMensaje = document.createElement('p');
        nuevoMensaje.textContent = mensaje;
        consoleOutput.appendChild(nuevoMensaje);
        
        // Hacer scroll hacia abajo automáticamente
        consoleOutput.scrollTop = consoleOutput.scrollHeight;
    }
    // También mostrar en consola real para debugging
    console.log(mensaje);
}

// Función para actualizar la lista visual de tareas
function actualizarListaVisual() {
    const taskList = obtenerElemento('taskList');
    if (!taskList) return;
    
    taskList.innerHTML = '';
    
    if (tareas.length === 0) {
        taskList.innerHTML = '<p>No hay tareas pendientes</p>';
        return;
    }
    
    tareas.forEach(tarea => {
        const taskElement = document.createElement('div');
        taskElement.className = `task ${tarea.completada ? 'completed' : ''}`;
        taskElement.innerHTML = `
            <span>${tarea.id}. ${tarea.descripcion} (${tarea.completada ? 'Completada' : 'Pendiente'})</span>
            <div class="task-actions">
                <button class="complete-btn" onclick="marcarTareaCompletada(${tarea.id})">Completar</button>
                <button class="delete-btn" onclick="eliminarTareaPorId(${tarea.id})">Eliminar</button>
            </div>
        `;
        taskList.appendChild(taskElement);
    });
}

// Función principal que inicia el simulador
function iniciarSimulador() {
    mostrarEnConsola("=== SIMULADOR DE GESTIÓN DE TAREAS ===");
    mostrarEnConsola("Bienvenido al simulador de gestión de tareas.");
    mostrarEnConsola("Usa los botones para gestionar tus tareas.");
    mostrarEnConsola("=======================================");
    
    // Limpiar tareas existentes y empezar con ejemplos
    tareas = [];
    tareaIdCounter = 1;
    
    // Ejemplo de tareas iniciales
    const tareasIniciales = [
        { id: tareaIdCounter++, descripcion: "Estudiar JavaScript", completada: false },
        { id: tareaIdCounter++, descripcion: "Hacer ejercicio", completada: true },
        { id: tareaIdCounter++, descripcion: "Leer un libro", completada: false }
    ];
    
    tareasIniciales.forEach(tarea => tareas.push(tarea));
    
    actualizarListaVisual();
    mostrarEnConsola("Simulador iniciado con tareas de ejemplo.");
}

// Función para agregar una nueva tarea
function agregarTarea() {
    const descripcion = prompt("Ingresa la descripción de la nueva tarea:");
    
    if (descripcion && descripcion.trim() !== "") {
        const nuevaTarea = {
            id: tareaIdCounter++,
            descripcion: descripcion.trim(),
            completada: false
        };
        
        tareas.push(nuevaTarea);
        mostrarEnConsola(`✅ Tarea agregada: "${nuevaTarea.descripcion}" (ID: ${nuevaTarea.id})`);
        actualizarListaVisual();
    } else {
        mostrarEnConsola("❌ No se agregó ninguna tarea. La descripción no puede estar vacía.");
    }
}

// Función para listar todas las tareas
function listarTareas() {
    if (tareas.length === 0) {
        mostrarEnConsola("No hay tareas en la lista.");
        return;
    }
    
    mostrarEnConsola("=== LISTA DE TAREAS ===");
    
    // Usando ciclo for para iterar sobre las tareas
    for (let i = 0; i < tareas.length; i++) {
        const tarea = tareas[i];
        const estado = tarea.completada ? "✅ COMPLETADA" : "⏳ PENDIENTE";
        mostrarEnConsola(`${tarea.id}. ${tarea.descripcion} - ${estado}`);
    }
    
    mostrarEnConsola(`Total: ${tareas.length} tareas`);
    mostrarEnConsola("========================");
}

// Función para completar una tarea
function completarTarea() {
    if (tareas.length === 0) {
        mostrarEnConsola("No hay tareas para completar.");
        return;
    }
    
    listarTareas();
    const idTarea = parseInt(prompt("Ingresa el ID de la tarea que deseas marcar como completada:"));
    
    if (isNaN(idTarea)) {
        mostrarEnConsola("❌ ID inválido. Debe ser un número.");
        return;
    }
    
    // Usando ciclo for para buscar la tarea
    let tareaEncontrada = false;
    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i].id === idTarea) {
            tareas[i].completada = true;
            mostrarEnConsola(`🎉 Tarea "${tareas[i].descripcion}" marcada como completada.`);
            tareaEncontrada = true;
            break; // Salir del ciclo una vez encontrada la tarea
        }
    }
    
    if (!tareaEncontrada) {
        mostrarEnConsola(`❌ No se encontró ninguna tarea con ID: ${idTarea}`);
    }
    
    actualizarListaVisual();
}

// Función para eliminar una tarea
function eliminarTarea() {
    if (tareas.length === 0) {
        mostrarEnConsola("No hay tareas para eliminar.");
        return;
    }
    
    listarTareas();
    const idTarea = parseInt(prompt("Ingresa el ID de la tarea que deseas eliminar:"));
    
    if (isNaN(idTarea)) {
        mostrarEnConsola("❌ ID inválido. Debe ser un número.");
        return;
    }
    
    // Usando ciclo for para buscar la tarea
    let tareaEncontrada = false;
    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i].id === idTarea) {
            const descripcion = tareas[i].descripcion;
            tareas.splice(i, 1);
            mostrarEnConsola(`🗑️ Tarea "${descripcion}" eliminada correctamente.`);
            tareaEncontrada = true;
            break; // Salir del ciclo una vez eliminada la tarea
        }
    }
    
    if (!tareaEncontrada) {
        mostrarEnConsola(`❌ No se encontró ninguna tarea con ID: ${idTarea}`);
    }
    
    actualizarListaVisual();
}

// Función para mostrar estadísticas
function mostrarEstadisticas() {
    if (tareas.length === 0) {
        mostrarEnConsola("No hay tareas para mostrar estadísticas.");
        return;
    }
    
    let tareasCompletadas = 0;
    let tareasPendientes = 0;
    
    // Usando ciclo for para contar tareas completadas y pendientes
    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i].completada) {
            tareasCompletadas++;
        } else {
            tareasPendientes++;
        }
    }
    
    const porcentajeCompletadas = (tareasCompletadas / tareas.length * 100).toFixed(2);
    
    mostrarEnConsola("=== ESTADÍSTICAS ===");
    mostrarEnConsola(`Total de tareas: ${tareas.length}`);
    mostrarEnConsola(`Tareas completadas: ${tareasCompletadas}`);
    mostrarEnConsola(`Tareas pendientes: ${tareasPendientes}`);
    mostrarEnConsola(`Porcentaje completado: ${porcentajeCompletadas}%`);
    
    // Usando condicional para mostrar mensaje motivacional
    if (porcentajeCompletadas === 100) {
        mostrarEnConsola("🎊 ¡Felicidades! Has completado todas tus tareas.");
    } else if (porcentajeCompletadas >= 50) {
        mostrarEnConsola("👍 ¡Vas por buen camino! Sigue así.");
    } else {
        mostrarEnConsola("💪 Aún tienes trabajo por hacer. ¡Tú puedes!");
    }
    
    mostrarEnConsola("====================");
}

// Funciones auxiliares para la interfaz visual
function marcarTareaCompletada(id) {
    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i].id === id) {
            tareas[i].completada = true;
            mostrarEnConsola(`🎉 Tarea "${tareas[i].descripcion}" marcada como completada.`);
            actualizarListaVisual();
            break;
        }
    }
}

function eliminarTareaPorId(id) {
    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i].id === id) {
            const descripcion = tareas[i].descripcion;
            tareas.splice(i, 1);
            mostrarEnConsola(`🗑️ Tarea "${descripcion}" eliminada correctamente.`);
            actualizarListaVisual();
            break;
        }
    }
}

// Iniciar el simulador automáticamente al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    mostrarEnConsola("Página cargada. Haz clic en 'Iniciar Simulador' para comenzar.");
});