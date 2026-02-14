console.log("=========Divisão==========")

let //(ou var mais evitar um pouco o var) - introduzindo uma novavareavel dentro do seu programa
    indentificador // nome que coloca na variavel
/* obs: ele falou que precisaria mais omenos de meia hora
   pra falar a importancia de escolher bons nomes de indentificador */

// ------------------------------------------------------



let preco = 19.90;
let desconto = 0.4;

console.log(19.9 * 0.6); // duas formas diferentes de se resolver
console.log(preco * (1 - desconto)); //indicado essa em minha concepção pois usa a vareavel
//so de obs que o q achei melhor também foi indicado pelo professor
//outra forma // proxima vez colocar todas variaveis let juntas em um bloco só, mais agora é só testes e aprendizados
let precoComDesconto = preco * (1 - desconto);
console.log(precoComDesconto) // OUTRA forma usando outra vareavel e ele disse que não é pra ter pena de usar vareaveis, pode usar muitas

// so de obs
// let preco <-- preco é o indentificador
// let desconto <-- preco é o indentificador
// let precoComDesconto <-- preco é o indentificador


{

    
        console.log("              ")
        console.log("=========Divisão==========") // Só de obs que isso não foi ensinado, eu mesmo fiz pra ficar mais organizado

        
            let nome = "Caderno"; // String (Texto) -> Sequencia de Letras
            let categoria = "Papelaria";
            let preco = 19.90;
            let desconto = 0.4; 
            console.log("Oi Teste");
        
    

    // oque ele tá explicando agora abaixo eu já fiz em outros arquivos passados ai sem ninguem me ensinar só com meu raciocinio


    
        console.log("Produto: " + nome
             + ", Categoria: " + categoria 
             + ", Preço: " + preco 
             + ", Desconto: " + desconto);
        
        // so um obs dele dunada que eu ja sei mais vamos anotar⬇️⬇
        console.log(1 + 1); // igual a 2
        console.log("1" + 1); //igual a 11
             


}
// só não fiz essa coisa de colocar os textos pra baixo
