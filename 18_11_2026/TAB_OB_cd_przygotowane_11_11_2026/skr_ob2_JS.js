//ANALIZA TABLICY OBIEKTOW

let uczniowie = [
{ imie: "Anna", wiek: 21 },
{ imie: "Jan", wiek: 16 },
{ imie: "Piotr", wiek: 14 },
{ imie: "Jacek", wiek: 18 },
{ imie: "Ewa", wiek: 25 }
];

 let imiona=uczniowie.map(function(ob){
    return ob.imie;

 })
 alert(imiona);
//1. Pobranie wszystkich imion

let suma=0;
for(ob of uczniowie){
    suma+=ob.wiek;

}

//Cwiczenie:  Zastosuj forEach()
alert(Math.ceil(suma/uczniowie.length));
alert(Math.floor(suma/uczniowie.length));
 

//===========PODSUMOWANIE======
/*
Do analizy obiektow najczesciej uzywa sie:

    for...in
    Object.keys()
    Object.values()
    Object.entries()


Do tablic obiektow wykorzystujemy:
    forEach()
    map()
    filter()
    find()
    sort()
*/