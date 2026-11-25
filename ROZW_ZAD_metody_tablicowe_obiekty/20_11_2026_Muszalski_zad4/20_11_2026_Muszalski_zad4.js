// Masz bazę książek:
// const ksiazki = [
// { id: 1, tytul: "JavaScript", strony: 300, dostepna: true },
// { id: 2, tytul: "Python", strony: 450, dostepna: false },
// { id: 3, tytul: "SQL", strony: 200, dostepna: true },
// { id: 4, tytul: "HTML i CSS", strony: 150, dostepna: true }
// ];

const ksiazki = [
{ id: 1, tytul: "JavaScript", strony: 300, dostepna: true },
{ id: 2, tytul: "Python", strony: 450, dostepna: false },
{ id: 3, tytul: "SQL", strony: 200, dostepna: true },
{ id: 4, tytul: "HTML i CSS", strony: 150, dostepna: true }
];

// Dla tej bazy wykonaj poniższe polecenia. Uzyskane rezultaty wypisz na stronie w przeglądarce w formie czytelnej:
// 1. Utwórz tablicę zawierającą tytuły książek.
let tytulyKsiazek = ksiazki.map(function (element) {
    return element.tytul;
});
document.write(
    `Tytuły książek:` +
    `<br>${tytulyKsiazek.join("<br>")}`
);

// 2. Wszystkie dane dostępnych książek
let dostepneKsiazki = ksiazki.filter(function (element) {
    return element.dostepna == true;
});
document.write(`<hr>Dostępne książki:`);
for (const indeks in dostepneKsiazki) {
    const objekt = dostepneKsiazki[indeks];
    document.write("<br>");
    for (const klucz in objekt) {
        document.write(`${klucz}: ${objekt[klucz]} | `);
    }
}

// 3. Znajdź książkę o tytule "SQL".
let tytulSQL = ksiazki.find(function (objekt) {
    return objekt.tytul == "SQL";
});
document.write(`<hr>Książka o tytule "SQL":`);
for (const klucz in tytulSQL) {
    document.write(`<br>${klucz}: ${tytulSQL[klucz]}`);
}

// 4. Czy jest książka, która ma więcej niż 400 stron?
let czyPonad400Stron = ksiazki.some(function (objekt) {
    return objekt.strony > 400;
});
document.write(
    `<hr>Czy jest książka, która ma więcej niż 400 stron?` +
    `<br>${(czyPonad400Stron) ? "TAK" : "NIE"}`
);


// 5. Łączna liczba stron we wszystkich książkach
let sumaStron = 0;
for (const objekt of ksiazki) {
    sumaStron += objekt.strony;
}
document.write(
    `<hr>Łączna liczba stron we wszystkich książkach:` +
    `<br>${sumaStron}`
);