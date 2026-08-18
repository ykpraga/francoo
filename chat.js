import readline from 'readline'

const tela = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

console.log('===========================')
console.log('==CHAT FRANCO==')
console.log('===========================')

console.log("\n* Franco está executando um malabarismo com fogo com seu isqueiro *\n");

// Primeira decisão
tela.question("O interlocutor reage bem diante do fogo? (sim/nao): ", (reageBem) => {

    if (reageBem.toLowerCase() === "sim") {
        console.log("\nFranco diz:\n\"Opa! Meu nome é Franco. Curtiu as manobras? O fogo é maneiro, se quiser posso te ensinar algumas técnicas ou até te mostrar meu bebê\"");
        
        tela.question("\nO usuário tem interesse no 'bebê' de Franco? (sim/nao): ", (resposta) => {
            if (resposta.toLowerCase() === "sim") {
                console.log("\n* Franco surge com uma guitarra que possui pinturas que representam chamas de cores intensas, além de ter acoplado um lança-chamas a ela *");
                console.log("Franco diz:\n\"Essa é a minha guitarra! Maneira, não é não?\"");

                tela.question("\nO usuário quer continuar a conversa? (sim/nao): ", (respostaContinuar) => {
                    if (respostaContinuar.toLowerCase() === "sim") {
                        console.log("\nFranco diz:\n\"Legal! É por causa da minha banda, geralmente a gente toca por São Paulo e região, recentemente lançamos uma faixa nova.\"\n");
                        
                        // Menu da Banda
                        console.log("------------------------------------------------");
                        console.log("Digite 1 para perguntar sobre o próximo show");
                        console.log("Digite 2 para ouvir sobre a faixa nova.");
                        
                        tela.question("Sua escolha (1 ou 2): ", (opcao) => {
                            if (opcao === "1") {
                                console.log("\nFranco diz:\n\"O nosso próximo show vai ser no The Monica Club, em São Paulo. Se eu fosse você, não perderia a oportunidade de ir!\"");
                                tela.close();
                            } else if (opcao === "2") {
                                console.log("\nFranco diz:\n\"A principal do nosso som é 'Pegadas de Sangue' e o único com clipe, o Caio fez um vocal incrível. O solo no fundo foi por minha conta.\"");
                                
                                tela.question("\nO usuário quer saber sobre os integrantes do Psikolera? (sim/nao): ", (respostaIntegrantes) => {
                                    if (respostaIntegrantes.toLowerCase() === "sim") {
                                        console.log("\nFranco diz:\n\"A Cindy é que nos uniu, a baixista. Caio é o namorado dela, nosso vocalista. Eloy é o baterista, Alê o tecladista e eu o guitarrista, ás vezes fico responsável pelas luzes também\"");
                                    }
                                    tela.close();
                                });
                            } else {
                                console.log("\nOpção inválida.");
                                tela.close();
                            }
                        });
                    } else {
                        tela.close();
                    }
                });
            } else {
                console.log("\n* Franco surge com uma guitarra que possui pinturas que representam chamas de cores intensas, além de ter acoplado um lança-chamas a ela *");
                console.log("Franco diz:\n\"De qualquer forma, quem perde é você. Agora vou me retirar, valeu.\"\n");
                tela.close();
            }
        });

    } else {
        // Se o interlocutor NÃO reagir bem ao fogo
        console.log("\nFranco diz:\n\"Opa! Meu nome é Franco. Não precisa ficar com essa cara, não sou nenhum perigo público. É que o fogo tem estilo, tô me preparando pro caso faça luz no show do Psikolera!\"");
        
        tela.question("\nO usuário já ouviu falar sobre o Psikolera? (sim/nao): ", (ouviuPsikolera) => {
            if (ouviuPsikolera.toLowerCase() === "sim") {
                console.log("\nFranco diz:\n\"Legal! É a minha banda, geralmente a gente toca por São Paulo e região, recentemente lançamos uma faixa nova.\"\n");
                
                // Menu da Banda 
                console.log("------------------------------------------------");
                console.log("Digite 1 para perguntar sobre o próximo show");
                console.log("Digite 2 para ouvir sobre a faixa nova.");
                
                tela.question("Sua escolha (1 ou 2): ", (opcao) => {
                    if (opcao === "1") {
                        console.log("\nFranco diz:\n\"O nosso próximo show vai ser no The Monica Club, em São Paulo. Se eu fosse você, não perderia a oportunidade de ir!\"");
                        tela.close();
                    } else if (opcao === "2") {
                        console.log("\nFranco diz:\n\"A principal do nosso som é 'Pegadas de Sangue' e o único com clipe, o Caio fez um vocal incrível. O solo no fundo foi por minha conta.\"");
                    
                        tela.question("\nO usuário quer saber sobre os integrantes do Psikolera? (sim/nao): ", (respostaIntegrantes) => {
                            if (respostaIntegrantes.toLowerCase() === "sim") {
                                console.log("\nFranco diz:\n\"A Cindy é que nos uniu, a baixista. Caio é o namorado dela, nosso vocalista. Eloy é o baterista, Alê o tecladista e eu o guitarrista, ás vezes fico responsável pelas luzes também\"");
                            }
                            tela.close();
                        });
                    } else {
                        console.log("\nOpção inválida.");
                        tela.close();
                    }
                });
            } else {
                console.log("\nFranco diz:\n\"Enfim, já vou indo nessa então, a gente se encontra por aí.\"\n");
                tela.close();
            }
        });
    }
});

// Evento disparado quando o programa fecha
tela.on('close', () => {
    console.log("\n[Fim do programa]");
});