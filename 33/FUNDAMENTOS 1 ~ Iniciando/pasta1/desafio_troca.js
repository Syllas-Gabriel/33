/*
let a = 7;
let b = 94;
console.log("==================Valores-Normais===================")
console.log("A: " + a);
console.log("B: " + b);

a = 94;
b = 7;
console.log("==================Valores-Trocados===================")
console.log("A: " + a);
console.log("B: " + b);
console.log(" ") // Espaço
console.log("=================Fim================") */
//desafio concluido: Podemos dizer que sim e não pois o solicitado de mudar os valores funcionu mais a forma correta está logo abaixo
//terminei antes dele esplica, esse foi facil
// FORMA CORRETA:

console.log(" ")
let a = 7;
let b = 94;

console.log("=========Antes=========")
console.log("Valor A antes da troca: " + a);
console.log("Valor B antes da troca: " + b);
console.log(" ")

let temp = a;
a = b;
b = temp;

// depois da troca... a = 94 e b = 7

console.log("=========Depois=========")
console.log("Valor A depois da troca: " + a);
console.log("Valor B depois da troca: " + b);
console.log(" ")

// outra forma:

// [a, b] = [b, a]
