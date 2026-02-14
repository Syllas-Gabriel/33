    let isAtivo = false
    console.log(isAtivo)

    isAtivo = true /*mudança*/
    console.log(isAtivo)

    isAtivo = 1 /*mudança*/
    console.log(!!isAtivo)
    // [!] - não - true
    // [!!] - não, não - false

    console.log(' ')
    console.log('os verdadeiros...')
    console.log(!!3)
    console.log(!!-1)
    console.log(!!' ')
    console.log(!![])
    console.log(!!{})
    console.log(!!Infinity)
    console.log(!!(isAtivo = true))

    console.log(' ')
    console.log('os falsos...')
    console.log(!!0)
    console.log(!!'')
    console.log(!!null)
    console.log(!!NaN)
    console.log(!!undefined)
    console.log(!!(isAtivo = false))

    console.log(' ')
    console.log('pra finalizar...')
    console.log(!!('' || null || 0 || ' '))

    let nome = ''
    console.log(nome || 'Desconhecido')  // vazio igual a desconhecido

    let nome2 = 'Syllas '
    console.log(nome2 || 'Desconhecido') // com nome igual a nome