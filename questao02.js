// 1. Crie uma função chamada mudarForma()
function mudarForma() {
    
    // 2. Capturar os elementos
    const forma = document.getElementById('forma');
    const botao = document.getElementById('btn-forma');

    // 3. Utilize condicionais (if/else) para alternar
    
    // Verifica se o border-radius atual é 0% (quadrado)
    if (forma.style.borderRadius === '0%') {
        // Se for quadrado, transforma em círculo
        forma.style.borderRadius = '50%';
        botao.innerText = 'Mudar forma';
    } else {
        // Se for círculo (ou estado inicial), transforma em quadrado
        forma.style.borderRadius = '0%';
        botao.innerText = 'Retornar forma original';
    }
}