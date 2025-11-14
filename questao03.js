// 1. Crie uma função chamada cadastrarUsuario()
function cadastrarUsuario() {

    // 2. Capturar o valor de cada campo
    const nome = document.getElementById('nome').value;
    const dataNascValor = document.getElementById('dataNasc').value; // Pega 'YYYY-MM-DD'
    const rua = document.getElementById('rua').value;
    const numero = document.getElementById('numero').value;
    const cidade = document.getElementById('cidade').value;
    const estado = document.getElementById('uf').value;

    // Dica extra: Formatando a data para DD/MM/AAAA
    let dataFormatada = "data não informada";
    if (dataNascValor) {
        const [ano, mes, dia] = dataNascValor.split('-');
        dataFormatada = `${dia}/${mes}/${ano}`;
    }

    // 3. Montar a frase com template string
    const frase = `${nome} nasceu no dia ${dataFormatada} e mora na rua ${rua}, número ${numero}, na cidade ${cidade} do estado ${estado}.`;

    // 4. Exibir a frase no <p id="resultado">
    const resultado = document.getElementById('resultado');
    resultado.innerText = frase;

    // 5. Definir a cor e o tamanho da fonte
    resultado.style.color = 'green';
    resultado.style.fontSize = '24px';
}