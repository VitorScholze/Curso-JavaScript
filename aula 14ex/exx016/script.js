function verificar(){
let inicio = document.getElementById('inicio')
let fim = document.getElementById('fim')
let passo = document.getElementById('passo')
let res = document.getElementById('res')

if(inicio.value.length==0 || fim.value.length==0  || passo.value.length==0  ){
   //alert('ERRO , Verifique os dados e tente novamente')
   res.innerHTML='Impossível contar'
}else {
   res.innerHTML='Contando:<br>'
   let i = Number(inicio.value)
  let f = Number(fim.value)
   let p = Number(passo.value)
   if(p<=0){
      window.alert('Passo Invalido , Considerando PASSO 1')
      p = 1
   }
if(i<f){
   //COntagem crescente
   for(let c = i ; c<=f ; c +=p) {
      res.innerHTML += ` ${c} \u{1F449}`
   }
   res.innerHTML += `\u{1F3C1}`
} else{
   //Contagem decrescente
   for(let c = i ; c>=f ; c -=p){
      res.innerHTML += `${c} \u{1F449}`
   }
}
res.innerHTML += '\u{1F3C1}'
} 
}


