const nome = 'Rebeca'
const concatenação = 'Olá ' + nome + '!' // já tinha feito no arquivo passado sem ele pedir
const template = `
    Olá 
    ${nome}!`

console.log(concatenação, template)

// expressões
console.log(`1 + 1 = ${1 + 1}`)

const up = s => s.toUpperCase()
console.log(`Ei... ${up('cuidado')}!`)