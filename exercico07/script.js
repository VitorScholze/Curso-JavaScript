let num = document.getElementById('txtn1')
let lista = document.getElementById('caixa')
let res = document.getElementById('res')
let valores = []

function isNumero(n){
  if(Number(n) >=1 && Number(n)<=100) {
    return true
}else {
  return false
}
}

function inLista(n, l){
  if(l.indexOf(Number(n)) != -1){
    return true
  }else {
    return false
  }
}



function adicionar(){
if(isNumero(num.value) && !inLista(num.value, valores)){
  valores.push(Number(num.value))
  let item=document.createElement('option')
  item.text= (`Valor ${num.value} adicionado`)
  lista.appendChild(item)
}else{
alert('Valor inválido ou já está encontrado na lista.')

}
num.value = ''
num.focus()
}


function finalizar(){
 
  let total = valores.length
  let maior = valores [0]
  let menor = valores[0]
  let soma = 0
  let media = 0
  for(let pos in valores){
    soma+=valores[pos]
    if(valores[pos]> maior)
      maior = valores[pos]
    
    if(valores[pos] < menor)
      menor = valores[pos]
    
    media = soma / total
  }

res.innerHTML=''
res.innerHTML+=`<p> temos um total de ${total} no sitema</p>`
res.innerHTML+=`<p> o maior dos números é  ${maior}</p>`
res.innerHTML+=`<P> o menor número é ${menor}</p>`
res.innerHTML+=`<p> a soma dos números é ${soma}</p>`
res.innerHTML+=`<p> a média dos números é igual a ${media}</p>`
}
