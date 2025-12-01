function calcularValor() {
    let valor = parseFloat(document.getElementById("valor").value).toFixed(2);

    if (valor < 1) {
        document.getElementById("resultado").textContent = "Valor insuficiente!";
    } else if (valor >= 1 && valor < 1.75) {
        document.getElementById("resultado").textContent = "Obrigado! Seu veículo pode permanecer no estacionamento por 30 minutos";
    } else if (valor >= 1.75 && valor < 3) {
        document.getElementById("resultado").textContent = "Obrigado! Seu veículo pode permanecer no estacionamento por 60 minutos";
    } else if (valor >= 3) {
        document.getElementById("resultado").textContent = "Obrigado! Seu veículo pode permanecer no estacionamento por 120 minutos";
    }

    let form = document.getElementById("form");
    
    function handleForm(event) {
        event.preventDefault();
    }

    form.addEventListener('submit', handleForm);
}