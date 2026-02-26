function revisar(n){
    if( n%3==0 ) {
        return 'Número Primo'
    }else{
        return '  Não é Primo'
    }
    
}
let res =revisar(9)
console.log(`  ${res}`)
