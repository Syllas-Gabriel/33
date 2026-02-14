const peso1 = 1.0
const peso2 = Number('2.0') // se fosse 2.1 o resultado ia ser false

console.log(peso1, peso2)
console.log(Number.isInteger(peso1))
console.log(Number.isInteger(peso2))

const avaliacao1 = 9.871
const avaliacao2 = 6.871

// muito bom e legal o que foi feito abaixo, me fez entender a logica de vareaveis
const total = avaliacao1 * peso1 + avaliacao2 * peso2 // operação aritimetia
const media = total / (peso1 + peso2)

console.log(media.toFixed(2)) //de 7.9719999999996 fica so 7.87
console.log(media.toString()) // se eu colocar algum numero vira valor binario
console.log(typeof media) //number
console.log(typeof Number) //function
// number com "n" minusculo é o tipo do dado, e o Number com "N" maiusculo o tipo dele é function