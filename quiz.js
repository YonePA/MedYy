// quiz.js

const perguntas = {
  nervoso: [
{Pergunta:"Qual é a principal função do sistema nervoso?",choices:["Coordenar as atividades do corpo","Transportar oxigênio","Produzir hormônios","Regular a temperatura"],a:0},
{Pergunta:"O sistema nervoso é dividido em:",choices:["Central e periférico","Somático e autônomo","Cerebral e medular","Sensorial e motor"],a:0},
{Pergunta:"O cérebro faz parte de qual divisão do sistema nervoso?",choices:["Periférico","Central","Autônomo","Somático"],a:1},
{Pergunta:"Qual estrutura conecta o cérebro à medula espinhal?",choices:["Cerebelo","Tálamo","Tronco encefálico","Hipotálamo"],a:2},
{Pergunta:"A medula espinhal é responsável por:",choices:["Produzir sangue","Realizar reflexos e transmitir impulsos nervosos","Armazenar memória","Controlar batimentos cardíacos"],a:1},
{Pergunta:"Os neurônios são células responsáveis por:",choices:["Digestão","Contração muscular","Condução de impulsos nervosos","Filtração do sangue"],a:2},
{Pergunta:"A bainha de mielina tem a função de:",choices:["Proteger o DNA","Aumentar a velocidade do impulso nervoso","Produzir neurotransmissores","Gerar energia"],a:1},
{Pergunta:"Os nervos periféricos são formados por:",choices:["Axônios e dendritos","Somente corpos celulares","Somente mielina","Somente receptores"],a:0},
{Pergunta:"O encéfalo é composto por:",choices:["Cérebro, cerebelo e tronco encefálico","Cérebro e medula espinhal","Somente o cérebro","Medula e tálamo"],a:0},
{Pergunta:"O cerebelo é responsável principalmente por:",choices:["Memória","Coordenação motora e equilíbrio","Respiração","Sensibilidade tátil"],a:1},
{Pergunta:"Os impulsos nervosos são transmitidos através de:",choices:["Neurotransmissores","Hormônios","Enzimas","Vasos sanguíneos"],a:0},
{Pergunta:"Qual é o órgão que controla a temperatura corporal e a fome?",choices:["Hipotálamo","Cerebelo","Medula","Tálamo"],a:0},
{Pergunta:"A unidade funcional do sistema nervoso é:",choices:["O neurônio","O nervo","O encéfalo","A glia"],a:0},
{Pergunta:"Qual parte do neurônio recebe os estímulos?",choices:["Axônio","Corpo celular","Dendrito","Sinapse"],a:2},
{Pergunta:"A sinapse é:",choices:["Um tipo de neurotransmissor","Um ponto de comunicação entre neurônios","Um tipo de célula glial","Uma parte do tronco encefálico"],a:1},
{Pergunta:"O sistema nervoso periférico é formado por:",choices:["Cérebro e cerebelo","Medula espinhal e tronco encefálico","Nervos e gânglios","Somente nervos motores"],a:2},
{Pergunta:"O sistema nervoso autônomo controla:",choices:["Ações voluntárias","Ações involuntárias","Movimentos musculares conscientes","Processos de aprendizado"],a:1},
{Pergunta:"Qual é a principal função do sistema nervoso simpático?",choices:["Ativar o corpo em situações de emergência","Promover o repouso e digestão","Reduzir os batimentos cardíacos","Estimular o sono"],a:0},
{Pergunta:"O sistema nervoso parassimpático tem a função de:",choices:["Aumentar a frequência cardíaca","Promover o relaxamento e economia de energia","Aumentar o metabolismo","Estimular a adrenalina"],a:1},
{Pergunta:"Qual parte do cérebro é responsável pela fala e raciocínio?",choices:["Lobo temporal","Lobo frontal","Lobo occipital","Lobo parietal"],a:1},
{Pergunta:"O lobo occipital está relacionado à:",choices:["Visão","Audição","Memória","Equilíbrio"],a:0},
{Pergunta:"Os nervos sensoriais têm como função:",choices:["Conduzir impulsos aos músculos","Levar informações dos órgãos ao sistema nervoso central","Produzir neurotransmissores","Gerar movimentos reflexos"],a:1},
{Pergunta:"A lesão na medula espinhal pode causar:",choices:["Alergias","Infecções intestinais","Paralisia","Febre"],a:2},
{Pergunta:"Qual neurotransmissor está ligado ao prazer e bem-estar?",choices:["Serotonina","Adrenalina","Noradrenalina","Histamina"],a:0},
{Pergunta:"A epilepsia é causada por:",choices:["Alterações elétricas anormais no cérebro","Infecção viral","Déficit de cálcio","Lesão muscular"],a:0},
{Pergunta:"O Alzheimer afeta principalmente:",choices:["A memória e funções cognitivas","O sistema digestivo","Os músculos","O equilíbrio"],a:0},
{Pergunta:"A esclerose múltipla afeta:",choices:["A bainha de mielina dos neurônios","Os músculos","Os ossos","O sangue"],a:0},
{Pergunta:"Qual parte do encéfalo regula os batimentos cardíacos e a respiração?",choices:["Cérebro","Medula espinhal","Bulbo raquidiano","Cerebelo"],a:2},
{Pergunta:"O reflexo patelar é um exemplo de:",choices:["Ação voluntária","Ação condicionada","Ação involuntária controlada pela medula","Ação hormonal"],a:2},
{Pergunta:"O sistema límbico está relacionado principalmente às:",choices:["Funções motoras","Emoções e memória","Respiração e digestão","Funções hormonais"],a:1},
{Pergunta:"Qual é a função principal dos neurônios?",choices:["Produzir hormônios","Conduzir impulsos nervosos","Formar tecido de sustentação","Produzir glóbulos brancos"],a:1},
{Pergunta:"Qual estrutura separa o cérebro do crânio e protege contra choques?",choices:["Meninges","Miotendão","Pericárdio","Pleura"],a:0},
{Pergunta:"O córtex cerebral é responsável por:",choices:["Funções vitais automáticas","Coordenação motora fina e processamento cognitivo","Produção de bile","Filtração renal"],a:1},
{Pergunta:"Qual é a menor unidade funcional do sistema nervoso?",choices:["Axônio","Sinapse","Neurônio","Dendrito"],a:2},
{Pergunta:"Como se chama a junção entre dois neurônios?",choices:["Nódulo","Sinapse","Miofibrila","Receptor"],a:1},
{Pergunta:"Qual é o papel da bainha de mielina?",choices:["Nutrir neurônios","Aumentar velocidade de condução do impulso","Armazenar neurotransmissores","Controlar fluxo sanguíneo"],a:1},
{Pergunta:"A substância cinzenta do cérebro é composta principalmente por:",choices:["Mielina","Axônios","Corpos celulares neuronais","Fibras colágenas"],a:2},
{Pergunta:"Qual lobo cerebral está principalmente ligado à linguagem e compreensão?",choices:["Occipital","Temporal","Parietal","Frontal"],a:1},
{Pergunta:"O cerebelo é mais importante para:",choices:["Equilíbrio e coordenação motora","Memória de longo prazo","Regulação hormonal","Processamento visual"],a:0},
{Pergunta:"O sistema nervoso autônomo controla:",choices:["Movimentos voluntários","Funções involuntárias como batimentos cardíacos","Memória de curto prazo","Sentidos especiais"],a:1},
{Pergunta:"Qual tipo de célula glial é responsável pela produção de líquor (LCR)?",choices:["Células de Schwann","Células ependimárias","Astrócitos","Microglia"],a:1},
{Pergunta:"Qual neurotransmissor está fortemente associado ao prazer e recompensa?",choices:["Serotonina","Dopamina","Acetilcolina","GABA"],a:1},
{Pergunta:"A medula espinhal localiza-se em qual estrutura?",choices:["Crânio","Canal vertebral","Cavidade torácica","Pelve"],a:1},
{Pergunta:"Lesão na medula espinhal pode causar:",choices:["Aumento de reflexos","Paralisia dependendo do nível lesionado","Melhora na coordenação","Hipertensão arterial"],a:1},
{Pergunta:"O nervo óptico está relacionado a qual sentido?",choices:["Audição","Visão","Olfato","Paladar"],a:1},
{Pergunta:"Qual é a principal função do hipotálamo?",choices:["Processamento visual","Regulação homeostática e controle endócrino","Condução de impulsos motores","Produção de bile"],a:1},
{Pergunta:"Qual estrutura conecta os dois hemisférios cerebrais?",choices:["Tálamo","Corpo caloso","Ponte de Varólio","Bulbo"],a:1},
{Pergunta:"A doença de Alzheimer caracteriza-se principalmente por:",choices:["Infecção bacteriana","Degeneração progressiva da memória e função cognitiva","Excesso de dopamina","Aumento da massa cerebral"],a:1},
{Pergunta:"Qual é o papel dos neurônios sensoriais?",choices:["Levar informação para o SNC","Levar informação do SNC para músculos","Produzir mielina","Regular hormônios"],a:0},
{Pergunta:"Qual elemento é essencial para a transmissão sináptica (liberação do neurotransmissor)?",choices:["Sódio","Potássio","Cálcio","Cloro"],a:2},
{Pergunta:"O reflexo de retirada é um exemplo de:",choices:["Reflexo monossináptico","Reflexo polissináptico","Processo voluntário","Resposta hormonal"],a:1},
{Pergunta:"A aracnoide é uma das meninges. Qual outra meninge está mais externa?",choices:["Pia-máter","Dura-máter","Epimeninge","Endomeninge"],a:1},
{Pergunta:"Qual nervo craniano é responsável pelo paladar na língua?",choices:["Nervo óptico","Nervo facial (VII)","Nervo olfatório","Nervo vestibulococlear"],a:1},
{Pergunta:"A esclerose múltipla é caracterizada por:",choices:["Perda de mielina no SNC","Perda de neurônios motores somente","Infecção viral crônica","Calcificação tecidual"],a:0},
{Pergunta:"Qual estrutura realiza a transmissão entre neurônio e músculo?",choices:["Sinapse neuromuscular","Nódulo de Ranvier","Dendrito terminal","Núcleo"],a:0},
{Pergunta:"O sistema nervoso simpático é geralmente associado a:",choices:["Repouso e digestão","Ativação e resposta de fuga/luta","Sono profundo","Crescimento celular"],a:1},
{Pergunta:"O tálamo atua como:",choices:["Centro de comando motor","Relé de sinais sensoriais para o córtex","Barreira hematoencefálica","Gânglio autônomo"],a:1},
{Pergunta:"Qual proteína é típica das células de mielina no SNC?",choices:["Miosina","Proteína básica da mielina (MBP)","Albumina","Keratina"],a:1},
{Pergunta:"Onde ocorre a maior integração das informações sensoriais e motoras?",choices:["Cerebelo","Córtex cerebral","Medula espinhal","Nervo periférico"],a:1},
{Pergunta:"O que é potencial de ação?",choices:["Oscilação hormonal","Sinal elétrico propagado ao longo do neurônio","Mecanismo de digestão","Inflamação local"],a:1}
],
ists: [
{Pergunta:"Qual é o agente causador da sífilis?",choices:["Neisseria gonorrhoeae","Treponema pallidum","Chlamydia trachomatis","Haemophilus ducreyi"],a:1},
{Pergunta:"A principal forma de transmissão do HIV é:",choices:["Picada de mosquito","Contato com saliva","Relação sexual sem preservativo","Contato com suor"],a:2},
{Pergunta:"A clamídia é causada por:",choices:["Candida albicans","Trichomonas vaginalis","Chlamydia trachomatis","Treponema pallidum"],a:2},
{Pergunta:"Qual IST pode causar verrugas genitais?",choices:["Sífilis","HPV","Gonorreia","Herpes simples"],a:1},
{Pergunta:"O exame VDRL é utilizado para diagnóstico de:",choices:["Hepatite B","Sífilis","HPV","Candidíase"],a:1},
{Pergunta:"A gonorreia é causada por:",choices:["Neisseria gonorrhoeae","Treponema pallidum","Trichomonas vaginalis","Candida albicans"],a:0},
{Pergunta:"A infecção pelo HPV pode causar:",choices:["Verrugas genitais e câncer de colo do útero","Apenas febre","Infecção urinária","Apenas coceira"],a:0},
{Pergunta:"O uso de preservativo é eficaz na prevenção de:",choices:["Somente HIV","Todas as ISTs","Apenas sífilis","Nenhuma IST"],a:1},
{Pergunta:"O herpes genital é causado por:",choices:["Vírus da varíola","Vírus herpes simples tipo 2","Vírus da gripe","Papilomavírus humano"],a:1},
{Pergunta:"A hepatite B pode ser transmitida por:",choices:["Contato casual","Água contaminada","Relações sexuais desprotegidas","Tosse"],a:2},
{Pergunta:"O corrimento amarelado com ardor ao urinar pode indicar:",choices:["HPV","Sífilis","Gonorreia","Hepatite"],a:2},
{Pergunta:"A tricomoníase é causada por:",choices:["Bactéria","Vírus","Protozoário","Fungo"],a:2},
{Pergunta:"O agente causador da tricomoníase é:",choices:["Trichomonas vaginalis","Candida albicans","Chlamydia trachomatis","Neisseria gonorrhoeae"],a:0},
{Pergunta:"Qual IST pode ser transmitida da mãe para o bebê durante o parto?",choices:["HPV","Herpes genital","Gonorreia","Todas as anteriores"],a:3},
{Pergunta:"O período sem sintomas é comum em:",choices:["Gonorreia","Clamídia","HPV","Todas as anteriores"],a:3},
{Pergunta:"O tratamento da sífilis é feito com:",choices:["Antiviral","Antibiótico (penicilina)","Antifúngico","Antiparasitário"],a:1},
{Pergunta:"A ausência de sintomas em uma IST significa:",choices:["Que a pessoa está curada","Que não transmite a doença","Que ainda pode transmitir a doença","Que não precisa de tratamento"],a:2},
{Pergunta:"Qual dessas ISTs não tem cura, apenas controle?",choices:["Gonorreia","Sífilis","HIV e herpes","Clamídia"],a:2},
{Pergunta:"O HIV afeta principalmente:",choices:["Rins","Fígado","Sistema imunológico","Sistema digestório"],a:2},
{Pergunta:"A prevenção de ISTs inclui:",choices:["Uso de preservativos","Exames regulares","Vacinação quando disponível","Todas as anteriores"],a:3}
],
gasometria: [
{Pergunta:"A gasometria arterial avalia principalmente:",choices:["Função renal","Função pulmonar e equilíbrio ácido-base","Função hepática","Função cardíaca"],a:1},
{Pergunta:"O valor normal do pH arterial é:",choices:["6,8","7,0","7,4","8,0"],a:2},
{Pergunta:"A acidose respiratória é causada por:",choices:["Aumento da PaCO₂","Diminuição do HCO₃⁻","Aumento da PaO₂","Aumento do pH"],a:0},
{Pergunta:"A alcalose respiratória é causada por:",choices:["Aumento da PaCO₂","Diminuição do PaCO₂","Aumento do HCO₃⁻","Diminuição do pH"],a:1},
{Pergunta:"O valor normal da PaCO₂ é:",choices:["15–25 mmHg","35–45 mmHg","55–65 mmHg","70–90 mmHg"],a:1},
{Pergunta:"O HCO₃⁻ normal no sangue arterial é:",choices:["22–26 mEq/L","10–15 mEq/L","30–35 mEq/L","40–45 mEq/L"],a:0},
{Pergunta:"O que indica uma PaO₂ baixa?",choices:["Hiperventilação","Hipóxia","Alcalose","Acidose metabólica"],a:1},
{Pergunta:"A acidose metabólica é caracterizada por:",choices:["pH baixo e HCO₃⁻ baixo","pH alto e HCO₃⁻ alto","pH baixo e PaCO₂ baixo","pH alto e PaCO₂ alto"],a:0},
{Pergunta:"A alcalose metabólica é caracterizada por:",choices:["pH baixo e HCO₃⁻ baixo","pH alto e HCO₃⁻ alto","pH baixo e PaCO₂ alto","pH alto e PaCO₂ baixo"],a:1},
{Pergunta:"O que significa PaO₂ de 60 mmHg?",choices:["Normoxemia","Hipóxia leve","Hipóxia grave","Normotensão"],a:1},
{Pergunta:"A hipercapnia indica:",choices:["Baixa CO₂","Alta CO₂","Baixo O₂","Alcalose"],a:1},
{Pergunta:"A hipocapnia indica:",choices:["Baixa CO₂","Alta CO₂","Baixo O₂","Acidose"],a:0},
{Pergunta:"Uma gasometria com pH 7,30 e PaCO₂ 50 mmHg indica:",choices:["Acidose metabólica","Acidose respiratória","Alcalose respiratória","Alcalose metabólica"],a:1},
{Pergunta:"Uma gasometria com pH 7,50 e HCO₃⁻ 30 mEq/L indica:",choices:["Acidose metabólica","Acidose respiratória","Alcalose metabólica","Alcalose respiratória"],a:2},
{Pergunta:"O excesso de CO₂ no sangue é chamado de:",choices:["Hipocapnia","Hipercapnia","Hipóxia","Hiperventilação"],a:1},
{Pergunta:"A falta de CO₂ no sangue é chamada de:",choices:["Hipocapnia","Hipercapnia","Hipóxia","Acidose"],a:0},
{Pergunta:"O pH sanguíneo normal é mantido por:",choices:["Rins e pulmões","Fígado e baço","Coração e intestino","Sistema nervoso"],a:0},
{Pergunta:"A compensação respiratória em acidose metabólica ocorre por:",choices:["Aumento da ventilação para eliminar CO₂","Redução da ventilação para reter CO₂","Aumento da produção de HCO₃⁻","Redução do pH"],a:0},
{Pergunta:"A compensação renal em acidose respiratória ocorre por:",choices:["Aumento da excreção de H⁺ e retenção de HCO₃⁻","Redução da excreção de H⁺","Aumento do CO₂","Produção de hemoglobina"],a:0},
{Pergunta:"PaCO₂ normal é:",choices:["35–45 mmHg","25–35 mmHg","45–55 mmHg","55–65 mmHg"],a:0},
{Pergunta:"PaO₂ normal é:",choices:["50–60 mmHg","60–70 mmHg","80–100 mmHg","100–120 mmHg"],a:2},
{Pergunta:"HCO₃⁻ normal é:",choices:["18–22 mEq/L","22–26 mEq/L","26–30 mEq/L","30–35 mEq/L"],a:1},
{Pergunta:"Acidose respiratória crônica geralmente apresenta:",choices:["pH normal por compensação renal","pH baixo sem compensação","pH alto","pH normal por hiperventilação"],a:0},
{Pergunta:"Alcalose respiratória aguda é caracterizada por:",choices:["pH alto e PaCO₂ baixo","pH baixo e PaCO₂ alto","pH alto e HCO₃⁻ alto","pH baixo e HCO₃⁻ baixo"],a:0},
{Pergunta:"O exame de gasometria arterial mede:",choices:["pH, PaCO₂, PaO₂, HCO₃⁻","Somente pH e HCO₃⁻","Pressão arterial sistólica e diastólica","Hemoglobina e hematócrito"],a:0},
{Pergunta:"Uma PaO₂ abaixo de 60 mmHg indica:",choices:["Normoxemia","Hipóxia","Hipercapnia","Alcalose"],a:1},
{Pergunta:"Uma PaCO₂ acima de 45 mmHg indica:",choices:["Hipocapnia","Hipercapnia","Hipóxia","Acidose metabólica"],a:1},
{Pergunta:"Na acidose metabólica, o HCO₃⁻ está:",choices:["Normal","Baixo","Alto","Indefinido"],a:1},
{Pergunta:"Na alcalose metabólica, o HCO₃⁻ está:",choices:["Normal","Baixo","Alto","Indefinido"],a:2},
{Pergunta:"Qual a relação entre pH e H⁺?",choices:["pH aumenta quando [H⁺] aumenta","pH diminui quando [H⁺] aumenta","pH não depende de [H⁺]","pH = [H⁺]"],a:1},
{Pergunta:"O que significa uma PaCO₂ de 55 mmHg?",choices:["Hipocapnia","Hipercapnia","Hipóxia","Normocapnia"],a:1},
{Pergunta:"O que indica pH 7,48, PaCO₂ 30 mmHg?",choices:["Acidose respiratória","Alcalose respiratória","Acidose metabólica","Alcalose metabólica"],a:1},
{Pergunta:"O que indica pH 7,30, HCO₃⁻ 18 mEq/L?",choices:["Acidose metabólica","Acidose respiratória","Alcalose metabólica","Alcalose respiratória"],a:0},
{Pergunta:"O corpo mantém o pH sanguíneo:",choices:["Totalmente constante sem variações","Entre 7,35 e 7,45","Acima de 7,50","Abaixo de 7,20"],a:1}
]
};

