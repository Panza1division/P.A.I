/* Zadanie 2- Sklep internetowy  (data_Nazwisko_zad2.js  oraz 
do_ data_Nazwisko_zad2.html)
W sklepie internetowym zapisano liczbę sprzedanych sztuk produktów:
const sprzedaz = {
chleb: 23,
mleko: 17,
maslo: 9,
ser: 15,
jablka: 31
};
Polecenia
    1. Wyświetl wszystkie produkty wraz z liczbą sprzedanych sztuk.
    2. Znajdź produkty, których sprzedaż była większa niż 20 sztuk.
    3. Oblicz łączną sprzedaż.
    4. Znajdź najpopularniejszy produkt. */

const sprzedaz = {
chleb: 23,
mleko: 17,
maslo: 9,
ser: 15,
jablka: 31
};
//1
for(let klucz in sprzedaz){
    document.write("<br>"+klucz+": "+sprzedaz[klucz])
};
document.write("<br>")
//2
