 //getElementsbyTagName
const pp = document.getElementsByTagName('p');
for(let i=0;i<=pp.lenght;i++){
    pp[i].textContent = "Ilość akapitów to " +(i+1);
}
