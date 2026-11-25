/* Zadania, w których należy zastosować poznane metody tablicowe takie jak:
map(), filter(), find(), some(), every() i reduce() 
oraz współpraca z obiektami.

Zadanie 1- Sklep internetowy  (data_Nazwisko_zad1.js  oraz do_ data_Nazwisko_zad1.html)
Masz listę cen produktów:
const ceny = [19.99, 45.50, 12.00, 89.90, 150.00, 35.20];
Wykonaj polecenia i uzyskane wyniki przedstaw na stronie internetowej w czytelnej formie:
    1. Utwórz tablicę cen po obniżce 10% (map()).
    2. Utwórz tablicę i wypisz tylko produkty droższe niż 40 zł (filter()).
    3. Sprawdź, czy istnieje produkt droższy niż 200 zł (some()).
    4. Sprawdź, czy wszystkie produkty kosztują więcej niż 10 zł (every()).
    5. Oblicz łączną wartość wszystkich produktów (reduce()).
    6. Znajdź pierwszą cenę większą od 100 zł (find()). */

const ceny = [19.99, 45.50, 12.00, 89.90, 150.00, 35.20];
//1
let cenypo10 = ceny.map(function(element){
    return ((element * 0.9).toFixed(2))
});
//2
let ceny40 = ceny.filter(function(element){
    if(element>40)
        return element
})
//3
let ceny200 = ceny.some(function(element){
    return element > 200
});
//4
let cenyE10 = ceny.every(function(element){
    return element > 10
});
//5
let cenyred = ceny.reduce(function(akumuklator, element){
    return akumuklator + element
});
//6
let cenyfis = ceny.find(function(element){
    return element > 100
});



document.write("Ceny oryginalne: " + ceny + "<br>");
document.write("Ceny po obniżce dziesięcio procentowej: " + cenypo10 + "<br>");
document.write("Czy istnieje cena wyższa niż 200 złoty? ");
if(ceny200){
    document.write("Tak")
}else{
    document.write("Nie")
};
document.write("<br>" + "Czy wszystkie produkty są droższe niż 10 złoty? ");
if(cenyE10){
    document.write("Tak")
}else{
    document.write("Nie")
};
document.write("<br>" + "łączna wartość produktów: " + cenyred + "<br>")
document.write("Pierwsza cena powyżej 100 złoty: " + cenyfis)