let temaEscolhido = "", quantidadePerguntas = 0, tempoPergunta = 0;
let perguntasSelecionadas = [], indice = 0, pontos = 0, temporizador;
let somLigado = true;

document.getElementById("somToggle").onclick = () => {
    somLigado = !somLigado;
    document.getElementById("somToggle").textContent = somLigado ? "🔊 Som Ligado" : "🔇 Som Desligado";
};

document.getElementById("iniciar").onclick = iniciarQuiz;

function iniciarQuiz() {
    const tema = document.querySelector('input[name="tema"]:checked');
    const qtd = document.querySelector('input[name="quantidade"]:checked');
    const tempo = document.querySelector('input[name="tempo"]:checked');

    if (!tema || !qtd || !tempo) {
        alert("Selecione todas as opções antes de iniciar!");
        return;
    }

    temaEscolhido = tema.value;
    quantidadePerguntas = parseInt(qtd.value);
    tempoPergunta = parseInt(tempo.value);

    perguntasSelecionadas = embaralhar(perguntas[temaEscolhido]).slice(0, quantidadePerguntas);
    document.getElementById("inicio").style.display = "none";
    document.getElementById("quiz").style.display = "block";
    indice = 0;
    pontos = 0;
    mostrarPergunta();
}

function mostrarPergunta() {
    if (indice >= perguntasSelecionadas.length) return mostrarResultado();

    const atual = perguntasSelecionadas[indice];
    document.getElementById("pergunta").textContent = atual.Pergunta;
    const opcoesDiv = document.getElementById("opcoes");
    opcoesDiv.innerHTML = "";

    atual.choices.forEach((op, i) => {
        const botao = document.createElement("button");
        botao.textContent = op;
        botao.onclick = () => verificarResposta(i, atual.a);
        opcoesDiv.appendChild(botao);
    });

    if (tempoPergunta > 0) iniciarCronometro();
    else document.getElementById("contador").textContent = "";
}

