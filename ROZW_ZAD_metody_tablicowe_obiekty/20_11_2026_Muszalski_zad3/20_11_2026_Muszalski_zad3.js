// Dla poniższej listy pracowników wykonaj polecenia od 1 do 6. Uzyskane wyniki w formie czytelnej wypisz na stronie w przeglądarce:
// const pracownicy = [
// { imie: "Anna", dzial: "IT", pensja: 7000 },
// { imie: "Jan", dzial: "HR", pensja: 5500 },
// { imie: "Piotr", dzial: "IT", pensja: 9000 },
// { imie: "Ola", dzial: "Ksiegowosc", pensja: 6500 }
// ];


const pracownicy = [
{ imie: "Anna", dzial: "IT", pensja: 7000 },
{ imie: "Jan", dzial: "HR", pensja: 5500 },
{ imie: "Piotr", dzial: "IT", pensja: 9000 },
{ imie: "Ola", dzial: "Ksiegowosc", pensja: 6500 }
];

// Polecenia:
// 1. Utwórz tablicę samych imion i wypisz jej zawartość
let imiona = pracownicy.map(function (element) {
    return element.imie;
});
document.write(
    `Imiona pracowników:` +
    `<br>${imiona.join("<br>")}`
);


// 2. Znajdź wszystkich pracowników działu IT, wypisz imię i pensję.
let dzialIT = pracownicy.filter(function (element) {
    return element.dzial == "IT";
});
document.write(`<hr>Pracownicy działu IT (imie - pensja):`);
for (const klucz in dzialIT) {
    const element = dzialIT[klucz];
    document.write(`<br>${element.imie} - ${element.pensja}`);
}


// 3. Znajdź pierwszego pracownika zarabiającego ponad 8000 zł, wypisz wszystkie jego dane.
let bogaty = pracownicy.find(function (element) {
    return element.pensja > 8000;
});
document.write(`<hr>Pierwszy pracownik zarabiający ponad 8000 zł:`);
for (const klucz in bogaty) {
    document.write(`<br>${klucz}: ${bogaty[klucz]}`);
}


// 4. Sprawdź, czy ktoś zarabia mniej niż 5000 zł, wypisz TAK/NIE
let czyMniejNiz5000 = pracownicy.some(function (element) {
    return element < 5000;
});
document.write(
    `<hr>Czy ktoś zarabia mniej niż 5000 zł?` +
    `<br>${(czyMniejNiz5000) ? "TAK" : "NIE"}`
);

// 5. Oblicz sumę wszystkich pensji i wypisz ją na stronie
let sumaPensji = 0;
for (const klucz in pracownicy) {
    const element = pracownicy[klucz];
    sumaPensji += element.pensja;
}
document.write(
    `<hr>Suma wszystkich pensji:` +
    `<br>${sumaPensji}`
);

// 6. Oblicz średnią pensję, wypisz na stronie wartość zaokrągloną do liczby całkowitej (zgodnie z regułami zaokrąglania liczb)
let sredniaPensja = Math.round(sumaPensji / pracownicy.length);
document.write(
    `<hr>Średnia pensja:` +
    `<br>${sredniaPensja}`
);