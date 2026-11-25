// W sklepie internetowym zapisano liczbę sprzedanych sztuk produktów:
// const sprzedaz = {
// chleb: 23,
// mleko: 17,
// maslo: 9,
// ser: 15,
// jablka: 31
// };

const sprzedaz = {
    chleb: 23,
    mleko: 17,
    maslo: 9,
    ser: 15,
    jablka: 31
};

// Polecenia
// 1. Wyświetl wszystkie produkty wraz z liczbą sprzedanych sztuk.
document.write(`Produkty | Liczba sprzedanych sztuk`);
for (const klucz in sprzedaz) { document.write(`<br>${klucz} : ${sprzedaz[klucz]}`); }

// 2. Znajdź produkty, których sprzedaż była większa niż 20 sztuk.

let wiekszeOd20 = [];
for (const klucz in sprzedaz) { if (sprzedaz[klucz] > 20) { wiekszeOd20.push(klucz) } }
document.write(
    `<hr>Produkty, których sprzedaż była większa niż 20 sztuk:` +
    `<br>${wiekszeOd20.join("<br>")}`
);

// 3. Oblicz łączną sprzedaż.
let sumaSprzedazy = 0;
for (const klucz in sprzedaz) {
    sumaSprzedazy += sprzedaz[klucz];
}
document.write(
    `<hr>Łączna sprzedaż wszystkich produktów:` +
    `<br>${sumaSprzedazy}`
);

// 4. Znajdź najpopularniejszy produkt.
let poprzedniaWartosc = 0;
let najpopularniejszy;
for (const klucz in sprzedaz) {
    if (sprzedaz[klucz] > poprzedniaWartosc)
    { 
        poprzedniaWartosc = sprzedaz[klucz];
        najpopularniejszy = klucz;
    }
}
document.write(
    `<hr>Najpopularniejszy produkt:` +
    `<br>${najpopularniejszy}`
);