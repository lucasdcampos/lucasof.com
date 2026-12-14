import type { Project } from './projects';

/** Portuguese text for each project. Anything left out keeps the English version. */
export type ProjectTranslation = Partial<
  Pick<Project, 'date' | 'summary' | 'description' | 'details' | 'features'>
> & {
  codeCaption?: string;
  imageAlt?: string;
  /** Link labels, by the English label. */
  linkLabels?: Record<string, string>;
};

export const linkLabelsPt: Record<string, string> = {
  Website: 'Site',
  'API docs': 'Documentação da API',
  'Play it': 'Jogar',
};

export const projectsPt: Record<string, ProjectTranslation> = {
  'alfred-space': {
    date: 'Desde mar 2025',
    summary: 'Principal desenvolvedor da API de pagamentos com cripto',
    description:
      'Principal desenvolvedor do Alfred Space, uma plataforma de pagamentos e swap com cripto: entra USDT, sai real por PIX. Projetei e construí a API pública, da arquitetura à produção.',
    details: [
      'O Alfred Space recebe um depósito em um ativo e entrega outro no destino que você escolher, como USDT na Tron entrando e reais por PIX saindo.',
      'Entrei em março de 2025, dando suporte ao sistema legado. Em novembro de 2026, comecei a trabalhar na API pública, e dessa vez não havia código para herdar: planejei a arquitetura, fiz o primeiro commit, escrevi a documentação e coloquei em produção.',
      'Com a API, outras empresas podem construir em cima do Alfred. Uma integração cria uma transação, envia o depósito para o endereço que recebe de volta e acompanha o status por webhook até o pagamento ser entregue.',
    ],
    features: [
      'Cotações e limites para cada par de ativos',
      'Requisições idempotentes, para que uma nova tentativa nunca crie um segundo pagamento',
      'Taxas e splits configurados para cada conta',
      'Webhooks assinados a cada mudança de status',
      'Documentação pública com guias e referência OpenAPI',
    ],
    imageAlt: 'Documentação da API do Alfred, com a introdução e a lista de endpoints',
  },
  ignite: {
    date: 'Desde nov 2026',
    summary: 'Cliente open source de Remote Play para PS5',
    description:
      'Jogue seu PS5 de um computador com Windows ou Linux, em casa ou fora, com controle total sobre a qualidade do stream, HDR e o háptico do DualSense.',
    details: [
      'O Ignite é um cliente open source de Remote Play para o PlayStation 5. É tão simples quanto o app oficial (entre e jogue), mas te dá controle real sobre a qualidade do stream.',
      'Depois que você entra na PlayStation Network, os consoles da sua conta aparecem sozinhos, em casa ou de outra rede, sem VPN nem portas abertas no roteador.',
      'O protocolo do Remote Play está documentado no repositório, e o cliente foi escrito a partir dessa documentação.',
    ],
    features: [
      '360p a 1080p em 30 ou 60 fps, com H.264, HEVC ou HDR, até 100 Mbps',
      'Decodificação de vídeo por hardware no Windows e no Linux',
      'Háptico e gatilhos adaptáveis do DualSense, além de outros controles e do teclado',
      'Movimento suave no Windows: quadros gerados na GPU, até 120 fps',
      'Compartilhamento de console, para um amigo jogar no seu console pelo seu computador',
    ],
    imageAlt: 'Tela inicial do Ignite, com uma lista de consoles PS5 prontos para jogar',
  },
  libra: {
    date: 'Desde 2024',
    summary: 'Linguagem de programação em português',
    description:
      'Uma linguagem de programação escrita inteiramente em português, para que iniciantes aprendam a programar sem saber inglês. Ela roda até no navegador.',
    details: [
      'Libra é uma linguagem interpretada com toda a sintaxe em português. Ela foi criada para ensinar programação para quem fala português, sem a barreira do inglês, e também serve para pequenas automações.',
      'Escrevi o interpretador em C#, do tokenizador e do parser à biblioteca padrão. O mesmo interpretador é compilado para WebAssembly, então você pode experimentar a linguagem no site sem instalar nada.',
    ],
    features: [
      'Funções, classes, módulos, tratamento de erros e tipos opcionais',
      'Biblioteca padrão com matemática, arrays, arquivos, HTTP, JSON e tempo',
      'Modo interativo (REPL) e ferramenta de linha de comando',
      'Playground que roda no navegador',
      'Extensão para VS Code e documentação completa em português',
    ],
    codeCaption: 'O loop principal de um jogo de adivinhar o número:',
    imageAlt: 'O playground da Libra no navegador, com um programa de bubble sort e sua saída',
  },
  spot: {
    date: 'Desde 2023',
    summary: 'Game engine 2D e 3D',
    description:
      'Uma game engine 2D e 3D com editor próprio, física, scripting e multiplayer. Começou em C# e hoje é escrita em C++.',
    details: [
      'Spot é uma game engine para Windows, macOS e Linux. A primeira versão, de 2023, foi escrita em C#. A atual foi escrita do zero em C++20.',
      'Antes de tudo, ela é uma biblioteca, feita de módulos que podem ser usados separadamente. Você pode escrever seu próprio loop e pegar só o que precisa, construir uma aplicação em código ou fazer um jogo inteiro com cenas e scripts em Luau, sem nenhum C++.',
      'O editor e as ferramentas de linha de comando são construídos sobre a mesma API pública de qualquer jogo.',
    ],
    features: [
      'Editor com desfazer, modo de jogo e recarregamento do código do jogo',
      'Renderização 3D com terreno, céu, nuvens, clima e pós-processamento',
      'Física 2D, tilemaps, animação de sprites e câmeras pixel-perfect',
      'Scripting em Luau',
      'Multiplayer e chat de voz',
      'Uma ferramenta de linha de comando para criar, rodar e exportar jogos',
    ],
    imageAlt: 'O editor da Spot, com uma cena 3D de um palácio, o profiler e as propriedades de uma luz',
  },
  ancora: {
    date: 'Mai 2026',
    summary: 'Deploys self-hosted',
    description:
      'Faça deploy dos seus apps no seu próprio servidor com um git push. O Ancora compila e roda tudo, e mostra logs, CPU e memória em um só painel.',
    details: [
      'O Ancora é uma plataforma de deploy que você mesmo hospeda. Você cadastra seus repositórios Git e ele os observa: quando há novos commits, ele compila e faz o deploy do serviço de novo.',
      'Tudo é gerenciado por um painel web. O frontend é empacotado dentro do binário Go, então instalar significa rodar um único arquivo.',
    ],
    features: [
      'Builds e deploys automáticos a cada novo commit',
      'Uso de CPU e memória em tempo real para cada serviço',
      'Logs de build e de execução no painel',
      'Encontra uma porta livre para cada serviço',
      'Segredos criptografados em repouso com AES-256-GCM',
    ],
    imageAlt: 'Painel do Ancora com dois serviços online e seu uso de CPU e memória',
  },
  battleship: {
    date: 'Nov 2025',
    summary: 'Batalha naval online com cartas de poder',
    description:
      'Batalha naval online com um diferencial: cartas de poder que mudam como você atira, uma loja, skins de navios, níveis de jogador e salas privadas.',
    details: [
      'É o jogo clássico para dois jogadores online, com novas mecânicas por cima. Antes de cada partida, você escolhe até três cartas da sua coleção, e cada uma te dá um tiro especial para usar no momento certo.',
      'Fora das partidas há uma loja, onde você gasta moedas em novas cartas e cosméticos, e um perfil que guarda suas vitórias, derrotas e nível.',
    ],
    features: [
      'Nove cartas de poder: tiros em cruz, em linha ou em quadrado, um acerto aleatório em um navio inimigo e uma que afunda qualquer navio que tocar',
      'Skins pirata, espacial e submarina para cada tipo de navio',
      'Personalização do perfil, com ícones para colecionar e suas próprias cores para a interface',
      'Experiência, níveis e estatísticas das partidas',
      'Salas públicas, ou privadas com senha',
      'Turnos com tempo',
    ],
    imageAlt: 'Uma partida de Batalha Naval, com os dois tabuleiros, os navios restantes de cada lado e duas cartas de poder',
  },
  aya: {
    date: 'Abr 2026',
    summary: 'Engine de xadrez',
    description:
      'Uma engine de xadrez que encontra seus próprios lances. Jogue contra ela em qualquer programa de xadrez UCI, ou na interface que vem junto.',
    details: [
      'Aya é uma engine de xadrez: um programa que recebe uma posição e decide o melhor lance. Escrevi tudo, do tabuleiro e das regras até a busca.',
      'Para escolher um lance, ela olha vários lances à frente com poda alfa-beta, verificando primeiro as capturas mais promissoras para poder pular a maioria das linhas ruins. Cada posição é avaliada pelo material e pela posição das peças, com pesos que mudam aos poucos da abertura para o final.',
    ],
    features: [
      'Todas as regras, com roque, en passant, promoção e empate por repetição',
      'Livro de aberturas',
      'Protocolo UCI, para funcionar com programas como Arena e Cute Chess',
      'Interface em Python para jogar contra ela',
      'Testes automatizados para as regras e a busca',
    ],
    imageAlt: 'Uma partida na interface da Aya, com a avaliação e o histórico de lances ao lado do tabuleiro',
  },
  'cold-race': {
    date: '2021 a 2022',
    summary: 'Plataforma em pixel art feito na Unity',
    description:
      'Um jogo de plataforma em pixel art sobre um pinguim na neve. É um remake na Unity de um jogo que fiz em 2017, e um dos projetos que me ensinaram a programar.',
    details: [
      'Cold Race é o remake de um jogo que fiz em 2017 com o Construct 2. Eu o refiz na Unity com C#, e ele é um dos projetos que me ensinaram a programar.',
      'Você joga como um pinguim e atravessa fases nevadas cheias de espinhos dando dash, escalando e pulando entre paredes.',
      'O movimento tem os pequenos detalhes que fazem um jogo de plataforma ser gostoso: um tempinho para pular depois de sair de uma borda, pulos que contam logo antes de você aterrissar, partículas e tremor de câmera.',
      'O plano era publicar na Steam um dia. Isso não aconteceu, mas a demo tem um tutorial, algumas fases e um segundo mapa que eu tinha começado a construir.',
    ],
    features: [
      'Dash em qualquer direção, deslizar, escalar e pular nas paredes',
      'Itens que devolvem o dash no ar, e super pulos',
      'Checkpoints, diálogos e bolos colecionáveis',
      'Suporte a controle e status no Discord',
    ],
    imageAlt: 'O pinguim do Cold Race em uma plataforma nevada, com montanhas à noite ao fundo',
  },
  svm: {
    date: 'Nov 2024',
    summary: 'Máquina virtual simples',
    description:
      'Uma pequena máquina virtual com seu próprio conjunto de instruções, que escrevi para aprender C e como as linguagens funcionam por baixo dos panos.',
    details: [
      'SVM significa Simple Virtual Machine. É uma pequena máquina baseada em pilha que fiz como um experimento divertido, para aprender mais sobre C e sobre como máquinas virtuais funcionam.',
      'Um programa é uma lista de números. Cada instrução empilha, desempilha ou combina valores na pilha, ou salta para outra parte do programa, o que é suficiente para escrever loops e condições.',
    ],
    features: ['Aritmética de inteiros', 'Saltos e saltos condicionais', 'Impressão de números e caracteres'],
    imageAlt: 'Código de um programa SVM que imprime o alfabeto, e sua saída no terminal',
  },
  'solar-system': {
    date: 'Nov 2024',
    summary: 'Simulação de gravidade',
    description:
      'Uma simulação do Sol e dos oito planetas, onde as órbitas surgem da lei da gravitação de Newton em vez de serem desenhadas.',
    details: [
      'As órbitas desta simulação não são desenhadas antes: elas surgem da física. Cada planeta começa com sua massa, distância e velocidade reais, e a gravidade faz o resto.',
      'Cada corpo atrai todos os outros segundo a lei da gravitação de Newton. A cada quadro, o programa soma essas forças, atualiza as velocidades e posições e avança um dia.',
    ],
    features: ['O Sol e os oito planetas', 'Zoom dos planetas internos até Netuno'],
    imageAlt: 'O Sol e os quatro planetas internos na simulação',
  },
  blackjack: {
    date: 'Out 2024',
    summary: 'Jogo de cartas no navegador',
    description:
      'Blackjack contra o dealer, direto no navegador, com animações e sons. Feito com JavaScript puro, sem nenhum framework.',
    details: [
      'Você começa com duas cartas e escolhe pedir ou parar, tentando chegar o mais perto possível de 21 sem passar. Depois é a vez do dealer, que compra até chegar a pelo menos 17.',
      'É feito com HTML, CSS e JavaScript puros, e você pode jogar no site.',
    ],
    features: [
      'Baralho completo, embaralhado a cada partida',
      'Ases que valem 11 ou 1, o que for melhor para a mão',
      'Animações das cartas e efeitos sonoros',
    ],
    imageAlt: 'Uma partida de Blackjack, com as cartas do dealer e do jogador',
  },
  'pokemon-terminal': {
    date: 'Out 2024',
    summary: 'Batalhas em texto no terminal',
    description:
      'Um jogo de batalha feito por fã, jogado com comandos de texto: enfrente Pokémon selvagens aleatórios no terminal, enfraqueça-os e tente capturá-los.',
    details: [
      'É um pequeno projeto de fã em Java, jogado inteiramente com comandos de texto no terminal.',
      'Você começa com dois Pokémon aleatórios e enfrenta os selvagens, com atributos carregados de um arquivo de Pokédex. Quanto menor a vida do oponente, maior a chance de capturá-lo, e os que você captura entram para o seu time.',
    ],
    features: ['Atacar, fugir ou capturar em cada batalha', 'Pokédex com os atributos de cada Pokémon'],
    imageAlt: 'Uma batalha no terminal, onde um Ribombee selvagem é atacado e depois capturado',
  },
  'lucasof-com': {
    date: 'Desde 2025',
    summary: 'Este site',
    description:
      'O site em que você está: meu blog e portfólio, com posts em Markdown e uma foto e um calendário de atividade que vêm direto do GitHub.',
    details: [
      'Este é o meu blog e portfólio, e o meu cantinho na internet. Os posts são arquivos Markdown no repositório, então publicar um é só um commit.',
      'A foto da página inicial e o calendário de contribuições vêm do meu perfil do GitHub, então se mantêm atualizados sozinhos.',
    ],
    features: [
      'Temas claro e escuro',
      'Versões em português e inglês',
      'Um link para compartilhar cada projeto',
      'Algo escondido na página 404',
    ],
    imageAlt: 'Página inicial deste site',
  },
};
