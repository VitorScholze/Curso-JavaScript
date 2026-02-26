let amigo= {
    nome: 'José',
     sexo: ' Masculino',
      peso:85.4 , 
      engordar (p){
        console.log('Engordou')
        this.peso+= p
      }}

      amigo.engordar(2)
console.log( ` ${amigo.nome} pesa ${amigo.peso}kg `)




let pokemon = {
    nome:'Charmander',
     Genero:'Masculino' ,
      dano :'45.6' ,
       ataque(d){
        console.log ('Atacou ')
        this.dano += d
       } }

       pokemon.ataque(10)
       console.log(`Seu ${pokemon.nome} teve uma força de  ${pokemon.dano} `)