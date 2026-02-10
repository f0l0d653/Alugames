let jogosAlugados = 0;

function exibirQuantidade () {
    let resultado = 0;
    resultado = resultado + jogosAlugados;

    console.log(`Quantidade de jogos alugados: ${resultado}`);

}

function alterarStatus(id) {
    let gameClicado = document.getElementById(`game-${id}`); 
    let imagem = gameClicado.querySelector('.dashboard__item__img');
    let botao = gameClicado.querySelector('.dashboard__item__button');

    let certeza;

    if (botao.classList.contains('dashboard__item__button--return')) {

        certeza = confirm("Tem certeza de que quer devolver este jogo?");
    
        if (certeza === true) {

        botao.classList.remove('dashboard__item__button--return');
        imagem.classList.remove('dashboard__item__img--rented');
        botao.textContent = 'Alugar';
        jogosAlugados--;

        } else {

            alert("Certo!");
        }        

    } else {
        botao.classList.add('dashboard__item__button--return');
        imagem.classList.add('dashboard__item__img--rented');
        botao.textContent = 'Devolver';  
        jogosAlugados++;               
        
    } 

    exibirQuantidade ();
}



