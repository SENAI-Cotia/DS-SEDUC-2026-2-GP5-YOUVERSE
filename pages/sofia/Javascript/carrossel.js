// páginas carrossel
const personalidades = document.querySelector('.personalidades') //document.querySelector() seleciona algum elemento do documento com aquele nome
const slides = document.querySelectorAll('.slide') //document.querySelector() seleciona todos os elementos do documento com aquele nome

// botões html
const avancar = document.querySelector('#avancar')
const voltar = document.querySelector('#voltar')
const descobrir = document.querySelector('#descobrir')

let indice = 0

function atualizarBotoes() {
    voltar.style.display = indice === 0 ? 'none' : 'block' 
    // 'style' permite modificar propriedades css diretamente pelo js
    //'display' é a propriedade que estamos modificando, controla como o elemento será exibido
    // 'none' esconde o elemento
    // 'block' faz aparecer como bloco

    //condicao ? resultado_se_verdadeiro : resultado_se_falso;
    //indice === 0 ? 'none' : 'block';
    //se o indice for 0, retorna 'none' caso contrário retorna 'block'

    avancar.style.display = indice === 0 || indice === slides.length -1 ? 'none' : 'block'
    //slides.length - 1
    //subtraimos 1 para que retorne 4, já que são 5 slides e começa no 0
    //assim, quando che
}

function atualizarCarrossel(){
    personalidades.style.transform = `translateX(-${indice * 100}%)`
    // transform é uma propriedade css que permite aplicar transformações em elementos, como rotação, escala e translação
    // translateX() é uma função que move o elemento ao longo do eixo X (horizontal)
    // -${indice * 100}% significa que o elemento será movido para a esquerda em 100% da largura do elemento para cada incremento de indice
    // assim, quando indice for 1, o elemento será movido para a esquerda em 100%, mostrando o segundo slide, e assim por diante

    atualizarBotoes()
}

avancar.addEventListener('click', function(){
    // é um método que permite detectar quando determinado evento acontece com um elemento
    // elemento.addEventListener('evento', função)
    // 'quando acontecer um clique no botão avançar, execute essa função'

    if (indice < slides.length - 1) {
        indice++
        atualizarCarrossel()
    }
})

voltar.addEventListener('click', function(){
    // mesma lógica que o de avançar
    if (indice > 0) {
        indice--
        atualizarCarrossel()
    }
})

descobrir.addEventListener('click', function(){
    // mesma lógica que o de avançar
    indice = 1
    atualizarCarrossel()
})

atualizarBotoes()