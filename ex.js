const arrObj = [
    {nome: "g", nota: 4},
    {nome: "a", nota: 6},
    {nome: "b", nota: 6},
    {nome: "c", nota: 6},
    {nome: "d", nota: 7},
    {nome: "e", nota: 8},
    {nome: "f", nota: 2},
    {nome: "h", nota: 3},
    {nome: "n", nota: 6},
    {nome: "i", nota: 5},
    {nome: "o", nota: 3},
    {nome: "k", nota: 2},
]


function calcAprovado(arr) {
    return arr.filter(item => item.nota >=6)
}

console.log(calcAprovado(arrObj))
