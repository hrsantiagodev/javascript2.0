let nome = prompt("Qual seu nome?")
console.log("Meu nome é" , nome)

const input = document.getElementById("input")
const botao = document.getElementById("botao")
const mensagem = document.getElementById("mensagem")

botao.addEventListener("click", () => {
    mensagem.innerText = "ola" + input.value
})

const valor = document.getElementById("valor")
const converter = document.getElementById("converter")
const resultado = document.getElementById("resultado")

converter.addEventListener("click", () =>{
    let texto = valor.value
    let numero = Number(texto)
    let dobro = numero * 2

    resultado.innerText = "O dobro é " + dobro
})

let frase = "Eu gosto de a metamorfose"
console.log(frase)
console.log(frase.length)
console.log(frase.toUpperCase())
console.log(frase.toLowerCase())
console.log(frase.includes("gsoto"))
console.log(frase.charAt(5))
console.log(frase.replace("gosto de","amo"))

let arredondado1 = Math.floor(4.6)
let arredondado2 = Math.floor(4.2)
let arredondado3 = Math.floor(5.8)
let arredondado4 = Math.floor(5.2)

console.log("round 4.6", arredondado1)
console.log("round 4.6", arredondado2)
console.log("round 4.6", arredondado3)
console.log("ceil 5.2", arredondado4)

let maior = Math.max(5, 10, 8, 6, 2, 30)
let menor = Math.min(5, 10, 8, 6, 2, 30)

console.log("maior valor:" , maior)
console.log("menor valor:" , menor)

let raiz = Math.sqrt(25)

const data = document.getElementById("data")
const dataFormatada = agora.getDate() + "/" + (agora.getMonth() +1) + "/" + agora.getFullYear() dataAtual.innerText =