// Exemplo do conector NOT (!)

// Este conector INVERTE o valor lógico da condição.
// Se a condição é verdadeira, o '!' a torna falsa, e vice-versa.

// Eu posso dirigir caso :
// Maior que idade
// Possuir habilitação
// ser Braseleiro
// -----------------------------------------------------//
//------------- CONTEXTO DE VALIDAÇÃO ------------------//
// -----------------------------------------------------//

let idade = 18;
let possuiCNH = true;
let nacionalidade = 'Brasileiro'

// -----------------------------------------------------//
//------------- CONTEXTO DE VALIDAÇÃO ------------------//
// -----------------------------------------------------//

if (!(idade >= 18 && possuiCNH == true && nacionalidade == 'Brasileiro')) {
    console.log("Você pode dirigir")
} else {
    console.log("Você não pode dirigir")
}