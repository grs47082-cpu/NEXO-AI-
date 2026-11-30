// Conteúdo transcrito do "Guia de Saúde: Sabor que Cuida"
// Projeto de Extensão Entre o rio e a saúde — PIEPE III | Medicina — Afya Porto Velho

window.GUIA = {
  autores: [
    "Andressa de Sousa Aguiar Coimbra Ribeiro",
    "Antonielly Carreiro de Oliveira",
    "Camilla Silva Trindade",
    "Edilene Mendes da Silva",
    "Heshilley do Carmo Bezerra",
    "Lucas Rafael de Melo Ferreira",
    "Madeleine Stefany Santos Carneiro",
    "Margarethath de Sousa Santos",
    "Fabian Carolyna Cordeiro Onofre",
    "Raphael Papafanurakis Pacheco Pereira",
    "Thiago Araújo Holanda Cavalcante",
    "Thiago Rodrigues da Silva"
  ],
  orientador: "Dr. Felipe Sant'Anna Cavalcante",

  riscos: [
    { icone: "🧂", titulo: "Muito sal e açúcar", texto: "Aumentam a pressão arterial e o risco de diabetes.", cor: "red" },
    { icone: "🛋️", titulo: "Pouca atividade física", texto: "Sedentarismo facilita o ganho de peso e desregula o organismo.", cor: "orange" },
    { icone: "⚖️", titulo: "Sobrepeso", texto: "O excesso de peso aumenta o risco de hipertensão e diabetes.", cor: "blue" },
    { icone: "🚭", titulo: "Álcool e tabaco", texto: "Prejudicam o coração, os vasos sanguíneos e o pâncreas.", cor: "red" },
    { icone: "🤯", titulo: "Estresse", texto: "O estresse frequente pode elevar a pressão arterial e dificultar o controle do açúcar no sangue.", cor: "orange" },
    { icone: "👨‍👩‍👧", titulo: "Histórico familiar", texto: "Ter parentes próximos com hipertensão ou diabetes aumenta o seu risco.", cor: "blue" }
  ],

  habitos: [
    { icone: "🥗", titulo: "Alimentação saudável", texto: "Prefira alimentos naturais e regionais." },
    { icone: "🏃", titulo: "Movimento", texto: "Pratique atividades físicas no seu dia a dia." },
    { icone: "🩺", titulo: "Acompanhamento", texto: "Faça seus exames regularmente." },
    { icone: "💚", titulo: "Autocuidado", texto: "Cuide de você hoje para um futuro melhor." }
  ],

  receitas: [
    {
      id: "suco", foto: "img/equipe/babi.webp", salva: "casca de 1 abacaxi", pagina: 6, img: "img/suco.webp", tipo: "bebida",
      nome: "Suco de casca de abacaxi",
      sub: "Refrescante, econômico e com reaproveitamento",
      quem: "Babi", fala: "Hoje vou te ensinar uma receita simples, saudável e que aproveita o que muitas vezes vai para o lixo!",
      selos: ["Rende 5 copos", "≈ 18 kcal por copo (200 ml)", "Sem açúcar adicionado"],
      ingredientes: ["Casca de 1 abacaxi bem lavada", "1 litro de água gelada", "Gelo a gosto", "Opcional: hortelã ou suco de ½ limão"],
      passos: [
        ["Lave bem", "Higienize bem a casca do abacaxi."],
        ["Corte a casca", "Corte em pedaços menores."],
        ["Bata com água", "Coloque a casca e a água no liquidificador e bata bem."],
        ["Coe e sirva", "Coe, adicione gelo e, se quiser, hortelã ou limão. Sirva em seguida!"]
      ],
      has: [
        ["Rico em potássio", "Ajuda a equilibrar o sódio no organismo, favorecendo a redução da pressão arterial."],
        ["Efeito diurético natural", "Estimula a eliminação de líquidos, evitando o acúmulo de sódio e diminuindo a pressão nas artérias."],
        ["Rico em antioxidantes", "Ajuda a proteger os vasos sanguíneos e melhora a saúde cardiovascular."]
      ],
      diabetes: [
        ["Ajuda a regular a glicemia", "As fibras da casca retardam a absorção de açúcares, evitando picos de glicose no sangue."],
        ["Rico em fibras", "Aumenta a sensação de saciedade e melhora o funcionamento intestinal."],
        ["Ação antioxidante", "Combate o estresse oxidativo, que está associado à resistência à insulina e às complicações do diabetes."]
      ],
      dica: "A casca que iria para o lixo vira uma bebida refrescante: reaproveitamento e menos desperdício."
    },
    {
      id: "abobora", foto: "img/equipe/thiago.webp", salva: "casca de 500 g de abóbora", pagina: 8, img: "img/abobora.webp", tipo: "prato",
      nome: "Creme de abóbora com casca e feijão",
      sub: "Nutritivo, regional e com reaproveitamento",
      quem: "Thiago", fala: "Hoje vou ensinar uma receita nutritiva e regional!",
      selos: ["Sabor regional", "Pouco sal", "Casca aproveitada"],
      ingredientes: ["500 g de abóbora bem higienizada com casca", "1 xícara de feijão cozido", "½ cebola", "1 dente de alho", "Coentro a gosto", "Água", "Pouco sal"],
      passos: [
        ["Cozinhe a abóbora", "Cozinhe a abóbora com a casca até ficar macia."],
        ["Bata com o feijão", "Amasse ou bata parte da abóbora com o feijão e um pouco de água."],
        ["Tempere", "Volte à panela e tempere com alho, cebola e coentro."],
        ["Finalize e sirva", "Ajuste o sal e sirva quente."]
      ],
      has: [
        ["Ajuda na HAS", "É uma preparação caseira com pouco sal."],
        ["Abóbora e feijão", "Fornecem fibras e potássio, importantes dentro de uma dieta equilibrada."]
      ],
      diabetes: [
        ["As fibras ajudam", "A aumentar a saciedade e no melhor controle da glicemia."],
        ["Refeição nutritiva e regional", "Pode fazer parte de uma alimentação mais saudável."],
        ["Reaproveita a casca", "Evita o desperdício e aumenta o aproveitamento do alimento."]
      ],
      dica: "Não é necessário descascar a abóbora. A casca bem higienizada pode ser cozida junto com a polpa — é nutritiva e dá ainda mais sabor ao creme!"
    },
    {
      id: "farofa", foto: "img/equipe/stefany.webp", salva: "cascas de 4 bananas-da-terra", pagina: 10, img: "img/farofa.webp", tipo: "prato",
      nome: "Farofa de casca de banana-da-terra",
      sub: "Simples, regional e com reaproveitamento",
      quem: "Stefany", fala: "Hoje vou ensinar uma receita prática e saudável!",
      selos: ["Receita regional", "Mais fibras", "Alimentação caseira"],
      ingredientes: ["Cascas de 4 bananas-da-terra bem higienizadas", "1 xícara de farinha de mandioca", "½ cebola picada", "1 dente de alho", "Coentro e cebolinha a gosto", "1 colher de sopa de óleo", "Pouco sal"],
      passos: [
        ["Cozinhe as cascas", "Cozinhe as cascas até ficarem macias."],
        ["Escorra e pique", "Escorra e pique bem as cascas."],
        ["Refogue", "Refogue a cebola e o alho, depois acrescente as cascas e o cheiro-verde."],
        ["Finalize", "Finalize com a farinha de mandioca e misture. Sirva em seguida."]
      ],
      has: [
        ["Pouco sal", "Quando preparada com pouco sal, ajuda a reduzir o excesso de sódio na alimentação."],
        ["Menos desperdício", "Reaproveitar a casca valoriza o alimento e fortalece hábitos mais sustentáveis."]
      ],
      diabetes: [
        ["Mais fibras", "A casca da banana-da-terra contribui com fibras, que ajudam na saciedade e no funcionamento intestinal."],
        ["Melhor controle da glicemia", "As fibras ajudam a desacelerar a absorção dos carboidratos quando a receita faz parte de uma refeição equilibrada."],
        ["Energia com equilíbrio", "Pode compor refeições caseiras quando consumida em porções adequadas."]
      ],
      dica: "Ao consumir ou utilizar a polpa da banana em outra preparação, reserve as cascas limpas para fazer a farofa no mesmo dia."
    },
    {
      id: "chips", foto: "img/equipe/heshilley.webp", salva: "cascas de 4 batatas", pagina: 12, img: "img/chips.webp", tipo: "lanche",
      nome: "Chips de casca de batata",
      sub: "Crocante, simples e com reaproveitamento",
      quem: "Heshilley", fala: "Hoje vou ensinar uma receita prática, crocante e com reaproveitamento!",
      selos: ["Lanche crocante", "Pouco óleo", "Forno a 200 °C"],
      ingredientes: ["Cascas de 4 batatas", "1 colher (chá) de óleo", "Sal a gosto", "Orégano a gosto"],
      passos: [
        ["Lave bem as batatas", "Lave muito bem as batatas antes de descascá-las."],
        ["Retire e seque as cascas", "Retire as cascas e seque-as bem."],
        ["Tempere", "Misture as cascas com óleo, sal e orégano."],
        ["Espalhe na assadeira", "Espalhe as cascas em uma assadeira."],
        ["Asse", "Asse a 200 °C até ficarem crocantes."]
      ],
      has: [
        ["Pouco óleo", "Quando preparado com pequena quantidade de óleo, é uma opção mais leve."],
        ["Menos sódio", "Usando pouco sal, ajuda a reduzir o excesso de sódio na alimentação."],
        ["Lanche caseiro", "Pode substituir opções ultraprocessadas e muito salgadas."]
      ],
      diabetes: [
        ["Melhor rotina alimentar", "Combinado com hábitos saudáveis, pode fazer parte de uma alimentação equilibrada."],
        ["Mais aproveitamento", "Reaproveitar as cascas evita desperdício e valoriza o alimento."],
        ["Importante", "Para quem tem HAS, o ideal é consumir com moderação e manter acompanhamento profissional."]
      ],
      dica: "Ao preparar batatas para outra receita, aproveite as cascas bem higienizadas para fazer chips no mesmo dia."
    },
    {
      id: "omelete", foto: "img/equipe/antonielly.webp", salva: "talos de couve e cheiro-verde", pagina: 14, img: "img/omelete.webp", tipo: "prato",
      nome: "Omelete de talos de couve e cheiro-verde",
      sub: "Prático, nutritivo e com reaproveitamento",
      quem: "Antonielly", fala: "Hoje vou ensinar uma receita prática e nutritiva!",
      selos: ["Proteína e saciedade", "Mais nutrição", "Receita caseira"],
      ingredientes: ["4 ovos", "Talos de couve bem picados", "Talos de coentro e cebolinha picados", "½ cebola", "1 dente de alho", "1 tomate", "Pouco sal"],
      passos: [
        ["Pique os talos", "Lave bem e pique os talos de couve, coentro e cebolinha."],
        ["Refogue", "Refogue rapidamente os talos com alho e cebola."],
        ["Acrescente", "Junte o tomate e depois os ovos batidos."],
        ["Cozinhe e sirva", "Cozinhe dos dois lados e sirva em seguida."]
      ],
      has: [
        ["Pouco sal", "Quando preparada com pouco sal, ajuda a reduzir o excesso de sódio na alimentação."],
        ["Receita caseira", "Pode substituir alimentos ultraprocessados e muito salgados."],
        ["Mais fibras e nutrientes", "Os talos de couve, o cheiro-verde e o tomate contribuem para uma alimentação mais equilibrada."]
      ],
      diabetes: [
        ["Proteína e saciedade", "Os ovos ajudam na saciedade e podem contribuir para refeições mais completas."],
        ["Melhor controle da glicemia", "Por ser uma preparação caseira, com vegetais e sem excesso de açúcar, pode fazer parte de uma alimentação equilibrada para o diabetes."],
        ["Importante", "Para HAS e diabetes, o ideal é consumir com moderação e manter acompanhamento com profissionais de saúde."]
      ],
      dica: "Quando utilizar as folhas da couve e do cheiro-verde em outras refeições, reserve os talos, lave bem e pique para usar em omeletes, sopas e refogados."
    },
    {
      id: "pao", foto: "img/equipe/lucas.webp", salva: "cascas de 6 bananas", pagina: 16, img: "img/pao.webp", tipo: "forno",
      nome: "Pão de casca de banana",
      sub: "Caseiro, nutritivo e com reaproveitamento",
      quem: "Lucas", fala: "Hoje vou ensinar uma receita prática e nutritiva!",
      selos: ["Farinha integral", "Mais fibras", "Pouco sal"],
      ingredientes: ["6 bananas com casca", "3 xícaras de farinha de trigo integral", "1 ovo", "1 xícara de água", "½ xícara de óleo", "1 colher de sopa de açúcar mascavo", "1 pitada de sal", "1 colher de sopa de fermento fresco"],
      passos: [
        ["Descasque e reserve", "Descasque as bananas. Reserve as cascas e corte a banana em rodelas."],
        ["Bata no liquidificador", "Bata as cascas, a água, o ovo e o óleo até formar uma mistura homogênea."],
        ["Misture a massa", "Misture essa massa com a farinha, o açúcar e o sal. Adicione o fermento e mexa novamente."],
        ["Finalize e asse", "Adicione as rodelas de banana, coloque em uma forma untada e asse até ficar dourado e macio."]
      ],
      has: [
        ["Mais fibras", "Ajuda na saciedade e favorece escolhas mais equilibradas."],
        ["Pouco sal", "A receita usa apenas uma pequena quantidade de sal."],
        ["Menos ultraprocessados", "Pode substituir lanches industrializados."],
        ["Uso consciente", "Quando consumido com moderação, pode fazer parte de uma alimentação mais saudável."]
      ],
      diabetes: [
        ["Fibras da casca e da farinha integral", "Ajudam a diminuir picos de glicemia."],
        ["Mais saciedade", "Pode auxiliar no controle do apetite."],
        ["Melhor qualidade nutricional", "Opção caseira para variar os lanches."],
        ["Atenção à porção", "Deve ser consumido com moderação e orientação profissional."]
      ],
      dica: "Ao usar a polpa da banana, aproveite as cascas bem higienizadas nesta receita, reduzindo o desperdício e valorizando o alimento."
    },
    {
      id: "vinagrete", foto: "img/equipe/fabian.webp", salva: "2 xícaras de entrecasca de melancia", pagina: 18, img: "img/vinagrete.webp", tipo: "prato",
      nome: "Vinagrete de entrecasca de melancia",
      sub: "Refrescante, leve e com reaproveitamento",
      quem: "Fabian", fala: "Hoje vou ensinar uma receita leve e refrescante com reaproveitamento.",
      selos: ["Parte branca da melancia", "Leve", "Mais frescor"],
      ingredientes: ["2 xícaras da parte branca da melancia", "1 tomate", "½ cebola", "Coentro a gosto", "Suco de 1 limão ou vinagre", "Pouco sal"],
      passos: [
        ["Retire a casca", "Retire a casca verde externa da melancia."],
        ["Corte em cubinhos", "Utilize a parte branca e corte em cubinhos pequenos."],
        ["Misture", "Misture com tomate, cebola, coentro e limão."],
        ["Ajuste e sirva", "Ajuste o sal e sirva fresco."]
      ],
      has: [
        ["Pouco sal", "Ajuda a reduzir o excesso de sódio na alimentação."],
        ["Receita leve e caseira", "Pode substituir acompanhamentos mais industrializados."],
        ["Vegetais e ervas frescas", "Contribuem para uma alimentação mais equilibrada."],
        ["Hidratação e leveza", "Por ser uma preparação fresca, combina com uma rotina alimentar mais saudável."]
      ],
      diabetes: [
        ["Baixa em calorias", "Pode ser uma opção leve para acompanhar as refeições."],
        ["Mais fibras e vegetais", "Ajuda na saciedade e no equilíbrio alimentar."],
        ["Sem açúcar adicionado", "Não contém ingredientes doces adicionados."],
        ["Porção equilibrada", "Pode fazer parte de uma alimentação saudável quando consumida com moderação."]
      ],
      dica: "Após consumir a parte vermelha da melancia, reserve a parte branca antes de descartar a casca externa."
    },
    {
      id: "refogado", foto: "img/equipe/raphael.webp", salva: "2 xícaras de entrecasca de melão", pagina: 20, img: "img/refogado.webp", tipo: "prato",
      nome: "Refogado de entrecasca de melão com maxixe",
      sub: "Caseiro, leve e com reaproveitamento",
      quem: "Raphael", fala: "Hoje vou te ensinar uma receita caseira com reaproveitamento.",
      selos: ["Parte clara do melão", "Sabor regional", "Pouco sal"],
      ingredientes: ["2 xícaras de entrecasca de melão picada", "3 maxixes", "½ cebola", "1 dente de alho", "1 tomate", "Coentro a gosto", "1 colher de chá de óleo", "Pouco sal"],
      passos: [
        ["Prepare o melão", "Retire a camada externa mais dura do melão e pique a parte clara."],
        ["Refogue os temperos", "Refogue cebola, alho e tomate com um pouco de óleo."],
        ["Junte o maxixe e a entrecasca", "Acrescente o maxixe e a entrecasca de melão e cozinhe até ficarem macios."],
        ["Finalize", "Finalize com coentro e sirva em seguida."]
      ],
      has: [
        ["Pouco sal", "Ajuda a reduzir o excesso de sódio na alimentação."],
        ["Receita caseira", "Pode substituir preparações mais industrializadas."],
        ["Vegetais e ervas frescas", "Contribuem para uma alimentação mais equilibrada."],
        ["Leve e com pouca gordura", "Combina com hábitos mais saudáveis."]
      ],
      diabetes: [
        ["Baixa em calorias", "Pode ser uma opção leve para acompanhar refeições."],
        ["Mais fibras e vegetais", "Ajudam na saciedade e no equilíbrio alimentar."],
        ["Sem açúcar adicionado", "Não contém ingredientes doces adicionados."],
        ["Porção equilibrada", "Pode fazer parte de uma alimentação saudável quando consumida com moderação."]
      ],
      dica: "Após consumir a polpa do melão, aproveite a parte branca e firme próxima à casca para preparar refogados, evitando que essa parte vá para o lixo."
    },
    {
      id: "carne", foto: "img/equipe/thiagor.webp", salva: "cascas de 5 bananas", pagina: 22, img: "img/carne.webp", tipo: "prato",
      nome: "Carne louca (refogado) de casca de banana",
      sub: "Saborosa, econômica e com reaproveitamento",
      quem: "Thiago", fala: "Hoje vou ensinar uma receita prática e saudável!",
      selos: ["Econômica", "Menos ultraprocessados", "Mais fibras"],
      ingredientes: ["Cascas de 5 bananas (preferencialmente verdes ou de vez), higienizadas e desfiadas com um garfo", "1 cebola média fatiada (100 g)", "2 dentes de alho picados (10 g)", "1 pimentão em tiras (100 g)", "200 ml de molho de tomate caseiro ou sem sal", "1 colher (sopa) de óleo (15 ml)", "Temperos: orégano e páprica"],
      passos: [
        ["Deixe de molho", "Deixe as cascas desfiadas de molho em água com gotas de limão por 15 min."],
        ["Refogue os temperos", "Refogue cebola, alho e pimentão no óleo."],
        ["Junte as cascas", "Adicione as cascas escorridas e os temperos. Refogue por 5 min."],
        ["Finalize com molho", "Adicione o molho de tomate, abaixe o fogo e cozinhe por 10 min."]
      ],
      has: [
        ["Pouco sal", "Ajuda a reduzir o excesso de sódio na alimentação."],
        ["Receita caseira", "Facilita o controle dos ingredientes e dos temperos."],
        ["Atenção", "Para quem tem hipertensão, o ideal é consumir com pouco sal e dentro de uma alimentação equilibrada."]
      ],
      diabetes: [
        ["Mais fibras", "Pode contribuir para maior saciedade e melhor equilíbrio alimentar."],
        ["Menos ultraprocessados", "Pode substituir preparos industrializados no dia a dia."]
      ],
      dica: "Após consumir a banana, aproveite as cascas bem higienizadas para esta receita, reduzindo o desperdício e valorizando o alimento."
    },
    {
      id: "bolo", foto: "img/equipe/andressa.webp", salva: "cascas de 4 bananas", pagina: 24, img: "img/bolo.webp", tipo: "forno",
      nome: "Bolo de casca de banana",
      sub: "Sem açúcar refinado · adoçado com mel",
      quem: "Andressa", fala: "Hoje vou ensinar uma receita prática e sustentável!",
      selos: ["Rende 8 porções", "Tempo: 45 min", "Adoçado com mel"],
      ingredientes: ["Cascas de 4 bananas", "3 ovos", "1 xícara de leite", "2 xícaras de farinha de trigo", "½ xícara de mel", "1 colher de sopa de fermento em pó", "1 colher de chá de canela"],
      passos: [
        ["Lave bem", "Lave muito bem as bananas antes de descascá-las."],
        ["Bata as cascas", "Bata as cascas com o leite no liquidificador."],
        ["Misture", "Em uma tigela, misture os ovos, o mel e a farinha."],
        ["Junte a mistura", "Acrescente a mistura das cascas e a canela."],
        ["Finalize a massa", "Por último, coloque o fermento em pó e misture."],
        ["Asse", "Despeje em uma forma untada e asse em forno preaquecido a 180 °C por aproximadamente 35 minutos."]
      ],
      has: [
        ["Menos ultraprocessados", "Por ser caseiro, ajuda a reduzir o consumo de produtos industrializados."],
        ["Pouco sódio", "A receita tem baixo teor de sal, favorecendo uma alimentação com mais controle."],
        ["Potássio da banana", "Contribui para o equilíbrio alimentar e pode ajudar no cuidado com a pressão."],
        ["Mais fibras", "A casca da banana aumenta a saciedade e contribui para uma rotina alimentar mais equilibrada."]
      ],
      diabetes: [
        ["Mais fibras", "Ajudam a retardar a absorção dos carboidratos."],
        ["Sem açúcar refinado", "A receita é adoçada com mel, mas deve ser consumida com moderação."],
        ["Melhor saciedade", "Pode ajudar a evitar excessos entre as refeições."],
        ["Importante", "Para quem tem diabetes ou hipertensão, o ideal é consumir em pequenas porções e manter acompanhamento profissional."]
      ],
      dica: "Ao usar a polpa da banana em outra preparação, reserve as cascas bem lavadas para esta receita."
    }
  ],

  oms: [
    { destaque: "150 a 300 min", texto: "por semana de atividade física aeróbica moderada." },
    { destaque: "2 dias", texto: "por semana, no mínimo, de exercícios de fortalecimento muscular." },
    { destaque: "Equilíbrio", texto: "Para idosos, atividades que trabalhem o equilíbrio também são recomendadas." },
    { destaque: "Qualquer movimento", texto: "Qualquer quantidade de movimento é melhor do que permanecer inativo." }
  ],

  antes: [
    "Escolha um local arejado, iluminado e sem objetos no caminho.",
    "Use roupa confortável e calçado firme.",
    "Tenha água por perto.",
    "Utilize uma cadeira firme, sem rodas, de preferência apoiada na parede.",
    "Faça os movimentos devagar e respeite seus limites.",
    "Não prenda a respiração durante os exercícios.",
    "Não é necessário sentir dor para obter benefícios.",
    "Se estiver começando, faça 1 série e aumente gradualmente."
  ],

  semana: [
    {
      dia: "Segunda", titulo: "Vamos colocar o corpo em movimento", pagina: 27,
      objetivo: "Estimular a circulação e melhorar o condicionamento.", tempo: "20 a 30 minutos",
      frase: "Movimento seguro ajuda na circulação, no condicionamento e no bem-estar.",
      ex: [
        ["Marcha leve no lugar", "3 minutos", "Caminhe sem sair do lugar, movimentando os braços suavemente."],
        ["Movimento dos ombros", "10 repetições", "Faça círculos com os ombros para trás e para a frente."],
        ["Movimento dos tornozelos", "10 vezes cada lado", "Apoie-se na cadeira e movimente um tornozelo de cada vez."],
        ["Caminhada dentro ou ao redor de casa", "10 a 15 minutos", "Mantenha um ritmo confortável. Você deve conseguir conversar enquanto caminha."],
        ["Passos para os lados", "3 séries de 10 passos", "Dê um passo para o lado e aproxime o outro pé."],
        ["Elevação dos joelhos", "3 séries de 10 repetições", "Segure no encosto da cadeira e eleve um joelho de cada vez."],
        ["Para finalizar", "2 minutos", "Caminhe lentamente por 2 minutos e respire com calma."]
      ]
    },
    {
      dia: "Terça", titulo: "Fortalecimento com cadeira", pagina: 28,
      objetivo: "Fortalecer pernas, braços e músculos utilizados nas atividades diárias.", tempo: "20 a 25 minutos",
      intervalo: "Descanse de 30 a 60 segundos entre os exercícios.",
      frase: "Fortalecer com segurança ajuda na autonomia, no equilíbrio e na qualidade de vida.",
      ex: [
        ["Sentar e levantar da cadeira", "3 séries de 10 repetições", "Sente-se próximo à borda da cadeira, mantenha os pés apoiados no chão e levante-se devagar. Use as mãos como apoio, se necessário."],
        ["Flexão de braços na parede", "3 séries de 10 repetições", "Apoie as mãos na parede, dobre os cotovelos e aproxime o corpo. Depois, empurre a parede e retorne."],
        ["Elevação dos calcanhares", "3 séries de 10 repetições", "Segure na cadeira, fique na ponta dos pés e retorne lentamente."],
        ["Fortalecimento dos braços com garrafas", "3 séries de 10 repetições", "Segure uma garrafa pequena cheia de água em cada mão, dobre os cotovelos e aproxime as garrafas dos ombros."],
        ["Extensão dos joelhos", "2 séries de 8 repetições", "Sentado, estique uma perna, retorne e repita com a outra."]
      ]
    },
    {
      dia: "Quarta", titulo: "Mobilidade e equilíbrio", pagina: 29,
      objetivo: "Melhorar a mobilidade das articulações, a postura e o equilíbrio.", tempo: "15 a 20 minutos",
      frase: "Movimentos suaves ajudam na mobilidade, na postura e no equilíbrio.",
      ex: [
        ["Alongamento dos braços", "20 segundos", "Eleve os braços até onde conseguir, sem provocar dor."],
        ["Inclinação lateral do tronco", "5 vezes cada lado", "Em pé ou sentado, deslize uma das mãos em direção ao joelho e retorne."],
        ["Giro suave do tronco", "5 vezes cada lado", "Sentado, cruze os braços sobre o peito e gire o corpo lentamente."],
        ["Equilíbrio com apoio", "3 vezes de 10 segundos", "Segure na cadeira e retire um dos pés do chão. Troque o lado."],
        ["Caminhada em linha", "5 passos para frente e 5 para trás", "Faça perto de uma parede ou cadeira. Se houver insegurança, faça com acompanhamento."],
        ["Alongamento da panturrilha", "20 segundos cada lado", "Apoie as mãos na parede, leve uma perna para trás e mantenha o calcanhar no chão."]
      ]
    },
    {
      dia: "Quinta", titulo: "Fortalecimento com itens de casa", pagina: 30,
      objetivo: "Fortalecer os músculos e facilitar as atividades do cotidiano.", tempo: "20 a 25 minutos",
      intervalo: "Descanse de 30 a 60 segundos entre os exercícios.",
      frase: "Mais mobilidade, mais autonomia, mais qualidade de vida.",
      ex: [
        ["Marcha no lugar", "3 minutos", "Comece em ritmo leve."],
        ["Sentar e levantar", "3 séries de 10 repetições", "Utilize uma cadeira firme."],
        ["Empurrar a parede", "3 séries de 10 repetições", "Realize a flexão de braços na parede."],
        ["Elevação lateral dos braços", "3 séries de 10 repetições", "Segure garrafas pequenas ou faça o movimento sem peso. Eleve os braços somente até a altura dos ombros."],
        ["Abrir a perna para o lado", "3 séries de 10 repetições", "Segure na cadeira, afaste uma perna lateralmente e retorne. Mantenha o tronco reto."],
        ["Elevação dos calcanhares", "3 séries de 10 repetições", "Suba na ponta dos pés e desça lentamente."]
      ]
    },
    {
      dia: "Sexta", titulo: "Circuito Sabor que Cuida", pagina: 31, circuito: true,
      objetivo: "Reunir os movimentos praticados durante a semana.", tempo: "20 a 30 minutos",
      intervalo: "Faça cada exercício por 30 segundos e descanse por 30 segundos antes de passar para o próximo.",
      frase: "Movimento regular ajuda na saúde, no bem-estar e em uma vida mais ativa.",
      ex: [
        ["Marcha no lugar", "30 segundos", "Comece em ritmo leve."],
        ["Sentar e levantar da cadeira", "30 segundos", "Utilize uma cadeira firme."],
        ["Flexão de braços na parede", "30 segundos", "Realize a flexão de braços na parede."],
        ["Passos para os lados", "30 segundos", "Dê um passo para o lado e aproxime o outro pé."],
        ["Elevação dos calcanhares", "30 segundos", "Suba na ponta dos pés e desça lentamente."],
        ["Exercícios para os braços com garrafas de água", "30 segundos", "Use garrafas pequenas com água e dobre os cotovelos, aproximando as garrafas dos ombros."]
      ],
      depois: ["Após o circuito, descanse 2 minutos.", "Caminhe devagar por dois minutos.", "Alongue braços e pernas suavemente.", "Respire de forma lenta.", "Beba água."]
    }
  ],

  beneficios: [
    { icone: "❤️", titulo: "Coração mais forte", texto: "Ajuda a controlar a pressão arterial, melhora a circulação e reduz o risco de doenças do coração." },
    { icone: "💪", titulo: "Músculos mais fortes", texto: "Aumenta a força e a resistência, facilitando as atividades do dia a dia." },
    { icone: "🦴", titulo: "Articulações mais saudáveis", texto: "Melhora a mobilidade, a postura e reduz dores, ajudando você a se mover com mais facilidade." },
    { icone: "⚖️", titulo: "Mais equilíbrio e autonomia", texto: "Previne quedas, melhora a coordenação e dá mais segurança para realizar suas atividades." },
    { icone: "🧠", titulo: "Saúde mental em dia", texto: "Reduz o estresse, a ansiedade e melhora o humor, o sono e a autoestima." },
    { icone: "🩸", titulo: "Controle da glicemia", texto: "Contribui para a prevenção e o controle do diabetes." },
    { icone: "🌿", titulo: "Ajuda no peso saudável", texto: "Favorece o equilíbrio do peso corporal e o bem-estar geral." },
    { icone: "🛡️", titulo: "Sistema imunológico mais forte", texto: "Ajuda o corpo a se defender melhor de doenças." }
  ]
};
