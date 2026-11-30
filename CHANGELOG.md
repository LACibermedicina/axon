# Changelog — axon

Formato: [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) · versionamento [SemVer](https://semver.org/lang/pt-BR/).

## [0.16.1-alpha] — 2026-11-30

Documentação completa reorganizada por tema e atualizada para a v0.16.

### Documentação
- **Manual do Usuário:** reorganizado em Começar, Navegar, Simular, Estudar o modelo, Interpretar e Referência, no lugar das seções por versão.
  - **Reescritos:** Primeiros passos (página inicial, escolha do contexto, idiomas), Carregamento (músculos e níveis em segundo plano, tempos medidos) e a Anatomia da tela (barra superior, chip do contexto, ícones da área de trabalho, painel de propriedades, minimapa).
  - **Novos capítulos:** O paciente simulado, Pontos, atlas e mapas, Assistente e diário de bordo, Análise e variações, Prova de conceito, História e o estudo.
  - **Acréscimos:** limite da força-duração em "O que os números autorizam"; perguntas sobre contexto, músculos e agulha sem corrente; termos novos no glossário; histórico resumido de versões.
- **Manual Técnico:**
  - **Mapa único dos 44 módulos do frontend**, no lugar das tabelas por versão.
  - **Novos capítulos:** Carregamento, com desempenho; Corpo do paciente e níveis; Atlas e referências; Interação, testes e diário; Contexto do usuário; Portal e feeds.
  - **API:** todas as rotas.
  - **Atualizados:** estrutura do repositório, testes (47), CI (`.env` vazio, Node 24), deploy com trava, segurança e acesso, roadmap e solução de problemas.
  - **Novas decisões de arquitetura (ADR 008–011).**
- O índice dos dois manuais foi refeito, e as âncoras e os módulos de linha do tempo e prova de conceito foram conferidos no navegador.

## [0.16.0-alpha] — 2026-11-29

Interface segmentada pelo contexto do usuário: profissão × procedimento.

### Adicionado
- **Escolha do contexto em dois passos (`profile.js`)**, que aparece na primeira visita, quando a carga termina:
  1. **Quem é você:** fisioterapeuta, médico(a), estudante ou físico(a).
  2. **Procedimento:** acupuntura e acupressão, eletroacupuntura, auriculoterapia e taVNS, TENS, estimulação medular e kHz, ultrassom focalizado, histotripsia ou todas as técnicas.
  - "Pular" abre a interface completa.
- **A interface se adapta ao contexto:**
  - **Profissão:** o dock e os ícones da área de trabalho mostram só as funções relacionadas, e o cartão de variações teciduais some para estudantes.
  - **Procedimento:** os botões de modalidade mostram só as do procedimento. A modalidade e o instrumento da bandeja passam a ser os do procedimento.
- **Painel "Seu contexto"** (no painel de propriedades), com os atalhos do contexto:
  - instrumento na bandeja, aba do atlas (mapa ou aurículo), cenário terapêutico em Variações, capítulo do livro;
  - atalhos da profissão: cartão do paciente e registro de testes; imagem e sistema nervoso central; prova de conceito e linha do tempo; análise do código e sensibilidade.
  - Avisos de premissa por procedimento. Exemplo: a agulha sem corrente é representada pela acupressão, e o bloqueio por kHz não é modelado.
- **Troca a qualquer momento:**
  - chip na barra superior (ex.: "🩺 Fisioterapeuta · TENS ▾");
  - opção "mostrar a interface completa".
  - O contexto fica guardado no navegador.
- **Link direto:** `simulador.html?perfil=fisio&proc=tens` entra no contexto. Só com `?perfil=` o simulador abre no passo do procedimento. A página inicial ganhou atalhos "Entrar pelo seu contexto".
- O contexto muda só o que aparece na tela: nenhum cálculo muda.

## [0.15.1-alpha] — 2026-11-29

Correção do deploy na VPS.

### Corrigido
- **Deploy recusado com "HTTP_PORT ocupada por outro serviço":**
  - Depois de um deploy interrompido, os contêineres do axon podiam ficar parados ou em remoção, ainda segurando a porta.
  - A checagem só reconhecia como do axon a porta de um contêiner em execução, ou uma porta que respondesse ao `/api/health`, e recusava o deploy.
  - Agora também reconhece a porta configurada em contêineres do axon em qualquer estado (`docker inspect`).
  - Portas de outros serviços continuam protegidas.

## [0.15.0-alpha] — 2026-11-29

Prova de conceito interativa, análise do código função por função, linha do tempo histórica conferida, documentação do estudo na página inicial e carregamento cerca de três vezes mais rápido.

### Adicionado
- **Prova de conceito (`poc.js`, ícone "Conceito" e seção da página inicial):**
  - O núcleo do preditor em 31 linhas comentadas. O código exibido é o que roda (lido da própria função, sem `eval`).
  - Clique numa linha, ou use os botões, para ver o papel dela e o cálculo animado: geometria em escala, potencial nos nós, função de ativação, integração no tempo, limiar e lei de escala.
  - Distância e corrente ajustáveis.
  - Resultados idênticos ao núcleo do simulador: 0,296 mA (9 µm) e 0,948 mA (3 µm) a 1 mm, razão 3,21, expoente 1,13. [RESULTADO DE MODELO]
- **Análise do código, função por função:**
  - Na aba Código, cada função (núcleo nodal, limiar, D*, Φ, preditor de calibres e fatores) traz neurofisiologia, relevância clínica, contexto matemático, importância na simulação, limitações e próximas versões, com referências.
  - Mapa do fluxo do cálculo no topo da aba.
  - O erro da aproximação de Φ (1,8·10⁻⁴) foi calculado contra a função erro.
- **Linha do tempo histórica (`history.js`, ícone "História", página inicial e manuais):**
  - 31 marcos de Galvani (1791) ao axon, cada um com a fonte.
  - O fio da classificação das fibras foi conferido nas fontes primárias, na nota de Manzano et al. (2008) e no Nobel de 1944: hipótese de Göthlin (1907), osciloscópio de raios catódicos (1922), potencial composto (1924), picos e calibres (1927), grupos A, B e C (1930), reta de Hursh (1939), revisão de Gasser (1941), grupos I a IV de Lloyd (1943) e Nobel (1944).
  - DOI e PMID aparecem só quando conferidos.
- **Documentação do estudo da XIV Semana da Física, organizada por tema na página inicial, na janela História e no Manual do Usuário:**
  - pergunta, problema, física, método e parâmetros, resultados do modelo;
  - ultrassom, quatro fronteiras de segurança, estado da arte, limitações e escada de evidência;
  - próximos passos e conclusão;
  - tabela de fibras e glossário.

### Alterado
- **Carregamento (medido no Chrome com rede limitada, até a interação liberada):**
  - 22,0 s → 7,4 s a 30 Mbit/s e 30,3 s → 12,1 s a 10 Mbit/s.
  - Dados até a liberação: 23,2 MB → 7,4 MB.
- **Como foi obtido:**
  - nginx com gzip (JS, CSS, JSON, SVG) e `gzip_static` para as malhas anatômicas, pré-comprimidas no Dockerfile (21 MB → 9,6 MB).
  - Cache de 1 dia para `/anatomy/` e de 7 dias para `/vendor/`.
  - Pele, esqueleto, órgãos e vasos descem em paralelo.
  - Os 457 músculos carregam em segundo plano depois da liberação; quem precisa deles antes espera por eles.
  - Os níveis 2–5 são construídos em tempo ocioso, ou na hora se o usuário descer de nível antes.
- **Barra de progresso:** usa o tamanho descomprimido quando o servidor envia gzip.

### Corrigido
- **CI:** o passo "Shell scripts e Compose" falhava desde 26/11. O Compose v5 exige o arquivo `.env` declarado em `env_file`, e o checkout do CI não o tem. Os testes passavam; agora o CI cria um `.env` vazio só para essa checagem. As actions foram atualizadas para Node 24.
- **Deploy:** o deploy por SSH e o autoupdate da VPS podiam rodar `docker compose up` ao mesmo tempo ("removal of container … is already in progress"). Agora o `deploy.sh` usa uma trava exclusiva e repete o `up` até 3 vezes.

## [0.14.0-alpha] — 2026-11-24

Novos painéis de análise da predição e de variação de possibilidades, e a histotripsia como método terapêutico.

### Adicionado
- **Análise descritiva da predição (ícone "Análise" na área de trabalho, `analysis.js`):**
  - **Modelo:** campo da fonte pontual; geometria (g-ratio 0,7; internodo 100·D); equação nodal com função de ativação (McNeal 1976; Rattay 1986); limiar Vth/h; bisseção de D*; distribuição de calibres e fração recrutada 1 − Φ((D* − μs)/σ); velocidade de condução; fatores do paciente atual.
  - **Calcular:** campo, função de ativação, h, limiar, D* e frações com os números do momento, e o gráfico do limiar em função do diâmetro.
  - **Código:** o código-fonte das funções que rodam no simulador (núcleo nodal, limiar, D*, Φ, preditor e fatores), lido da própria função.
  - **Verificação:** convergência no passo de tempo (0,135 %) e no número de nós, monotonicidade, recuperação de D* pela bisseção e linearidade.
- **Variação de possibilidades (ícone "Variações"):**
  - **Fibras:** Ia, Ib, motoneurônio α, II, γ, III, B, C de raiz dorsal, C-tátil e C simpática, com o limiar de cada uma. As amielínicas usam uma estimativa por cabo contínuo passivo, que dá só a ordem de grandeza. [PREMISSA]
  - **Força-duração:** reobase e cronaxia comparadas com os dados humanos (Mogyoros 1996). A discrepância do núcleo passivo fica explícita.
  - **Sensibilidade:** gráfico com 10 parâmetros (distância, duração do pulso, ρe, ρi, g-ratio, internodo, nó, cm, gl, Vth), para o limiar de Aβ e para a seletividade Aδ/Aβ.
  - **Cenários terapêuticos, com recrutamento por classe, janela de seletividade, mecanismo e desfecho conferidos no PubMed:** TENS convencional e acupuntura-símile (Sluka 2003); eletroacupuntura de 2 e 100 Hz (Han 2003); taVNS (Peuker 2002); bloqueio por kHz (Kilgore 2014); tato afetivo (Löken 2009).
  - **Complexidade:** o que o axon simplifica e por que é difícil estabelecer os parâmetros fisiológicos completos.
- **Histotripsia como método terapêutico (`histo.js`):**
  - **Modalidade nova:** frequência, pressão negativa de pico, repetição dos pulsos, número de pulsos e profundidade.
  - **Cálculo:**
    - pressão no foco corrigida pela atenuação [PREMISSA];
    - probabilidade de cavitação pelo limiar intrínseco de 26–30 MPa (Maxwell 2013; Vlaisavljevich 2015);
    - acréscimo de limiar em tecido rígido (Vlaisavljevich 2014);
    - tamanho da lesão pela zona focal;
    - índice mecânico.
  - **Efeito no nervo:** perda de condução não seletiva quando o nervo está dentro da lesão.
  - **Alertas:** ablação irreversível, que não é neuromodulação; gás no trajeto do feixe no abdome.
  - **Presença no simulador:** transdutor 3D na bandeja com o passo a passo, e capítulo teórico no livro: mecanismo, limiar, seletividade por tecido, variantes (Khokhlova 2011), uso clínico (#HOPE4LIVER, Mendiratta-Lala 2024) e simplificações.
- O núcleo `h()` aceita parâmetros opcionais (g-ratio, internodo, cm, gl, Vth) para a análise de sensibilidade. Sem eles, o cálculo é idêntico ao núcleo Python verificado: Ith(9 µm, 1,2 mm) = 0,412 mA.

## [0.13.0-alpha] — 2026-11-24

O atlas ganhou um mapa integrado de todos os pontos, com indicações de uso e referências bibliográficas em cada ficha.

### Adicionado
- **Mapa integrado (atlas → 🗺 Mapa):**
  - Mostra os 361 pontos dos meridianos e os 14 extras sobre o corpo do próprio paciente, que segue sexo, gestação e as demais condições. O corpo é renderizado com câmera ortográfica.
  - Vistas: frente, costas, lateral direita e lateral esquerda, mais atalhos para couro cabeludo (YNSA e linhas MS) e orelha (91 pontos).
  - Linhas dos meridianos, zoom pela roda, arrastar para mover, clique para abrir a ficha. Um anel dourado marca os pontos com evidência clínica.
  - Filtros por meridiano, categoria clássica e técnica (o modo acupressão mostra só os pontos adequados à pressão digital), e busca por indicação ("náusea", "parto", "íleo"…).
- **Indicações e referências por ponto (`acuref.js`):**
  - **Categorias clássicas:** cinco pontos shu, com a função de cada um segundo o Nan Jing 68; yuan; luo; xi; shu dorsal; mu frontal; pontos hui, segundo o Nan Jing 45; confluentes; he inferiores, segundo o Ling Shu 4; e pontos de comando, segundo o Zhenjiu Dacheng. [LITERATURA]
  - **Uso regional e segmentar:** calculado na anatomia do paciente (dermátomo, nervo, músculo e segmento visceral correspondente). [DERIVADO]
  - **Evidência clínica conferida no PubMed, com PMID e DOI, e o resultado como publicado, inclusive o inconclusivo ou negativo:**
    - PC6: náusea pós-operatória, náusea por quimioterapia e náusea na gestação.
    - LI4 e SP6: dor no parto.
    - BL67: moxabustão na apresentação pélvica.
    - SP6: dismenorreia.
    - ST36, SP6, LI4 e TE6: íleo pós-operatório.
    - ST36: eixo vago-adrenal, em camundongos. [HIPÓTESE / EVIDÊNCIA EM INVESTIGAÇÃO]
    - Protocolo auricular NADA: dependência de cocaína, sem efeito demonstrado.
    - Por condição, sem ponto específico: dor crônica e enxaqueca.
  - **Acupressão:** adequação de cada ponto, como seio carotídeo, região periorbital, gestação e vasos.
  - Lista de referências da ficha e aba Referências ampliada.
- Não há lista de indicações tradicionais escrita de memória ponto a ponto. Cada indicação vem de uma categoria clássica, da anatomia ou de evidência conferida.

### Corrigido
- O alerta de gestação cita o guia de agentes eletrofísicos (Physiother Can. 2010;62(5):1-80, PMID 21886384) como o PubMed o registra.

## [0.12.0-alpha] — 2026-11-24

O corpo 3D passa a refletir sexo e condição do paciente, os níveis de zoom correspondem à estrutura escolhida, e a interface se adapta ao aparelho.

### Adicionado
- **Corpo do paciente (`dissect.js`):** uma única malha anatômica (BodyParts3D, masculina, cerca de 165 cm) é deformada conforme o paciente: [PREMISSA]
  - **Estatura:** a malha toda segue a altura informada.
  - **Corpo feminino:** contorno, mamas e órgãos pélvicos femininos (útero e ovários esquemáticos); os órgãos masculinos são recolhidos.
  - **Gestação de 0 a 42 semanas:** um útero que cresce com a idade gestacional empurra a parede abdominal.
    - Altura do fundo uterino pela regra de McDonald (≈ semanas, de 20 a 36), fundo na sínfise com 12 semanas e na cicatriz umbilical com 20 semanas. [LITERATURA]
    - Feto esquemático com apresentação cefálica a partir de 32 semanas. [LITERATURA]
  - **Ascite, graus 0 a 3 (International Ascites Club):** distensão abdominal com flancos abaulados; no grau 3, umbigo protruso. [LITERATURA]
  - **Perímetro abdominal-alvo:** medido no próprio modelo, na altura da crista ilíaca.
  - **Caquexia (IMC abaixo de 18,5, faixas da OMS):** menos gordura e massa muscular. [LITERATURA]
  - **Acompanham a deformação:** pontos de acupuntura (cada um segue o seu vértice da pele), nervos, pontos reflexos e etiquetas.
  - **Parâmetros biofísicos:** a hipoderme acompanha IMC e sexo, e a caquexia zera a gordura. Os novos valores `preg`, `ascites` e `wasting` ficam no estado do simulador.
  - **Texto livre e IA no servidor:** reconhecem gestação (semanas ou trimestre), ascite, perímetro abdominal e caquexia. A IA descarta números fora da faixa fisiológica.
- **Alertas do paciente simulado:**
  - Gestação: corrente elétrica sobre abdome, pelve ou região lombossacral (Houghton et al., Physiother Can 2010) e os pontos tradicionalmente evitados (OMS 1999). [LITERATURA]
  - Ascite grau 2 ou mais: agulha ou pressão profunda no abdome.
  - Caquexia: estruturas mais superficiais.
  - Os alertas aparecem na explicação, no assistente e no registro de testes.
- **Cartão do paciente:** avatar conforme sexo, IMC e condição, e etiquetas de gestação, ascite, baixo peso, obesidade e perímetro.
- **Painel de propriedades:**
  - O cartão do paciente, a explicação, o registro de testes, o calibre do axônio, as terminações, o monitor e outras janelas abrem incorporados ao painel direito.
  - ⇱ ou arrastar o título solta a janela; ⇲ ou soltar a janela sobre o painel a reincorpora. A escolha de cada janela fica guardada.
  - No desktop, os ícones Novo caso, Paciente e Instrumentos abrem as janelas maximizadas.
- **Interface por aparelho (`device.js`):**
  - Reconhece celular, tablet ou desktop por ponteiro, toque, tela e navegador; a escolha pode ser trocada em Vista → Interface.
  - No celular: modelo em tela cheia, painéis como gavetas inferiores, barra de navegação embaixo, janelas como folhas e notas recolhidas.
- **Níveis por estrutura (`context.js`):** os níveis 2 a 5 correspondem ao que foi selecionado:
  - **Pele:** camadas da pele, nervo cutâneo e corpúsculo de Pacini.
  - **Músculo:** epimísio, fascículos, ponto motor e zona de placas motoras; fascículo muscular com fuso; junção neuromuscular.
  - **Nervo:** tronco, fascículo e nós de Ranvier.
  - **Osso:** periósteo, cortical e trabecular; ósteon com canais de Havers e Volkmann.
  - **Crânio e encéfalo:** as cinco camadas do couro cabeludo, tábuas e díploe, meninges, córtex e substância branca; coluna cortical I–VI; axônio do SNC com oligodendrócito.
  - Um minimapa iconificado mostra onde se está no corpo e leva a qualquer nível.
- **Ícones 3D animados:** volume, chanfro, símbolo em relevo com brilho especular; pulam com squash-and-stretch ao passar o mouse e flutuam no dock.
- **Painéis simplificados:**
  - O registro de testes ganhou barra de ícones com descrição ao passar o mouse, um teste por linha que se abre ao clicar, tabela completa e limitações sob ícones.
  - A explicação ganhou seções com ícone e nome curto.
  - Os menus da barra viraram uma grade de ícones.
  - Dicas `data-tip` (segurar no toque).

### Corrigido
- Ícones repetidos (dock, área de trabalho, menus ocultos) podiam sair pretos por ids SVG duplicados; agora cada uso tem ids próprios.
- Etiquetas do nível 1 apareciam nos outros níveis: a visibilidade passa a considerar os grupos pais.

## [0.11.2-alpha] — 2026-11-23

As abas laterais continuam visíveis com o painel aberto e permitem inverter ou extrair cada capítulo.

### Alterado
- **Abas laterais (orelhas):** ficam visíveis com o painel aberto ou fechado; antes sumiam ao abrir o painel.
  - Ao passar o mouse, cada aba mostra **⇄ inverter**, que leva o capítulo para o painel do outro lado, e **⇱ extrair**, que o abre como janela flutuante (⇲ devolve).
  - A aba ⇄ do topo troca o painel inteiro de lado.
  - As escolhas ficam guardadas no navegador.
  - A altura das abas se ajusta para todas caberem ao lado do painel, também em telas menores.

### Corrigido
- **Infraestrutura:** o `setup_vps.sh` devolvia a pasta do portal (`data/portal`) ao usuário de deploy, e a API ficava sem permissão para ler e gravar notícias (`"portal": "erro: PermissionError"` no `/api/health`). Agora a pasta volta a pertencer ao usuário do container (10001) ao fim do passo.

## [0.11.1-alpha] — 2026-11-23

Página inicial e simulador passam a mostrar a versão nova logo após cada atualização, e as novidades do portal voltam a aparecer.

### Corrigido
- **Versão antiga na página inicial:** o navegador guardava os scripts por 7 dias, então a página e o simulador podiam continuar na versão anterior depois do deploy. Agora HTML, JS e CSS são revalidados a cada carga, e a página inicial lê a versão direto do servidor.
- **Portal sem notícias:** um portal criado vazio, ou antes do conteúdo de base existir, ficava sem notícias, marcos e galeria. O conteúdo de base e as notas de cada versão passam a entrar automaticamente, sem trazer de volta o que o administrador apagou.
- **Portal com falha no servidor:** se o volume do portal não puder ser lido, a página recebe o conteúdo de base em vez de erro, e o arquivo de reserva da página inicial (`data/portal-seed.json`) passa a ir para o servidor. `/api/health` mostra o estado do portal (`"portal": "ok"` ou o erro).

## [0.11.0-alpha] — 2026-11-23

Catálogo completo de pontos na malha 3D, terminações nervosas até a placa motora, interação direta no corpo com explicação do cálculo, sessões de testes, notas e diário de bordo, livro teórico ao lado do experimento, cartão do paciente e barra de ferramentas única.

### Adicionado
- **Atlas de pontos:** 361 acupontos dos 14 meridianos (códigos e nomes da OMS 2008) e 14 pontos extras, posicionados na malha do paciente a partir de marcos ósseos e proporções em cun. Para cada ponto o simulador calcula dermátomo, nervo mais próximo, músculo e osso subjacentes, com as profundidades. A ficha mostra alertas de segurança (pneumotórax, vasos, região periorbital, suboccipital, gestação).
- **Craniopuntura:** YNSA completa (pontos básicos A–I com subpontos A1–A7, D1–D6, E1–E12, G1–G3, sensoriais, cerebrais e 12 pontos Y) e as 14 linhas do padrão internacional (MS1–MS14), traçadas sobre o crânio 3D.
- **Aurículo:** 91 pontos da norma GB/T 13734-2008 num desenho detalhado da orelha, com inervação pelo ramo auricular do vago e marcação do protocolo NADA.
- **Terminações nervosas por grupo anatômico:** escolha a região e o grupo de músculos (ou um dermátomo da pele). O simulador desenha:
  - o ponto motor e a ramificação até as placas motoras na zona de inervação;
  - os fusos com Ia, II e γ, os órgãos tendinosos (Ib) e as terminações livres;
  - os receptores da pele: Meissner, Merkel, Ruffini, Pacini e terminações livres.
  - A tabela traz nervo, raízes, comprimento, calibre Aα previsto e unidades motoras (Feinstein 1955).
- **Gestos no corpo:**
  - um clique seleciona;
  - o segundo clique no mesmo ponto, após uma pausa, aplica a ferramenta (ou abre a escolha da ferramenta);
  - clicar e segurar aplica com rampa de intensidade e conta o tempo de exposição, com a sensação prevista ao lado do cursor;
  - clique duplo segurando entra no nível seguinte;
  - quatro cliques rápidos abrem o painel do que fica visível;
  - a lupa amplia sem trocar de nível, e um aviso aparece quando as estruturas ficam pequenas na tela.
- **Assistente que explica cada aplicação:**
  - o que foi calculado, por quê, o que está acontecendo e o que se busca descobrir;
  - fibras envolvidas, com o menor diâmetro recrutado (D*) e a fração de cada classe;
  - seletor de diâmetro, limitações em linguagem simples e detalhamento avançado;
  - o trajeto nervoso ativado aparece no corpo com pulso.
- **Iniciar testes:** cada interação vai para um registro com todas as variáveis (exportável em CSV e JSON) e, ao encerrar, para as notas.
- **Notas:**
  - post-its sempre à mão, minimizáveis e agrupáveis por data, caso, método, instrumento, desfecho ou grupo livre;
  - clique triplo em parâmetros e parágrafos cria nota;
  - capturas de tela podem ser anexadas;
  - passar o mouse sobre um parâmetro mostra o que ele é e o efeito com o valor atual.
- **Manuscrito / diário de bordo:**
  - reúne linha do tempo, métodos e cálculos, fenômenos por caso, limitações e referências;
  - exporta PDF;
  - publica link só-leitura com comentários (`/api/logbook`, página `diario.html`, conteúdo isolado sem scripts).
- **Livro teórico:** 9 capítulos com procedência em cada afirmação. O livro acompanha o experimento: abre o capítulo correspondente e mostra os valores do momento.
- **Cartão do paciente (fictício):**
  - criado por texto livre ou a partir do caso ativo;
  - mostra queixa principal e métodos mais indicados;
  - traz a adequação e a resposta simulada pelo modelo e, separada, a âncora da literatura (por exemplo, acupuntura em dor crônica ≈ 50 % de resposta; Vickers 2012).
  - Ícones na área de trabalho: Novo caso, Paciente, Instrumentos.
- **Bandeja 3D de instrumentos:** TENS, eletroacupuntura, sonda de pressão, clipe auricular e transdutor de ultrassom, animados. Ao passar o mouse aparece a descrição; ao escolher aparecem o passo a passo e os parâmetros sugeridos para o caso.
- **Rede fisiológica clicável:** ficha de cada nó, com a atividade atual, as ligações e os pontos ou estruturas relacionadas destacadas no corpo.
- **Pergunta ao assistente** num campo junto ao robô.

### Alterado
- **Barra de ferramentas única:** agrupada em Teoria, Caso (com submenu do caso ativo), Experimento, Anatomia e Vista, mais o botão Iniciar testes.
- **Painéis laterais:** os capítulos viram abas verticais (orelhas), visíveis com o painel aberto ou fechado.
- **Parâmetros:** o painel mostra só os básicos; o restante abre no ícone ⚙.
- **Guia passo a passo:** cada passo tem “▶ reproduzir”, que executa o passo com parâmetros demonstrativos. A intensidade de demonstração é a menor que recruta cerca de 40 % das Aβ no ponto.

### Científico
- [LITERATURA] códigos e localizações (OMS 2008; GB/T 13734-2008; OMS 1991 para MS1–MS14), inervação auricular (Peuker & Filler 2002), zona de inervação, unidades motoras (Feinstein 1955), densidade de receptores (Johansson & Vallbo 1979).
- [PREMISSA] posições 3D por proporção sobre a malha genérica; GV20 ≈ Cz; número de placas e fusos desenhados; frações para percepção, desconforto e dor; fração da corrente que chega ao ramo cutâneo.

## [0.10.0-alpha] — 2026-11-23

Atlas visual nos manuais, carregamento com porcentagem e detalhamento, e tradução por IA só pelas bandeiras em todas as páginas.

### Adicionado
- **Atlas visual na documentação:** nove figuras em alta resolução renderizadas pelo próprio simulador (corpo com pele realista e dermátomos, membro inferior com o axônio motor até a placa, membro superior com o plexo braquial, tronco com vísceras, vago e cadeia simpática, cabeça com trigêmeo, facial e ramo auricular do vago, e os níveis 2 a 5), cada uma com camada esquemática que pode ser ligada e desligada: âncoras 3D projetadas, linhas de chamada, numeração, cores por tipo de estrutura, legenda e procedência. Manual do Usuário com as nove; Manual Técnico com três e o método.
- `scripts/doc_capture/` (captura reprodutível com Playwright, câmera e âncoras) e `scripts/build_doc_figures.py` (composição e inserção nos manuais).
- **Tela de carregamento com porcentagem:** etapa por etapa (interface, motor 3D, núcleo biofísico, manifesto anatômico, pele, esqueleto, nervos e pontos, órgãos, vasos, músculos, níveis 2 a 5, servidor), com bytes recebidos e estruturas montadas. A interação só é liberada quando tudo termina; etapas indisponíveis são marcadas e o app segue sem elas.
- A mesma tela reaparece, compacta, para o que o usuário pede depois: tradução da tela, interpretação do caso por IA e justificativa do plano.
- **Bandeiras de idioma no portal e nos manuais**, com a mesma tradução da tela inteira por IA do simulador.

### Alterado
- Não há mais indicador de texto do tradutor: o progresso aparece como um anel na bandeira ativa e na tela de carregamento.
- Os 457 músculos passam a ser carregados no início, junto com o resto da anatomia.

### Corrigido
- As seções técnicas da v0.8 e da v0.9 não tinham entrado no Manual Técnico (só os links do índice); agora estão lá.

## [0.9.0-alpha] — 2026-11-23

Predição do calibre do axônio no feixe a partir de dados biométricos e clínicos, prolongamento do axônio até a placa motora e grafo 3D de correlações do ponto ou região até órgãos e sistemas.

### Adicionado
- **Preditor morfométrico** (janela "Calibre do axônio"): para o nervo escolhido, distribuição prevista do diâmetro de cada classe de fibra (Aα, Aβ, Aγ, Aδ, B, C) com p10–p90, diâmetro do axônio, g-ratio, mielina, internodo, velocidade de condução, fração de axônios e limiar relativo pelo núcleo verificado. Entradas: idade, sexo, altura, peso (da janela Paciente), temperatura do membro, HbA1c, tempo de diabetes e as condições do caso (desmielinização, perda de fibras finas). Cada fator mostra o efeito aplicado, a procedência e a referência.
- **Prolongamento do axônio:** traço animado no corpo da raiz ao nervo e à placa motora (zona de inervação no meio do ventre muscular), com comprimento ajustado à altura e latência raiz → contração; para pontos reflexos, trajeto aferente até o corno dorsal com o tempo de chegada de Aβ, Aδ e C.
- **Feixe do Nível 3 personalizado:** composição e calibres das fibras seguem a predição para o paciente e o nervo; Aα, Aγ e B ganham cores próprias.
- **Grafo 3D de correlações:** do foco (ponto reflexo, músculo ou segmento) ao tecido e receptores, nervo, fibras aferentes e eferentes (com o calibre previsto), gânglio, lâminas do corno dorsal, corno ventral, coluna intermediolateral, vias ascendentes e descendentes, tálamo, córtex, PAG/RVM/LC, NTS (pontos vagais), órgãos por convergência segmentar, sistemas (opioide endógeno, controle cardíaco vagal, via colinérgica anti-inflamatória) e pontos e músculos indiretamente correlacionados. Arestas em 4 níveis (anatômica, segmentar, reflexa/referida, neuromodulatória) com filtro; cada nó abre uma ficha com dados, correlações, literatura, "mostrar no corpo" e "traçar o axônio". Segue a seleção feita no corpo.
- API: `POST /api/morpho/predict` (espelho exato do cálculo do navegador, com teste de paridade).

### Científico
- [LITERATURA] faixas de classe (Erlanger–Gasser, Lloyd); VC proporcional ao diâmetro (Hursh 1939; Boyd & Kalu 1979); g 0,62–0,75 (Arbuthnott et al. 1980); VC −0,9 m/s por década; correlação inversa com a altura só nos membros inferiores (Rivner 1990, 2001; Soudmand 1982); sexo sem efeito independente (Stetson 1992); −1,7 m/s por °C de resfriamento; perda axonal com HbA1c (Peterson 2017); placas motoras no meio da fibra muscular.
- [PREMISSA] magnitudes calibradas (altura 2 %/10 cm, IMC, duração do diabetes, desmielinização), composição de cada nervo, internodo ≈ 100 × D, 0,8 ms de junção neuromuscular, fator 4,4 m/s/µm para α humano.

## [0.8.0-alpha] — 2026-11-23

Mesa de trabalho limpa com ícones, dissecção por profundidade, imagens simuladas (TC/RM/RX) e EMG, mapas de acupuntura, craniopuntura de Yamamoto e aurículo, modo músculo↔nervo, mapa completo do SNC e planejamento terapêutico a partir do caso.

### Adicionado
- **Mesa de trabalho:** o app abre só com o modelo 3D; ícones na barra superior para painéis, ferramentas, guia, paciente, plano, profundidade, imagens, mapas, relações e SNC; "ocultar tudo" (tecla `\`); painéis laterais recolhidos viram trilhos de ícones com descrição; cartões podem ser destacados das laterais (⇱) e devolvidos (⇲).
- **Tipo de exploração e instrumentos:** escolha entre anatomia, biofísica, simulação e planejamento clínico; paleta de instrumentos com ícones (TENS, EA, acupuntura, taVNS, aurículo, YNSA, pressão, LIFU).
- **Guia passo a passo** em 7 etapas com estado concluído e parâmetros sugeridos para o caso ativo.
- **Dissecção por profundidade:** 6 níveis (pele → esqueleto), opacidade por camada, plano de corte sagital, coronal ou axial e modo de pele realista (opaca, com textura, brilho e espalhamento; tom pelo fototipo).
- **Imagens simuladas e EMG:** cortes de TC e RM T1/T2 reconstruídos da malha 3D com o plano mostrado no corpo, radiografia AP e perfil por projeção, escala de 5 cm e orientação; sEMG sintética com onda M, artefato do estímulo e RMS.
- **Paciente personalizável:** sexo, idade, altura, peso (IMC) e fototipo deformam a anatomia (contorno feminino, estatura, tecido adiposo); descrição do caso em texto gera paciente e caso fictícios (IA, com leitura local de reserva).
- **Mapas:** acupuntura e eletroacupuntura (pares e frequências por região), craniopuntura de Yamamoto (YNSA: pontos básicos, Y e cerebrais) e aurículo (códigos GB/T 13734-2008, pontos NADA, inervação pelo ramo auricular do vago), com pontos sugeridos para o caso e pontos disponíveis, abordagens e referências.
- **Modo músculo↔nervo:** ao clicar num músculo acendem o nervo e as raízes que o inervam, os músculos do mesmo nervo e do mesmo segmento e os pontos reflexos indiretamente afetados.
- **Mapa do SNC:** córtex, tálamo, PAG, locus coeruleus e bulbo; segmentos C1–S5 com fibras aferentes e eferentes, cadeia simpática T1–L2, vago e parassimpático pélvico; órgãos com níveis simpáticos e zonas de dor referida; clicar destaca no 3D.
- **Plano terapêutico:** a partir do caso, sugere alvo, técnica com % de adequação e a justificativa por fator (adequação à origem da dor, resposta do modelo, evidência, segurança e praticidade, com pesos ajustáveis), parâmetros, tempo de tratamento, riscos e benefícios; métricas objetivas (limiar de dor à pressão, EMG, RMSSD, FC) e subjetivas (EVA residual, mudança do ponto de referência da dor); gráficos interativos (mapa frequência × intensidade e trajetória da EVA por sessão, arrastáveis); "Aplicar ao simulador" e justificativa redigida por IA.
- API: `/api/ai/patient` e `/api/ai/plan`.

### Alterado
- O desfecho do plano usa a dor residual 2 h após a última sessão; a analgesia que persiste entre sessões segue a parcela opioide (fração de 7 % por sessão, [PREMISSA] calibrada para cursos de ~10 sessões).
- Barra superior compacta em telas estreitas.

### Científico
- Recomendações, pesos e desfechos do plano são [HIPÓTESE / EVIDÊNCIA EM INVESTIGAÇÃO] do modelo (Monte Carlo, semente 42), não prescrição. Imagens e EMG são reconstruções didáticas [PREMISSA]. Forma feminina é deformação aproximada da malha masculina BodyParts3D [PREMISSA].

## [0.7.0-alpha] — 2026-11-23

Portal claro do projeto com notícias, linha do tempo, agenda, podcast, galeria, boletim e apoio, administrado com ajuda de IA; escopo deste projeto restrito à simulação in silico.

### Adicionado
- **Página inicial clara e imersiva:** diorama 3D iluminado como estúdio, cartões de "níveis" com capturas reais do simulador, novidades em formato de portal com filtro e leitura em janela, roadmap e linha do tempo, agenda com calendário mensal, playlist do podcast, galeria de fotos e vídeos, documentos de registro, números do programa, boletim e apoio.
- **Painel da coordenação** (`/admin.html`, protegido por `ADMIN_TOKEN`): assistente de IA que transforma pedidos em português numa proposta de alterações revisável antes de aplicar; edição, publicação e exclusão de notícias, eventos, marcos, mídias e episódios; envio de fotos, vídeos e documentos; histórico de alterações.
- **Podcast:** episódios com roteiro gerado a partir do material do projeto, áudio por síntese de voz no servidor (quando configurada) ou leitura pelo navegador; só entram na playlist depois de liberados.
- **Feeds e boletim:** RSS de novidades, RSS do podcast, agenda `.ics`; inscrição com consentimento (LGPD) e descadastro por link; rascunho do boletim montado com as novidades de 30 dias; envio por SMTP quando configurado ou exportação CSV.
- **Apoio:** formulário com protocolo e acompanhamento dos chamados no painel.
- Cada versão nova do simulador vira notícia e marco da linha do tempo automaticamente.

### Alterado
- **Escopo:** este projeto é de simulação in silico (Fase 0 modelo e verificação, Fase 1 simulador aberto, Fase 2 validação in silico e revisão sistemática). Bancada, ex vivo e in vivo passam a um projeto vinculado, de mesma temática, fora do escopo desta campanha e sujeito à aprovação das entidades responsáveis.
- A antiga página de notícias (`/site/`) redireciona para a seção Novidades da página inicial.

### Infraestrutura
- Volume persistente `data/portal` para o conteúdo e as mídias; `ADMIN_TOKEN` gerado pelo `setup_vps.sh`; uploads de até 100 MB no proxy; variáveis `SMTP_*` e `PODCAST_VOICE` aceitas do `SERVIDOR_ENV`.

## [0.6.0-alpha] — 2026-11-23

Axon Bot como personagem 3D e tradução da tela inteira por IA ao clicar nas bandeiras.

### Adicionado
- **Axon Bot 3D:** robô-neurônio com viseira, olhos que piscam e seguem o cursor, antena com "nó de Ranvier" que brilha ao falar e cauda de mielina que acompanha o movimento. Pode ser arrastado para qualquer ponto da tela (a posição fica salva), passeia sozinho pelas bordas quando ninguém interage, comemora seleções de estruturas e pontos reflexos, acena ao receber o mouse e cochila após 90 s parado. Um clique abre a conversa.
- **Balão de fala** colado à cabeça do bot, do lado com mais espaço, com a ponta apontando para ele; acompanha o bot quando ele se move.
- **Tradução da tela inteira por IA:** ao clicar numa bandeira, todo o texto visível (painéis, janelas, fichas, dicas, balão do bot) é traduzido de forma contextual. Os números viram marcadores antes do envio, para que valores ao vivo reaproveitem a tradução; siglas, unidades, códigos e etiquetas de procedência ficam como estão. Cache no servidor e no navegador; um indicador ao lado das bandeiras mostra o progresso. Voltar ao 🇧🇷 restaura o original.

### Alterado
- O app "Tradutor" saiu do Dock: a tradução agora é feita pelas bandeiras.
- `/api/ai/translate` aceita até 400 textos e um contexto de tela, traduz em lotes de 40 e guarda cache por idioma.

## [0.5.0-alpha] — 2026-11-23

Página inicial de apresentação do projeto, com diorama voxel 3D animado e acesso direto ao simulador e à documentação.

### Adicionado
- **Página inicial** em `axon.m3d.pro`: diorama voxel animado de um bloco de pele em corte (epiderme, derme com vasos, hipoderme, músculo) atravessado por um fascículo com fibras Aβ e Aδ, eletrodo de superfície e condução saltatória de nó em nó. A câmera muda de enquadramento a cada seção.
- **Demonstração interativa:** controle de intensidade do estímulo que mostra as fibras do tato disparando antes das da dor, com limiares que seguem a lei de escala do modelo (expoente 1,1266) e a razão Aδ/Aβ de 3,21. Passar o mouse sobre uma fibra mostra o calibre e o limiar relativo.
- **Conteúdo do programa de pesquisa:** problema, proposta, resultados do modelo, roadmap por fases com critérios de passagem, estado atual com marcos, registro de evolução ao lado das versões do simulador, materiais e galeria das 12 pranchas.
- **Pranchas reprodutíveis:** os scripts que desenham as figuras e o modelo preditivo de referência entram em `research/`; o conteúdo do programa fica em `research/conteudo-programa.json`.

### Alterado
- O simulador passou para `/simulador.html` (`/simulador` e `/app` redirecionam). O nome "axon" na barra do simulador volta à página inicial; os manuais e a página de notícias têm links para as duas.

## [0.4.0-alpha] — 2026-11-22

Pontos reflexos identificados por cor, com os elementos associados revelados nas camadas anatômicas, e barra de escala com ícones e descrição detalhada de cada nível.

### Adicionado
- **Pontos reflexos (Nível 1):** 20 pontos projetados sobre a pele real a partir de marcos ósseos e viscerais BodyParts3D, em 4 categorias com cor própria: acupontos OMS 2008 (rosa: LI4, PC6, HT7, ST36, SP6, GB34, LR3, BL40, GV20, CV12), auriculares (azul: cymba conchae com ABVN e lóbulo como controle sham), pontos-gatilho miofasciais (laranja: trapézio superior, glúteo médio, quadrado lombar) e zonas de Head de dor visceral referida (lilás: coração, estômago, vesícula biliar, rim, apêndice).
- **Associações em camadas:** ao clicar num ponto, o dermátomo ou a faixa segmentar acende em dourado na pele, o nervo modelado em ciano, o músculo ou osso em laranja e o órgão em roxo, cada um ligado ao ponto por uma linha; a camada de cada associação é revelada e a pele fica translúcida (40 %) até limpar a seleção.
- **Janela "Pontos reflexos"** (Dock): visibilidade por categoria (todas/nenhuma), liga/desliga das associações e da revelação de camadas, opacidade da pele, legenda de cores, lista de pontos (clicar aproxima a câmera) e ficha do ponto com segmento de referência, nervo, músculos com ID FMA, órgão, dor referida, referência bibliográfica e etiquetas de proveniência.
- **Barra de escala com ícones volumétricos** para os 5 níveis; ao passar o mouse, cada nível mostra escala física, o que se vê, modelo/dados com proveniência e interação disponível (PT e EN; demais idiomas em EN).

### Corrigido
- Enquadramento do Nível 1: o corpo inteiro cabe acima do Dock.
- Classificação anatômica: "trato iliotibial" e regiões do córtex (lóbulo parietal, pré-cúneo) deixam de cair em órgãos/músculos por engano.
- Nomes em português na ordem correta e com concordância ("tibial anterior direito", "tíbia esquerda"); nomes sem tradução ficam no original FMA.
- Nível 5: canais iônicos mais altos que a bicamada e com brilho próprio, visíveis de qualquer ângulo.
- Aviso de carregamento da anatomia não sobrepõe mais a barra de escala.

### Científico
- Localizações de acupontos [LITERATURA] (OMS 2008); inervação auricular [LITERATURA] (Peuker & Filler 2002); pontos-gatilho [LITERATURA] (Travell & Simons 1999); zonas de Head [LITERATURA] (Head 1893). Posição sobre a malha e trajetos nervosos: [PREMISSA]. Correspondência de meridianos da MTC: [HIPÓTESE / EVIDÊNCIA EM INVESTIGAÇÃO], exibida como tradicional e não como relação anatômica.
- Quando o mapa de dermátomos do app diverge do segmento da literatura (ex.: CV12 em T8, trapézio sobre C4), a ficha mostra os dois.

## [0.3.0-alpha] — 2026-11-22

Anatomia real a partir de imagens médicas, Modo Simulação gamificado com casos clínicos importáveis e ramificação dos axônios dentro dos feixes.

### Adicionado
- **Anatomia BodyParts3D (Nível 1):** 930 estruturas reais (pele, 258 ossos e discos, 157 órgãos e regiões encefálicas, 56 vasos, 457 músculos) do banco BodyParts3D, mapeadas na Foundational Model of Anatomy; clique em qualquer estrutura mostra o nome e o ID FMA; camadas de músculos e vasos sob demanda.
- **Dermátomos na pele real:** 30 dermátomos (V1–S5) calculados por vértice a partir do osso mais próximo, do eixo dos ossos longos e dos níveis vertebrais reais.
- **Nervos periféricos ancorados nos ossos reais:** 125 trajetos (medula, 48 raízes com gânglios, plexos braquial, lombar e sacral, mediano, ulnar, radial, musculocutâneo, intercostais, femoral, ciático, tibial, fibular comum, trigêmeo V1–V3, facial, vago com ramos cardíacos e gástricos, ramo auricular, tronco simpático).
- **Modo Simulação:** bandeja de instrumentos (eletrodo TENS, agulha de EA com profundidade, sonda de pressão, eletrodo auricular, transdutor LIFU); o instrumento é aplicado clicando na pele ou no órgão-alvo; o nervo mais próximo e a distância em mm são calculados na anatomia real.
- **Monitor do paciente gamificado:** expressão facial pela EVA, FC, VFC (RMSSD), condutância da pele, frações Aβ/Aδ/Aα, semáforos de segurança, reflexos (contração, retirada) visíveis no corpo, eventos, pontos e medalhas.
- **Casos clínicos:** 5 casos fictícios (lombociatalgia L5/S1, neuralgia trigeminal V2, dor nociplástica com taVNS, neuropatia diabética, túnel do carpo) com origem da dor, mecanismo, dermátomos, condições que alteram o perfil anatômico e propostas terapêuticas; importação de novos casos em JSON (esquema axon-case/1) com validação e bloqueio de campos identificáveis (LGPD).
- **Passo a passo** com verificação automática de cada etapa e **desfecho hipotético** por Monte Carlo (N = 300, semente 42) com mediana, faixa 10–90 % e probabilidade de redução ≥ 30 % para 1 e 5 sessões, comparação entre propostas e as ramificações secundárias que mais pesaram.
- **Rede fisiológica ao vivo:** 23 nós e 37 conexões do campo físico às fibras, ao portão medular, aos opioides endógenos por frequência, à modulação descendente, à via colinérgica anti-inflamatória, ao tônus autonômico e aos desfechos, com referência por conexão.
- **Ramificação dos axônios no feixe (Nível 3):** plexo intrafascicular (axônios trocando de fascículo) e ramo colateral que leva um subconjunto identificado de fibras; colateral axonal emergindo no nó de Ranvier (Nível 4).
- `scripts/build_anatomy.py`: pipeline reprodutível BodyParts3D → pacotes binários quantizados (21 MB), dermátomos, marcos ósseos e trajetos nervosos.

### Científico
- O recrutamento no Modo Simulação usa o núcleo verificado; para eletrodos de superfície, o alvo são ramos cutâneos (1,2 mm + tecido adiposo) e só uma fração da corrente chega à fibra [PREMISSA]; fora de 0,3–1,5 mm, atenuação exponencial declarada [PREMISSA].
- Pesos, constantes de tempo e a EVA da rede fisiológica são [HIPÓTESE / EVIDÊNCIA EM INVESTIGAÇÃO]; não há predição clínica.

### Documentação
- Manual do Usuário: Modo Simulação, casos clínicos e anatomia real. Manual Técnico: pipeline anatômico, licença CC BY-SA 2.1 JP, rede fisiológica, esquema de casos.

## [0.2.0-alpha] — 2026-11-22

Hiper-realismo anatômico no palco 3D e entrega contínua: cada atualização aprovada nos testes chega sozinha à VPS, com versão e registro de alterações visíveis no app.

### Adicionado
- **Corpo inteiro anatômico (Nível 1):** pele modelada por varredura elíptica com dermátomos por vértice (V1–S5) e seleção por clique; esqueleto (crânio, 24 vértebras com discos, 12 pares de costelas com cartilagens, esterno, clavículas, escápulas, pelve, ossos longos, mãos e pés); órgãos (encéfalo com giros, cerebelo, coração, pulmões, rins, estômago); 29 pares de raízes com gânglios da raiz dorsal; plexos braquial e lombossacral; mediano, ulnar, radial, musculocutâneo, intercostais, femoral, obturatório, ciático, tibial e fibular; trigêmeo (V1/V2/V3) e facial; vago com ramos cardíacos e pulmonares; ramo auricular (ABVN); tronco simpático e gânglio celíaco.
- **Tecidos estratificados (Nível 2):** epiderme deformável com poros e pelos, derme com papilas e capilares, hipoderme com lóbulos adiposos, fáscia de colágeno, músculo estriado; feixe neurovascular (nervo, artéria e veias satélites) com corte histológico; dispositivos realistas (eletrodo de gel, agulha com cabo espiral, algômetro, transdutor focalizado, eletrodo SCS, fibra óptica); campo em cascas volumétricas e indentação da pele pela pressão.
- **Fascículo histológico (Nível 3):** corte transversal procedural (azul de toluidina) gerado da mesma amostra das fibras 3D; perineuro em lamelas; vasa nervorum; feixes de Remak; eletrodo cuff de platina e silicone; luva da função de ativação.
- **Nó de Ranvier (Nível 4):** mielina com lamelas e afunilamento paranodal, alças paranodais, canais NaV agrupados, microvilos de Schwann, núcleo da célula de Schwann, incisuras de Schmidt-Lanterman, neurofilamentos e mitocôndrias, potencial de ação saltatório.
- **Membrana (Nível 5):** fosfolipídios com duas caudas, colesterol, NaV (4 domínios × 6 hélices, S4 destacado), Piezo2 em hélice-propulsor, TRPV1 com repetições de anquirina, TRAAK; íons atravessando cada canal.
- **Texturas procedurais** (`textures.js`): pele, derme, gordura, músculo, colágeno, mielina, osso, córtex e vasos, com mapas normais; iluminação por ambiente (PMREM), ACES e sombras suaves.
- **Entrega contínua:** job `release` cria a versão (SemVer), a tag e o GitHub Release com as notas; o deploy só roda depois dele e confere que a VPS respondeu com a versão nova.
- **Atualização automática pela VPS** (`scripts/autoupdate.sh` + timer systemd a cada 2 min): aplica a última tag aprovada mesmo sem SSH, com rollback automático se a saúde falhar.
- **Janela “Atualizações” no app:** versão atual, data, commit e o registro completo de alterações; aviso de nova versão com botão para recarregar.
- `scripts/release.py`: gera `release.json`, sobe a versão a partir dos commits convencionais e escreve as notas.

### Alterado
- Enquadramento automático da câmera pela proporção da tela em todos os níveis.
- Níveis 2–5 construídos sob demanda e pré-carregados em segundo plano.
- Versão da API lida do arquivo `VERSION` (fonte única).

## [0.1.0-alpha] — 2026-11-21

Primeira versão executável. Ferramenta de pesquisa e ensino in silico — **não é dispositivo médico**.

### Adicionado
- **Núcleo biofísico verificado** (`backend/core/bio_model.py`): reimplementação fiel do Anexo G do livro —
  cadeia nodal de 41 nós, Euler explícito Δt = 1 µs, bordas de Neumann, pulso 100 µs + cauda 300 µs,
  Monte Carlo N = 20 000 com bootstrap 2 000 (semente 42). Recusa pedidos fora do domínio verificado
  (1–16 µm; 0,3–1,5 mm).
- **Regressão obrigatória** reproduzida: α = 1,1266; razão Aδ(3)/Aβ(9) a 1 mm = 3,2077; 2,17 a 0,5 mm;
  4,07 a 1,5 mm; razão de medianas 3,10 (IC 95 % 2,98–3,22); F_Aδ = 0,38 % com F_Aβ ≤ 10 %;
  sensibilidade a ρi 2,85–3,48. 28 testes (`pytest`).
- **4 fronteiras de segurança** (`core/safety.py`): Shannon (k), Pennes 0D + CEM43, MI/ISPTA.3, crônica.
- **Ruído térmico e ressonância estocástica** (`core/stochastic.py`): k_BT a 310 K; curva SNR × σ.
- **Modalidades integrativas** (`core/integrative.py`): eletroacupuntura, taVNS (mapa ABVN), acupressão —
  com etiquetas de procedência por saída.
- **Variações anatômicas** (`core/anatomy.py`): motor de regras [HIPÓTESE]; perfis anônimos (LGPD).
- **IA contextual** (`backend/app/ai.py`): tradutor (5 idiomas) e Axon Bot com failover entre provedores;
  fallback offline; a IA nunca gera números.
- **API FastAPI** (`/api/*`) com envelope de procedência, versão e semente em toda resposta.
- **Desktop macOS 3D** (`frontend/`): palco multiescala de 5 níveis, 8 mini-apps em janelas, painéis
  retráteis, Dock, seletor de 5 idiomas, Axon Bot.
- **Infra**: `docker-compose.yml`, `scripts/setup_vps.sh` (VPS compartilhada, proxy do host + certbot,
  Traefik opcional), `.github/workflows/deploy.yml` (testes → sync IA via `SERVIDOR_ENV` → deploy SSH).
- **Documentação**: manual do usuário, manual técnico e página de apresentação (`docs/`, `site/`).

### Limitações conhecidas
- Modelo **verificado, não validado** (ASME V&V 40). Membrana passiva; meio homogêneo; eletrodo pontual.
- Fibras C fora do modelo nodal mielinizado.
- Acupressão e preditor anatômico são regras ilustrativas [HIPÓTESE]; IA preditiva ainda não treinada.
- Salas WebRTC e grafos Neo4j são perfis opcionais em esqueleto.
