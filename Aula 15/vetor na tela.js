let valores = [3, 4, 6, 9, 5, 7]
valores.sort()
console.log(valores)
/*for(let pos=0; pos<=valores.length;pos++){
    console.log(`A posição ${pos} tem valor ${valores[pos]}`)
} 
*/
for(let pos in valores){
    console.log(` a posição ${pos} tem valores ${valores[pos]}`)
}