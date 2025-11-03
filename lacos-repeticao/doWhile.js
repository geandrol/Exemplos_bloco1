import readline from 'readline-sync'

let continua;
let senha, repetirSenha;

do{

    senha = readline.question("Digite sua senha: ");
    repetirSenha = readline.question("\nDigite novamente: ");

    if(senha != repetirSenha){
         console.log("Senha invalida!");
         continua = true;
    }else{
         console.log("Bem vindo!");
         continua = false;
    }


}while(continua);


