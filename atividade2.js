/*
Desenvolva um programa que colete dados da altura e o gênero (Masculino ou
Feminino) de 15 pessoas e apresente os seguintes resultados:

- A maior e a menor altura do grupo;
- A média de altura das pessoas do gênero Masculino;
- O número de pessoas do gênero Feminino.

Para o desenvolvimento da atividade o aluno deve utilizar a linguagem de
programação Python.

*/


const listaPessoas = [
    { altura: 1.70, genero: 'M' }, 
    { altura: 1.60, genero: 'F' },
    { altura: 1.85, genero: 'M' }, 
    { altura: 1.55, genero: 'F' },
    { altura: 1.75, genero: 'M' }, 
    { altura: 1.68, genero: 'F' },
    { altura: 1.92, genero: 'M' }, 
    { altura: 1.50, genero: 'F' },
    { altura: 1.80, genero: 'M' }, 
    { altura: 1.62, genero: 'F' },
    { altura: 1.77, genero: 'M' }, 
    { altura: 1.59, genero: 'F' },
    { altura: 1.88, genero: 'M' }, 
    { altura: 1.65, genero: 'F' },
    { altura: 1.72, genero: 'M' }
]

function calcularPessoas(lista)
{
    let maiorAltura = lista[0].altura;
    let menorAltura = lista[0].altura;

    let qtdMasc = 0;
    let qtdFem = 0;

    let contador = 0;

    while(contador < lista.length)
    {
        if(maiorAltura < lista[contador].altura)
        {
            maiorAltura = lista[contador].altura;
        }
        if(menorAltura > lista[contador].altura)
        {
            menorAltura = lista[contador].altura;
        }


        if(lista[contador].genero == "M")
        {
            qtdMasc++;
        }
        else
        {
            qtdFem++;
        }

        contador++;

    }

    console.log(maiorAltura);
    console.log(menorAltura);
    console.log(qtdMasc);
    console.log(qtdFem);
}

calcularPessoas(listaPessoas);