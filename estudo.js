
//Soma
function somarArray(numeros) {
    let soma = 0;
    for (let i = 0; i < numeros.length; i++) {
        soma += numeros[i];
    }
    return soma;
}

//Média
function mediaArray(numeros) {
    let media = 0;
    for (let i = 0; i < numeros.length; i++) {
        media += numeros[i];
    }
    return media / numeros.length;    
}

//Menor elemento
function menorElemento(numeros) {
    let menor = numeros[0];
    for (let i = 1; i < numeros.length; i++) {
        if (numeros[i] < menor) {
            menor = numeros[i];
        }
    }
    return menor;
}

//Medalha de Prata
function segundoMaior(numeros) {
    let maior = 0;
    let segundo = 0;

    for (let num of numeros) {
        if (num > maior) {
            segundo = maior;
            maior = num;
        } else if (num > segundo && num !== maior) {
            segundo = num;
        }
    }
    return segundo
}

//Filtro
function filtrarImpares(numeros) {
    let resultado = [];

    for (let num of numeros) {
        if (num % 2 !== 0) {
            resultado.push(num);
        }
    }
    return resultado;
}

//Inverso
function inverterArray(numeros) {
    let resultado = [];

    for (let i = numeros.length - 1; i >= 0; i--) {
        resultado.push(numeros[i]);
    }
    return resultado;
}


let meuArray = [1, 2, 3, 4, 5];
console.log("Soma: " + somarArray(meuArray));
console.log("Média: " + mediaArray(meuArray));
console.log("Menor Elemento: " + menorElemento(meuArray));
console.log("O segundo maior é: " + segundoMaior(meuArray));
console.log("Números Impares: " + filtrarImpares(meuArray));
console.log("Conjunto invertido: " + inverterArray(meuArray));




