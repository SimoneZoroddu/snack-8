// Calcola la somma e la media dei primi 10 numeri.

let somma = 0
let media

for (let i = 1; i <= 10; i++) {
    console.log(i);
    somma += i
    media = somma / i
}

console.log(somma);
console.log(media);
