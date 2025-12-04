// 4. SyntaxError con JSON.parse
function ejercicio4() {
    console.log("\n--- Ejercicio 4: JSON SyntaxError ---");
    try {
        JSON.parse("Esto no es un JSON válido");
    } catch (e) {
        console.log(`Nombre: ${e.name}`);
        console.log(`Mensaje: ${e.message}`);
    }
}

// 5. Error en console.log y finally
function ejercicio5() {
    console.log("\n--- Ejercicio 5: Error forzado y finally ---");
    const logOriginal = console.log;//Guardamos consola origtinal
    try {
        console.log = function() { throw new Error("Error simulado en consola"); };
        console.log("Esto va a fallar");
    } catch (e) {
        logOriginal("Falló (capturado en catch)");
    } finally {
        console.log = logOriginal;
        console.log("Siempre se ejecuta (finally)");
    }
}

// 6. Validación personalizada
function validarEdad(edad) {
    if (typeof edad !== 'number' || edad < 0) {
        throw new Error("Edad inválida");
    }
    return "Edad correcta";
}
function ejercicio6() {
    console.log("\n--- Ejercicio 6: Validar Edad ---");
    try {
        validarEdad(-10);
    } catch (e) {
        console.log(`Error capturado: ${e.message}`);
    }
}

// 7. TypeError e instanceof
function ejercicio7() {
    console.log("\n--- Ejercicio 7: TypeError e Instanceof ---");
    try {
        let x = null;
        let y = x.nombre; // Provoca TypeError
    } catch (e) {
        if (e instanceof TypeError) {
            console.log("Mensaje: Se ha detectado un TypeError.");
        } else {
            console.log("Es otro error.");
        }
    }
}

// 8. Propagación de errores (Rethrow)
function nivel2() {
    try {
        console.log(variableqnoexistente);
    } catch (e) {
        console.log(`Nivel 2 atrapó el error: ${e.message}`);
        throw e; // Relanzar
    }
}
function nivel1() {
    try {
        nivel2();
    } catch (e) {
        console.log(`Nivel 1 recibió el error: ${e.message}`);
        throw e; // Relanzar
    }
}
function ejercicio8() {
    console.log("\n--- Ejercicio 8: Propagación de errores ---");
    try {
        nivel1();
    } catch (e) {
        console.log(`ERROR FINAL capturado en el nivel superior: ${e.message}`);
    }
}

// 9. Callback simple
function cargarMensaje(callback) {
    setTimeout(() => {
        callback("Mensaje cargado");
    }, 1000);
}

// 10. Callback con tiempo aleatorio
function cargarUsuario(callback) {
    const tiempo = Math.floor(Math.random() * (1500 - 800 + 1)) + 800;
    setTimeout(() => {
        callback({ id: 1, nombre: "Juancito" });
    }, tiempo);
}

// 11. Error-first Callback
function dividirAsync(a, b, callback) {
    setTimeout(() => {
        if (b === 0) {
            callback(new Error("No se puede dividir entre cero"), null);
        } else {
            callback(null, a / b);
        }
    }, 1500);
}

// 12. Procesar lista en paralelo
function procesarLista(numeros, callback) {
    let procesados = 0;
    if (numeros.length === 0) return callback("Proceso completado");

    numeros.forEach(num => {
        const tiempo = Math.floor(Math.random() * (1500 - 500 + 1)) + 500;
        setTimeout(() => {
            console.log(`Procesando número ${num}...`);
            procesados++;
            if (procesados === numeros.length) {
                callback("Proceso completado");
            }
        }, tiempo);
    });
}

// 13. Promesa simple
function cargarMensajePromesa() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Mensaje cargado (Promesa)"), 1000);
    });
}

// 14. Promesa usuario
function cargarUsuarioPromesa() {
    return new Promise(resolve => {
        const tiempo = Math.floor(Math.random() * (1500 - 800 + 1)) + 800;
        setTimeout(() => resolve({ id: 2, nombre: "Pedrito" }), tiempo);
    });
}

