// Masz listę cen produktów:
// const ceny = [19.99, 45.50, 12.00, 89.90, 150.00, 35.20];
// Wykonaj uzyskane wyniki przedstaw na stronie internetowej w czytelnej formie:

const ceny = [19.99, 45.50, 12.00, 89.90, 150.00, 35.20];

// 1. Utwórz tablicę cen po obniżce 10% (map()).
let map = ceny.map(function(element) {
    return (element * 0.9).toFixed(2);
});

// 2. Utwórz tablicę i wypisz tylko produkty droższe niż 40 zł (filter()).
let filter = ceny.filter(function(element) {
    return element > 40;
});

// 3. Sprawdź, czy istnieje produkt droższy niż 200 zł (some()).
let some = ceny.some(function(element) {
    return element > 200;
});

// 4. Sprawdź, czy wszystkie produkty kosztują więcej niż 10 zł (every()).
let every = ceny.every(function(element) {
    return element > 10;
});

// 5. Oblicz łączną wartość wszystkich produktów (reduce()).
let reduce = ceny.reduce(function(suma, element) {
    return suma + element;
});

// 6. Znajdź pierwszą cenę większą od 100 zł (find()).
let find = ceny.find(function(element) {
    return element > 100;
});

// document.write(
//     `Ceny wejściowe: ${ceny.join("; ")}` +
//     `<br>Map: ${map.join("; ")}` +
//     `<br>Filter: ${filter.join("; ")}` +
//     `<br>Some: ${some}` +
//     `<br>Every: ${every}` +
//     `<br>Reduce: ${reduce}` +
//     `<br>Find: ${find}`
// );

document.write(
    `Ceny wejściowe:<br>${ceny.join("; ")}` +
    `<hr>Po obniżce 10%:<br>${map.join("; ")}` +
    `<hr>Tylko produkty droższe niż 40 zł :<br>${filter.join("; ")}` +
    `<hr>Czy istnieje produkt droższy niż 200 zł:<br>${(some) ? "TAK" : "NIE"}` +
    `<hr>Czy wszystkie produkty kosztują więcej niż 10 zł:<br>${(every) ? "TAK" : "NIE"}` +
    `<hr>Łączna wartość wszystkich produktów:<br>${reduce}` +
    `<hr>Pierwszą cenę większą od 100 zł:<br>${find}`
);