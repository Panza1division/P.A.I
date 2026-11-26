/*W loterii sprzedano losy o numerach:
const losy = [105, 210, 105, 312, 444, 210, 531, 444, 777, 312];
Napisz program, który:
    1. Utworzy obiekt Set zawierający tylko unikalne numery losów. Wypisz na stronie zawartość tego obiektu
    2. Sprawdzi, ile różnych losów zostało sprzedanych i od nowego wiersza wypisz tę liczbę poprzedzając odpowiednim komunikatem.
    3. Obliczy ile było duplikatów i tę liczbę wypisze od nowego wiersza poprzedzając odpowiednim komunikatem.
    4. Sprawdzi, czy sprzedano los o numerze 777. Jeśli tak, to wypisz od nowego wiersza: Los 777 został sprzedany. Jeśli nie, to wypisz: Los 777 nie został sprzedany.
    5. Doda nowy los o numerze 888. Skrypt od nowego wiersza wypisze nową zawartość obiektu.
    6. Usunie los o numerze 210. Skrypt od nowego wiersza wypisze nową zawartość obiektu.
    7. Wypisze rosnąco wszystkie numery losów, które zawiera obiekt po realizacji wszystkich powyższych poleceń.*/


const losy = [312,105, 210, 105, 312, 444, 210, 531, 444, 777, 312];
//1
let uni=new Set(losy);
document.write([...uni]);
//2
document.write("<br>");
document.write("<br>Ilość różnych sprzedanych losów: "+ uni.size);
//3

//4
document.write("<br>");
let jacpot=uni.has(777)
if(jacpot){
    document.write("<br>los 777 został sprzedany")
}else{
    document.write("<br>los 777 nie został sprzedany")
}
//5
document.write("<br>");
uni.add(888);
document.write("<br>Lista losów po dodaniu jednego losu: " + [...uni]);
//6
document.write("<br>");
uni.delete(210);
document.write("<br>Lista losów po usunięciu jednego losu: " + [...uni]);
//7
let up=[...uni];
document.write("<br>")
document.write("<br>Lista losów sortowana rosnąco: " + up.sort(function(a,b){
    return a-b
}));