// 15. Promesa dividir
function dividirPromesa(a, b) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (b === 0) reject(new Error("No se puede dividir entre cero (Promesa)"));
            else resolve(a / b);
        }, 1500);
    });
}

// 16. Promesa lista (Promise.all)
function procesarUnNumeroPromesa(num) {
    return new Promise(resolve => {
        const tiempo = Math.floor(Math.random() * (1500 - 500 + 1)) + 500;
        setTimeout(() => {
            console.log(`Procesando ${num} (Promesa)...`);
            resolve();
        }, tiempo);
    });
}
function procesarListaPromesa(numeros) {
    const promesas = numeros.map(n => procesarUnNumeroPromesa(n));
    return Promise.all(promesas).then(() => "Proceso completado (Promesas)");
}


/* ==========================================
   BLOQUE 4: EJECUCIÓN ORDENADA (MAIN)
   ========================================== */

// Función auxiliar para "promisificar" los callbacks antiguos 
// y poder ejecutarlos en orden dentro del main (solo para demostración).
const runCallbackExercise = (fn, ...args) => new Promise(resolve => {
    // Si el ejercicio espera args y callback al final
    fn(...args, (res1, res2) => {
        // Lógica para detectar si es error-first o resultado directo para imprimir bonito
        if (res1 instanceof Error) console.error("Error Callback:", res1.message);
        else if (res2) console.log("Resultado Callback:", res2); // caso dividir
        else if (typeof res1 === 'object') console.log(`Usuario cargado: ${res1.nombre} (ID: ${res1.id})`);
        else console.log(res1);
        resolve();
    });
});

async function main() {
    // Ejercicio 9 (Callback)
    console.log("\n--- Ejercicio 9 (Callback) ---");
    await runCallbackExercise(cargarMensaje);

    // Ejercicio 10 (Callback)
    console.log("\n--- Ejercicio 10 (Callback) ---");
    await runCallbackExercise(cargarUsuario);

    // Ejercicio 11 (Callback)
    console.log("\n--- Ejercicio 11 (Callback) ---");
    await runCallbackExercise(dividirAsync, 10, 2);
    await runCallbackExercise(dividirAsync, 10, 0);

    // Ejercicio 12 (Callback)
    console.log("\n--- Ejercicio 12 (Callback) ---");
    await runCallbackExercise(procesarLista, [1, 2, 3]);
    
    // 13
    const msg = await cargarMensajePromesa();
    console.log("Ej 13:", msg);

    // 14
    const usu = await cargarUsuarioPromesa();
    console.log(`Ej 14: Usuario cargado: ${usu.nombre} (ID: ${usu.id})`);

    // 15
    try {
        const resDiv = await dividirPromesa(20, 4);
        console.log("Ej 15:", resDiv);
    } catch (e) { console.log(e.message); }

    // 16
    const resLista = await procesarListaPromesa([4, 5, 6]);
    console.log("Ej 16:", resLista);

    // Ejercicios 17, 18, 19, 20 (Async/Await explícito)
    console.log("\n--- Ejercicios 17-20 (Async/Await) ---");
    
    // 17
    const msgAwait = await cargarMensajePromesa();
    console.log("Ej 17:", msgAwait);

    // 18
    const usuAwait = await cargarUsuarioPromesa();
    console.log(`Ej 18: Usuario cargado: ${usuAwait.nombre} (ID: ${usuAwait.id})`);

    // 19
    try {
        const divAwait = await dividirPromesa(100, 10);
        console.log("Ej 19:", divAwait);
        await dividirPromesa(10, 0); // Forzando error
    } catch (e) {
        console.log("Ej 19 Error:", e.message);
    }

    // 20
    console.log("Ej 20: Iniciando...");
    // Reutilizamos la lógica de promesa pero invocada con await
    const listaAwait = await procesarListaPromesa([7, 8, 9]);
    console.log("Ej 20:", listaAwait);

    console.log("\n=== FIN DE LA EJECUCIÓN ===");
}

main();