var idade = 18
console.log(`Voce tem ${idade} anos.`)
if(idade < 16) {
    console.log('Não vota')

} else {
    if(idade >= 16 && idade <18||idade >=60 ){
        console.log('Voto opcional')

    }else{
        if(idade >= 18 ){
            console.log('Voto Obrigatório')

        }

    }
}