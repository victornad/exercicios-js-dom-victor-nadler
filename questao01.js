// 1. Crie uma função chamada inserirTitulo()
function inserirTitulo() {
    
    // 2. Capturar o valor digitado no campo de entrada
    const inputTitulo = document.getElementById('txt-titulo');
    const valorDigitado = inputTitulo.value;

    // 3. Inserir o valor capturado como innerText do <h1>
    const titulo = document.getElementById('titulo');
    titulo.innerText = valorDigitado;

    // 4. Alterar a cor do texto do <h1> para 'blue'
    titulo.style.color = 'blue';
}