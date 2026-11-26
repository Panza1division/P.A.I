const liczby_lil=new Set([6,7,23,9546,23,3,8,1,56,2,6,3,9]);
document.write("<br>rozmair ob Set() "+liczby_lil.size);
const liczby_lil_tab=[...liczby_lil];
document.write("<br>Set() jak tablica "+liczby_lil_tab);

document.write("<br>");
const n = 10, a=-10, b=10, liczby=new Set()
while(liczby.size<n){
    liczby.add(Math.floor(Math.random()*(b-a)+a));
}
const tablica=[...liczby]
document.write("<br>Liczby wylosowane: "+tablica);

document.write("<br>");
let max=Math.max(...tablica)
document.write("<br>Liczba maksymalna z tablicy to: " + max);

document.write("<br>");
let zero=liczby.has(0);
document.write("<br>Czy przedział zawiera liczbę 0? ");
if(zero){
    document.write("Tak, przedział zawiera liczbę zero.")
}else{
    document.write("Nie, przedział nie zawiera liczby zero.")
}

document.write("<br>");
let usunieta=liczby_lil.delete(9546);
document.write("<br>Po usunieciu: "+[...liczby_lil]);
document.write("<br>czy usunieto? "+usunieta)

document.write("<br>");
/*liczby_lil.clear();
document.write("<br>Rozmair ob Set() po uzyciu komendy clear: "+ liczby_lil.size)*/

document.write("<br>");
let npar=new Set();
liczby_lil.forEach(function(el){
    if(el%2){
        npar.add(el);
    }    
})
document.write("<br>wybrane nieparszyste: "+[...npar])

document.write("<br>");
document.write("<br>");
const dubdub = [12,1323,125,2,12,12,125,23465]
document.write(dubdub);
document.write("<br>");
let antidub=new Set(dubdub)
document.write([...antidub])