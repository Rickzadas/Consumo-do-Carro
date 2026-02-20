function calcular() {

    // pegar valores dos inputs
    let distancia = parseFloat(document.getElementById('distancia').value);
    let consumo = parseFloat(document.getElementById('consumo').value);
    let gasolina = parseFloat(document.getElementById('gasolina').value);
    let etanol = parseFloat(document.getElementById('etanol').value);
    let tanque = parseFloat(document.getElementById('tanque').value);

    // pegar elemento resultado
    let resultado = document.getElementById('resultado');

    // validação correta 
    if (isNaN(distancia) || isNaN(consumo) || isNaN(gasolina)) {
        alert("Preencha distância, consumo e gasolina.");
        return;
    }

    // cálculos
    let litros = distancia / consumo;
    let custoGasolina = litros * gasolina;
    let custoKm = custoGasolina / distancia;
    let autonomia = !isNaN(tanque) ? tanque * consumo : 0;

    // calcular melhor combustivel
    let melhorCombustivel = "";
    if (!isNaN(etanol)) {
        melhorCombustivel = (etanol / gasolina <= 0.7)
            ? "Etanol compensa mais"
            : "Gasolina compensa mais";
    }

    // mostrar resultado
    resultado.style.display = 'block';

    resultado.innerHTML = `
        <h3>Resultado</h3>
        <p>⛽ Litros necessários: <b>${litros.toFixed(2)} L</b></p>
        <p>💰 Custo com gasolina: <b>R$ ${custoGasolina.toFixed(2)}</b></p>
        <p>📏 Custo por km: <b>R$ ${custoKm.toFixed(2)}</b></p>
        ${!isNaN(tanque) ? `<p>🚗 Autonomia do tanque: <b>${autonomia.toFixed(2)} km</b></p>` : ""}
        ${!isNaN(etanol) ? `<p>🔥 Melhor combustível: <b>${melhorCombustivel}</b></p>` : ""}
    `;
}