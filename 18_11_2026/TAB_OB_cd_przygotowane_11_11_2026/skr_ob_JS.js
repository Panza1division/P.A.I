var uczen = {
    imie: "Anna",
    wiek: 15,
    klasa: "8A",
    sr_ocen: 4.75
};
 let klucze=Object.keys(uczen);  //tworzy tablice z kluczami obiektu
 let wartosci=Object.values(uczen);  //tworzy tablice z wartosciami tych kluczy w obiekcie
 alert("tablica kluczy: "+klucze);
 alert("tablica wartosci: "+wartosci);


var licznik = 0;
 
for (var klucz in uczen) {
    licznik++;
}
 
alert(licznik);

alert(Object.keys(uczen).length);
//------Chcemy znalezc wlasciwosci numeryczne:
/*
for (var klucz in uczen) {
 
if (typeof uczen[klucz] === "number") {
alert(klucz + ": " + uczen[klucz]);
}
 
}

*/
let wynik=[];
for (var klucz in uczen) {
 
if (typeof uczen[klucz] === "number") {
wynik.push(klucz + " liczba " + uczen[klucz]);
}
}
 alert(wynik.join("****"));

 let wynik2=[];
for (var klucz in uczen) {
 
if (typeof uczen[klucz] !== "number") {
wynik2.push(klucz + " napis " + uczen[klucz]);
}
}
 alert(wynik2.join("@@@@@"));

 //------------zamiana obiektu na tablicę par [klucz, wartosc]

 
let tab_par = Object.entries(uczen); //[[imie, Anna], [wiek, 15], [klasa, 8A], [sr_ocen, 4,75]]
for(wart of tab_par){
    document.write("<br>"+wart);
}
 

