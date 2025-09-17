// Funçoes

function saudacao(){
    console.log("ola")
}
saudacao()

function dobrar(numero){
    return numero * 2
}
let resultado = dobrar(5)
console.log(resultado)

let mostrarMensagem = function() {
    console.log("Funcao anonima")
}
mostrarMensagem()

const somar = (a,b) => {
    return a + b 
}
console.log(somar(3,7))

let paragrafo = document.getElementById("mensagem")
paragrafo.innerText = "Texto Alterado"

let titulo = document.getElementById("Titulo")
titulo.style.color = "blue"
titulo.style.fontSize = "30px"

let novoItem = document.createElement("li")
novoItem.innerText = "Novo item"
document.body.appendChild(novoItem)

let apagar = document.getElementById("apagar")
apagar.remove()

let botao = document.getElementById("botao")

botao.addEventListener("click", function() {
    alert ("voce clicou no botao")
})

function mostrarNome() {
    let nome = document.getElementById("nome").value
    document.getElementById("resposta").innerText = "voce digitou:" = nome
}

function mudaCor() {
    document.getElementById("")
}