const escola = "Cod3r" 

console.log(escola.charAt(4)) // só executa o R
console.log(escola.charAt(5)) // nao da erro mais desce uma linha como se fosse q ele não achou
console.log(escola.charCodeAt(3)) // valor html codigo relacionado a tabela unicode indice 3 valor asociado a ele
console.log(escola.indexOf('3')) // pega o numero 3 pois é o digito 3

console.log(escola.substring(2)) // começa a partir do numero 2 ai fica d3r se for do 1 ai od3r
console.log(escola.substring(0,3)) //inicia no C e termina do D pois é omnde começa e onde termina
// tbm dizendo do indice 0 ate o indice 3 sem incluir o indice 3


console.log('Escola '.concat(escola).concat("!")) // jeito do professor
console.log('Escola ' + escola + '!') // meu jeito [PERGUNTA IA; qual a diferença? ele usou um concat nada aver]
//.concat une as coisas igual o '+'

/* Pedir pro meu assistente virtual depois pra me explicar resumidamente o que é cada um desses e suas funções resumidamentes
por exemplo o ubstring */

console.log(escola.replace(/\d/g, 'e')) // substitui todos os digitos dentro do texto pela letra "E"
console.log(escola.replace(/\w/g, 'e')) // substitui todos as letras e digitos dentro do texto pela letra "E"
console.log('Ana,Maria,Pedro'.split(',')) // ARREI
const arreiTest = ('(Ana,Maria,Pedro'.split(','))

console.log(arreiTest)
console.log(typeof arreiTest)

console.log('3' + 2)