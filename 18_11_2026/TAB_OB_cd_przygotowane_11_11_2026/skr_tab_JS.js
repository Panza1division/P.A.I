const liczby = [10, 20, 21, 30, 31, 40, 13,143, 28, 11];
 
function parz_nparz(a, b){
    if(a%2==0){
        if(b%2==0){
            return a-b;
        }
        else
        {
            return -1;
        }
    } 
    else{
    if(b%2==0){
        return 100;
    }
    else{
        return a-b;
    }
}
}
alert(liczby.sort(parz_nparz));
/*Wyjaśnienia do sort:
1. wprowadzam >0, to mówię: musisz dokonać zamiany tych elementów
2. wprowadzam <0, to elementy są w dobrej kolejności i nie przestawiaj ich
3. Gdy obok siebie są elementy właściwe, to posortuj je rosnąco (return a-b) */


let suma_ind=0
for(i in liczby){
    suma_ind+=i;
}
alert(suma_ind);
/*
UWAGA!!!
for in zawsze bierze indeksy jako napisy!!!!!!
*/

let suma=0;
for(i in liczby){
    //suma+=Number(i);
    suma+=parseInt(i);
}
alert(suma);

//MAX_MIN
alert(Math.max(4,12,60,-5));
alert(Math.max(liczby));
alert(Math.max(...liczby));  //operator rozproszenia

alert(Math.min(...liczby));