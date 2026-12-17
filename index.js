const nome="Maria"
const idade=25
let saldo=1000

function calcularDesconto(preco,desconto){
let resultado=preco-(preco*desconto/100)
console.log("Preço com desconto:",resultado)
return resultado
}

function cadastrarUsuario(nome,email){
const usuario={nome:nome,email:email,ativo:true}
console.log("Usuario cadastrado:",usuario)
return usuario
}

if(idade>=18){
console.log("Maior de idade")
}else{
console.log("Menor de idade")
}

calcularDesconto(200,10)
cadastrarUsuario(nome,"maria@email.com")
console.log("Saldo:",saldo)

const GITHUB_TOKEN = 'ghp_123456789012345678901234567890123456';