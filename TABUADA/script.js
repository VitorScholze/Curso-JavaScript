function calcular(){
    var num = document.getElementById('txtn')
    var res= document.getElementById('seltab')//resposta

    if(num.value.length == 0){
        window.alert('ERRO , TENTE NOVAMENTE')
   
}else {
var n = Number(num.value)
var c = 1
res.innerHTML=''
while(c <=10){
    var tab=document.createElement('option')
    tab.text = ` ${n} x ${c} = ${n*c}`
    res.appendChild(tab)
    c++
}
}




}