function verificarResposta(opcao, correta) {
    const botoes = document.querySelectorAll("#opcoes button");
    botoes.forEach(btn => btn.disabled = true);

    if (opcao === correta) {
        pontos++;
        if (somLigado) document.getElementById("somAcerto").play();
        botoes[opcao].style.backgroundColor = "#4CAF50";
    } else {
        if (somLigado) document.getElementById("somErro").play();
        botoes[opcao].style.backgroundColor = "#f44336";
        botoes[correta].style.backgroundColor = "#4CAF50";
    }

    clearInterval(temporizador);
    setTimeout(() => {
        indice++;
        mostrarPergunta();
    }, 1500);
}

function iniciarCronometro() {
    let tempoRestante = tempoPergunta;
    const contador = document.getElementById("contador");
    contador.textContent = "⏱️ " + tempoRestante + "s";

    temporizador = setInterval(() => {
        tempoRestante--;
        contador.textContent = "⏱️ " + tempoRestante + "s";
        if (tempoRestante <= 0) {
            clearInterval(temporizador);
            indice++;
            mostrarPergunta();
        }
    }, 1000);
}

function mostrarResultado() {
    document.getElementById("quiz").style.display = "none";
    document.getElementById("resultado").style.display = "block";
    document.getElementById("pontuacao").textContent = `Você acertou ${pontos} de ${quantidadePerguntas} perguntas!`;
}

function reiniciar() {
    indice = 0;
    pontos = 0;
    document.getElementById("resultado").style.display = "none";
    document.getElementById("inicio").style.display = "block";
}

function embaralhar(array) {
    return array.sort(() => Math.random() - 0.5);
}
