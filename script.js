var calc = 0;
var i = 10;
var soma = 0;
var verificador = 0

const identification = document.getElementById("in-cpf");


identification.addEventListener("keydown", function(event) {
    if (event.key === "Enter"){
        soma=0;
        i=10;
        console.log(soma,i)
        let n = identification.value.split("");
        
        for(let j=0;j<=8;j++){
            calc= (n[j]*i);
            soma += calc;
            i--;
        }
        if(soma%11<2){
            verificador=0;
        }else{
            verificador=11 - soma%11
        }
        n[9] = verificador;
        

        console.log(soma,i)
        i=11
        soma=0;
        console.log(soma,i)
        for(let j=0;j<=9;j++){
            calc= (n[j]*i);
            soma += calc;
            i--;

        if(soma%11<2){
            verificador=0;

        }else{
            verificador=11 - soma%11

        }
        n[10]= verificador;
        }
        console.log(soma)
        console.log(n)
        const sequencia = n.join("");
        console.log(sequencia)
        const resultado = sequencia.slice(0,3)+"."+sequencia.slice(3,6)+"."+sequencia.slice(6,9)+"-"+sequencia.slice(9,12);
        document.getElementById("cpf").innerText = resultado
    } 
   
});
