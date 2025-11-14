// 1. Crie uma função chamada validarFormulario()
function validarFormulario() {
    
    // 2. Capturar os valores e o elemento de mensagem
    const nome = document.getElementById('nome').value;
    const cpf = document.getElementById('cpf').value;
    const msg = document.getElementById('mensagem');

    // 3. Regex para validar o CPF (formato 000.000.000-00)
    // Note que usamos \d (dígito) e \. (ponto literal)
    const cpfValidoRegex = /^\d{3}\.\d{3}\.\d{3}\-\d{2}$/;

    // 4. Verificar se Nome e CPF estão preenchidos (usamos .trim() para remover espaços)
    if (nome.trim() === '' || cpf.trim() === '') {
        msg.innerText = 'Os campos Nome e CPF são obrigatórios.';
        msg.style.color = 'red';
    
    // 5. Caso preenchidos, validar o formato do CPF com regex
    } else if (cpfValidoRegex.test(cpf) === false) {
        msg.innerText = 'CPF inválido! Use o formato 000.000.000-00.';
        msg.style.color = 'red';
        
    // 6. Se tudo estiver correto (passou nas validações)
    } else {
        msg.innerText = 'Cadastro validado com sucesso!';
        msg.style.color = 'green';
    }
}