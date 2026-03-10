iniciarSistema();

function iniciarSistema() {

    let opcion = "";

    while (opcion !== "3") {

        opcion = prompt(
            "CAJERO MI PLATA\n" +
            "1. Ingresar\n" +
            "2. Crear Cuenta\n" +
            "3. Salir"
        );

        switch (opcion) {

            case "1":
                loginUsuario();
                break;

            case "2":
                crearCuenta();
                break;

            case "3":
                alert("Gracias por usar el sistema");
                break;

            default:
                alert("Opción no válida");
        }
    }
}

function cargarClientes() {

    let datos = localStorage.getItem("clientes_banco");

    if (datos) {
        return JSON.parse(datos);
    } else {
        return [];
    }

}

function guardarClientes(lista) {

    localStorage.setItem("clientes_banco", JSON.stringify(lista));

}

function crearCuenta() {

    let clientes = cargarClientes();

    let documento = prompt("Ingrese documento:");
    let usuario = prompt("Ingrese nombre de usuario:");


    for (let i = 0; i < clientes.length; i++) {

        if (clientes[i].usuario === usuario) {

            alert("Ese nombre de usuario ya está registrado.");
            return;

        }
    }


    let correo = prompt("Ingrese su correo:");


    
    for (let i = 0; i < clientes.length; i++) {

        if (clientes[i].correo === correo) {

            alert("Ese correo ya está registrado.");
            return;

        }
    }


    let dinero = parseFloat(prompt("Ingrese saldo inicial:"));
    let clave = prompt("Cree una contraseña:");
    let confirmar = prompt("Confirme la contraseña:");

    if (clave !== confirmar) {

        alert("Las contraseñas no coinciden");
        return;

    }

    if (isNaN(dinero) || dinero < 0) {

        alert("Saldo inválido");
        return;

    }


    let nuevoCliente = {

        documento: documento,
        usuario: usuario,
        correo: correo,
        password: clave,
        saldo: dinero,
        intentos: 0,
        bloqueado: false,
        movimientos: []

    };


    clientes.push(nuevoCliente);

    guardarClientes(clientes);

    alert("Cuenta creada correctamente");

}


function loginUsuario() {

    let clientes = cargarClientes();

    let usuarioIngresado = prompt("Ingrese su usuario:");

    let cliente = null;


    for (let i = 0; i < clientes.length; i++) {

        if (clientes[i].usuario === usuarioIngresado) {

            cliente = clientes[i];
            break;

        }

    }


    if (cliente === null) {

        alert("Usuario no encontrado");
        return;

    }


    if (cliente.bloqueado === true) {

        alert("Cuenta bloqueada por demasiados intentos");
        return;

    }


    while (cliente.intentos < 3) {

        let claveIngresada = prompt(
            "Ingrese su clave (Intento " + (cliente.intentos + 1) + " de 3)"
        );


        if (claveIngresada === cliente.contraseña) {

            cliente.intentos = 0;

            guardarClientes(clientes);

            menuCuenta(cliente, clientes);

            return;

        } else {

            cliente.intentos++;

            guardarClientes(clientes);

            alert("Clave incorrecta");

        }

    }


    cliente.bloqueado = true;

    guardarClientes(clientes);

    alert("Cuenta bloqueada por demasiados intentos");

}



// --- 6. MENÚ DE OPERACIONES ---

function menuCuenta(cliente, listaClientes) {

    let opcion = "";

    while (opcion !== "5") {

        opcion = prompt(
            "CAJERO MI PLATA\n" +
            "Bienvenido " + cliente.usuario + "\n\n" +
            "1. Retirar dinero\n" +
            "2. Consultar saldo\n" +
            "3. Depositar dinero\n" +
            "4. Ver movimientos\n" +
            "5. Salir"
        );


        switch (opcion) {



            case "1":

                let retiro = parseFloat(prompt("¿Cuánto desea retirar?"));

                if (isNaN(retiro) || retiro <= 0) {

                    alert("Monto inválido");
                    break;

                }

                if (retiro > cliente.saldo) {

                    alert("Saldo insuficiente");
                    break;

                }

                cliente.saldo -= retiro;

                agregarMovimiento(cliente, "Retiro", retiro);

                alert("Retiro realizado. Nuevo saldo: $" + cliente.saldo);

                break;



            case "2":

                alert("Su saldo actual es: $" + cliente.saldo);

                break;



            case "3":

                let deposito = parseFloat(prompt("¿Cuánto desea depositar?"));

                if (isNaN(deposito) || deposito <= 0) {

                    alert("Monto inválido");
                    break;

                }

                cliente.saldo += deposito;

                agregarMovimiento(cliente, "Depósito", deposito);

                alert("Depósito realizado. Nuevo saldo: $" + cliente.saldo);

                break;



            case "4":

                if (cliente.movimientos.length === 0) {

                    alert("No hay movimientos registrados");
                    break;

                }

                let texto = "FECHA | TIPO | VALOR | SALDO\n\n";

                for (let i = 0; i < cliente.movimientos.length; i++) {

                    let mov = cliente.movimientos[i];

                    texto +=
                        mov.fecha + " | " +
                        mov.tipo + " | $" +
                        mov.valor + " | $" +
                        mov.saldo + "\n";

                }

                alert(texto);

                break;



            case "5":

                alert("Sesión finalizada");

                break;



            default:

                alert("Opción incorrecta");

        }

        guardarClientes(listaClientes);
    }

}


function agregarMovimiento(cliente, tipo, valor) {

    let movimiento = {

        fecha: new Date().toLocaleString(),
        tipo: tipo,
        valor: valor,
        saldo: cliente.saldo

    };

    cliente.movimientos.push(movimiento);

}