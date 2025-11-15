//al hacer clic rn Calcular total, debe leer el nombre del cliente, el precio unitario y la cantidad, debe calcular el total, debe mostrar en pantalla un mensaje: Mengano - Total a pagar: Q150.00, si el usuario no ingresa la cantidad o el precio, debe mostrar un mensaje de error que diga "Por favor ingresa el precio y cantidad validos"
// ...existing code...
// Al hacer clic en "Calcular total" lee los campos, valida y muestra el resultado en #resultado
document.addEventListener('DOMContentLoaded', () => {
    const cliente = document.getElementById('cliente');
    const precio = document.getElementById('precio');
    const cantidad = document.getElementById('cantidad');
    const btn = document.getElementById('calcular');
    const resultado = document.getElementById('resultado');

    btn.addEventListener('click', () => {
        const nombre = (cliente.value.trim()) || 'Cliente';
        const p = parseFloat(precio.value);
        const q = parseFloat(cantidad.value);

        if (isNaN(p) || isNaN(q) || p <= 0 || q <= 0) {
            resultado.textContent = 'Por favor ingresa el precio y cantidad validos';
            return;
        }

        const total = p * q;
        resultado.textContent = `${nombre} - Total a pagar: Q${total.toFixed(2)}`;
    });
});
// ...existing code...