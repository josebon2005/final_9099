//al hacer clic rn Calcular total, debe leer el nombre del cliente, el precio unitario y la cantidad, debe calcular el total, debe mostrar en pantalla un mensaje: Mengano - Total a pagar: Q150.00, si el usuario no ingresa la cantidad o el precio, debe mostrar un mensaje de error que diga "Por favor ingresa el precio y cantidad validos"
document.getElementById('calcularBtn').addEventListener('click', function() {
    // Obtener los valores de los campos de entrada
    const nombreCliente = document.getElementById('nombreCliente').value;
    const precioUnitario = parseFloat(document.getElementById('precioUnitario').value);
    const cantidad = parseInt(document.getElementById('cantidad').value);   
    });

    // Validar que el precio y la cantidad sean números válidos
    if (isNaN(precioUnitario) || isNaN(cantidad) || precioUnitario <= 0 || cantidad <= 0) {
        alert("Por favor ingresa el precio y cantidad validos");
        return;
    }
    // Calcular el total a pagar
    const totalPagar = precioUnitario * cantidad;
    // Mostrar el mensaje con el total a pagar
    alert(`${nombreCliente} - Total a pagar: Q${totalPagar.toFixed(2)}`);
;
