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

    avancar.style.display = indice === slides.length -1 ? 'none' : 'block'
}

function atualizarCarrossel(){
    personalidades.style.transform = `translateX(-${indice * 100}%)`

    atualizarBotoes()
}

avancar.addEventListener('click', function(){
    if (iindice < slides.length - 1) {
        indice++
        atualizarCarrossel()
    }
})

voltar.addEventListener('click', function(){
    if (indice > 0) {
        indice--
        atualizarCarrossel()
    }
})

descobrir.addEventListener('click', function(){
    indice = 1
    atualizarCarrossel()
})

atualizarBotoes()