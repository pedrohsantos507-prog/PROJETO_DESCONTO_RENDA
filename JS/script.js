import {calculoDesconto} from "./script_calculos.js"

//CRIAR UMA ARRAY DE OBJETOS PESSOAIS
const pessoas = []

//PEGANDO ELEMENTOS DO DOM 
const formPessoa = document.querySelector('#form-pessoa')
const divPessoa = document.querySelector('#div-lista-pessoas')
const btnLimpar = document.querySelector('#btn-limpar')

//EVENTO DO BOTÃO LIMPAR
 btnLimpar.addEventListener("click", () => {
    formPessoa.reset()
    pessoas.length = 0
    divPessoa.innerHTML = ""
})


//CAPTURANDO O EVENTO DO SUBMIT DO FORMULARIO
formPessoa.addEventListener('submit' , (evt)=>{
    evt.preventDefault()
    //CRIANDO O OBJETO DATA FORM
    const dadosForm = new FormData(formPessoa)
    //CRIANDO A FUNÇÃO  addPessoa E PASSANDO O OBJETO LITERAL
    const pessoa = {
        nome: dadosForm.get('nome'),
        idade: dadosForm.get('idade'),
        renda: dadosForm.get('renda')
    }

    addPessoa(pessoa)

    //LIMPANDO O FORMULARIO 
    formPessoa.reset()

})

//FUNÇÕES PARA CRUD
//FUNÇÃO PARA ADICIONAR PESSOA
const addPessoa = (objPessoa) => { 
    //ADICIONANDO O OBJETO NO ARRAY pessoas, VINDO DO PARÂMETRO DA FUNÇÃO
    pessoas.push(objPessoa)

    listPessoa()

}

//FUNÇÃO LISTAR PESSOAS
const listPessoa = () => {
    //PERCORRENDO O ARRAY COM A ESTRUTURA DE REPETIÇÃO foreach

    divPessoa.innerHTML = ""

    pessoas.forEach((elem, i)=>{
        divPessoa.innerHTML += `<div class='item-pessoa'> ${i + 1} - ${elem.nome} ${elem.idade} R$ ${parseFloat(elem.renda).toFixed(2).replace('.',',')}  ${calculoDesconto(elem)} </div>`
    }) 
}