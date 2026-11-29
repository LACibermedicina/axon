/* axon · history.js — linha do tempo histórica conferida e documentação do estudo (material da
 * XIV Semana da Física, organizado). Módulo autônomo: estilos próprios (.axh-*), funciona na página
 * inicial (fundo claro), no simulador (fundo escuro) e nos manuais.
 * Regras: cada marco tem fonte; DOI/PMID só quando conferidos (PubMed, editora ou nota histórica).
 * Ferramenta de pesquisa e ensino — não é dispositivo médico. */
(function (g) {
  "use strict";
  const CAT = {
    fis: ["Física", "#d99a1e"], fisio: ["Fisiologia", "#1fa58b"], mod: ["Modelagem", "#8a6be0"], cli: ["Clínica", "#e0604a"],
    seg: ["Segurança", "#c97c5d"], tec: ["Tecnologia", "#4f8fd1"], axon: ["Este trabalho", "#c9a227"]
  };
  const D = d => `https://doi.org/${d}`, PM = p => `https://pubmed.ncbi.nlm.nih.gov/${p}/`;
  // Fio da classificação por diâmetro (1907–1944): conferido em Manzano, Giuliano e Nóbrega (2008), nas
  // páginas do Nobel de 1944 e nos registros das revistas. As demais datas seguem a apresentação do autor.
  const MANZANO = { c: "Manzano GM, Giuliano LMP, Nóbrega JAM. A brief historical note on the classification of nerve fibers. Arq Neuropsiquiatr 2008;66(1):117-9", doi: "10.1590/S0004-282X2008000100033" };
  const EV = [
    { y: 1791, c: "fisio", who: "Luigi Galvani", t: "Eletricidade animal", x: "A perna de rã se contrai quando o nervo recebe um estímulo elétrico: o nervo é um meio excitável.", f: "excitação por corrente", ref: { c: "Galvani L. De viribus electricitatis in motu musculari commentarius. 1791" } },
    { y: 1850, c: "fis", who: "Hermann von Helmholtz", t: "O impulso tem velocidade finita", x: "Mede o atraso da contração a partir de dois pontos do nervo da rã: algumas dezenas de metros por segundo.", f: "v = Δx / Δt", ref: { c: "Helmholtz H. 1850 (medida em nervo de rã)" } },
    { y: 1871, c: "fisio", who: "Louis-Antoine Ranvier", t: "Nós na bainha de mielina", x: "A mielina é interrompida em intervalos regulares, os nós de Ranvier: é por eles que o campo entra na fibra.", f: "hoje: L ≈ 100·D", ref: { c: "Ranvier L-A. 1871" } },
    { y: 1907, c: "fisio", who: "Gustaf Göthlin", t: "Primeira hipótese: fibra grossa conduz mais rápido", x: "Com base na fórmula de condução em cabo de W. Thomson, supõe que a velocidade cresce com a espessura da fibra, antes de existir instrumento para testar isso em troncos nervosos.", f: "v cresce com D", thread: 1, ref: { c: "Fundação Nobel. The Nobel Prize in Physiology or Medicine 1944 (resumo); Gasser HS. Mammalian nerve fibers. Nobel Lecture, 1945", url: "https://www.nobelprize.org/prizes/medicine/1944/summary/" } },
    { y: 1907, c: "fis", who: "Louis Lapicque", t: "Limiar e constante de tempo", x: "Trata a membrana como um circuito RC que dispara ao atingir um limiar: reobase e cronaxia.", f: "τ dV/dt = −V + R·I", ref: { c: "Lapicque L. 1907" } },
    { y: 1922, c: "tec", who: "Herbert Gasser e Joseph Erlanger", t: "O osciloscópio de raios catódicos no nervo", x: "Adaptam o osciloscópio de raios catódicos, com amplificador, para registrar a corrente de ação do nervo, rápida demais para o galvanômetro de corda.", f: "registro em µs", thread: 1, ref: { c: "Gasser HS, Erlanger J. A study of the action currents of nerve with the cathode ray oscillograph. Am J Physiol 1922;62:496-524" } },
    { y: 1924, c: "fisio", who: "Joseph Erlanger e Herbert Gasser (com George Bishop)", t: "O potencial de ação é composto", x: "Um único estímulo gera várias ondas que chegam em tempos diferentes; os picos são chamados α, β, γ e δ.", f: "α · β · γ · δ", thread: 1, ref: { c: "Erlanger J, Gasser HS, Bishop GH. The compound nature of the action current of nerve as disclosed by the cathode ray oscillograph. Am J Physiol 1924;70:624-66", also: MANZANO } },
    { y: 1927, c: "fisio", who: "Herbert Gasser e Joseph Erlanger", t: "Cada pico corresponde a um calibre", x: "Reconstroem a onda a partir da contagem de fibras por diâmetro e mostram que, em primeira aproximação, as fibras do grupo A conduzem com velocidade proporcional ao diâmetro. No mesmo ano, Erlanger mostra que nervos motores têm todos os picos e os puramente sensitivos não têm o α.", f: "v ∝ D", thread: 1, ref: { c: "Gasser HS, Erlanger J. The rôle played by the sizes of the constituent fibers of a nerve trunk in determining the form of its action potential wave. Am J Physiol 1927;80(3):522-47", doi: "10.1152/ajplegacy.1927.80.3.522", also: { c: "Erlanger J. The interpretation of the action potential in cutaneous and muscle nerves. Am J Physiol 1927;82(3):644-55" } } },
    { y: 1930, c: "fisio", who: "Joseph Erlanger e Herbert Gasser", t: "Grupos A, B e C", x: "Os picos rápidos passam a formar o grupo A; com registros mais longos e amplificação maior aparecem as elevações B e C, de condução lenta.", f: "A (α β γ δ) · B · C", thread: 1, ref: MANZANO },
    { y: 1937, c: "fisio", who: "Joseph Erlanger e Herbert Gasser", t: "Electrical Signs of Nervous Activity", x: "Livro das conferências Eldridge Reeves Johnson (1936) que consolida a análise do potencial composto e as características comparadas das fibras.", f: "", thread: 1, ref: { c: "Erlanger J, Gasser HS. Electrical Signs of Nervous Activity. Philadelphia: University of Pennsylvania Press; 1937" } },
    { y: 1939, c: "fis", who: "John Hursh · Gasser e Grundfest", t: "Velocidade × diâmetro, medida", x: "Hursh correlaciona a velocidade das fibras mais rápidas (8 a 117 m/s) com o diâmetro das maiores fibras em nervos de gato: a melhor curva é uma reta (≈ 6 m/s por µm). Gasser e Grundfest confirmam a relação por reconstrução do potencial.", f: "v ≈ 6·D", thread: 1, ref: { c: "Hursh JB. Conduction velocity and diameter of nerve fibers. Am J Physiol 1939;127(1):131-9", doi: "10.1152/ajplegacy.1939.127.1.131", also: { c: "Gasser HS, Grundfest H. Axon diameters in relation to the spike dimensions and the conduction velocity in mammalian A fibers. Am J Physiol 1939;127(2):393-414", doi: "10.1152/ajplegacy.1939.127.2.393" } } },
    { y: 1941, c: "fisio", who: "Herbert Gasser", t: "A classificação consolidada", x: "Revisão que relaciona picos, velocidades e diâmetros e fixa a divisão em A, B e C, do maior para o menor calibre. O componente γ do grupo A seria mais tarde reinterpretado.", f: "A > B > C", thread: 1, ref: { c: "Gasser HS. The classification of nerve fibers. Ohio J Sci 1941;41:145-59", also: MANZANO } },
    { y: 1943, c: "fisio", who: "David P. C. Lloyd", t: "Grupos I a IV", x: "A partir de reflexos no gato, propõe uma classificação própria dos aferentes por calibre e origem (I, II, III e IV), usada até hoje ao lado da de Erlanger e Gasser.", f: "Ia · Ib · II · III · IV", thread: 1, ref: { c: "Lloyd DPC. Neuron patterns controlling transmission of ipsilateral hind limb reflexes in cat. J Neurophysiol 1943;6(4):293-315", doi: "10.1152/jn.1943.6.4.293", also: MANZANO } },
    { y: 1944, c: "fisio", who: "Joseph Erlanger e Herbert Gasser", t: "Prêmio Nobel", x: "Fisiologia ou Medicina, pelas descobertas sobre as funções altamente diferenciadas das fibras nervosas isoladas.", f: "", thread: 1, ref: { c: "Fundação Nobel. The Nobel Prize in Physiology or Medicine 1944", url: "https://www.nobelprize.org/prizes/medicine/1944/summary/" } },
    { y: 1949, c: "fis", who: "Andrew Huxley e Robert Stämpfli", t: "Condução saltatória", x: "Demonstração experimental de que o impulso salta de nó em nó nas fibras mielinizadas: por que a mielina acelera.", f: "salto a cada L", ref: { c: "Huxley AF, Stämpfli R. Evidence for saltatory conduction in peripheral myelinated nerve fibres. J Physiol 1949;108(3):315-39", pmid: "16991863" } },
    { y: 1950, c: "fisio", who: "Herbert Gasser", t: "Fibras C da raiz dorsal", x: "Descreve as fibras amielínicas dos gânglios da raiz dorsal (d.r.C), com velocidades de cerca de 0,7 a 2,3 m/s.", f: "", ref: { c: "Gasser HS. Unmedullated fibers originating in dorsal root ganglia. J Gen Physiol 1950;33(6):651-90", doi: "10.1085/jgp.33.6.651", pmid: "15428610" } },
    { y: 1952, c: "mod", who: "Alan Hodgkin e Andrew Huxley", t: "A membrana ativa", x: "Correntes de Na⁺ e K⁺ dependentes de voltagem explicam o potencial de ação (Nobel de 1963). É o modelo que o núcleo do axon ainda não usa.", f: "C dV/dt = −Σ gᵢ(V − Eᵢ) + I", ref: { c: "Hodgkin AL, Huxley AF. A quantitative description of membrane current and its application to conduction and excitation in nerve. J Physiol 1952;117(4):500-44", doi: "10.1113/jphysiol.1952.sp004764", pmid: "12991237" } },
    { y: 1965, c: "cli", who: "Ronald Melzack e Patrick Wall", t: "Teoria do portão", x: "Fibras grossas modulam, na medula, a transmissão das finas: a razão de a analgesia elétrica mirar o tato.", f: "inibição por Aβ", ref: { c: "Melzack R, Wall PD. Pain mechanisms: a new theory. Science 1965;150(3699):971-9", doi: "10.1126/science.150.3699.971", pmid: "5320816" } },
    { y: 1967, c: "cli", who: "Patrick Wall e William Sweet", t: "Abolição temporária da dor", x: "Estimulação de nervos sensitivos com pulsos de 0,1 ms a 100 Hz, com a tensão subida até o formigamento, alivia dor crônica em pacientes: o uso clínico do desvio.", f: "dose pelo formigamento", ref: { c: "Wall PD, Sweet WH. Temporary abolition of pain in man. Science 1967;155(3758):108-9", doi: "10.1126/science.155.3758.108", pmid: "6015561" } },
    { y: 1976, c: "mod", who: "Donald McNeal", t: "Cadeia nodal sob campo externo", x: "Modelo de fibra mielinizada excitada por eletrodo externo: a base nodal do axon.", f: "Vₑ = −ρₑI / (4πR)", ref: { c: "McNeal DR. Analysis of a model for excitation of myelinated nerve. IEEE Trans Biomed Eng 1976;23(4):329-37", doi: "10.1109/tbme.1976.324593", pmid: "1278925" } },
    { y: 1986, c: "mod", who: "Frank Rattay", t: "Função de ativação", x: "O termo-fonte é a segunda diferença espacial de Vₑ: o nervo responde à curvatura do campo, e a fibra grossa mede essa curvatura com uma régua mais longa.", f: "fₙ ∝ Vₑ,ₙ₋₁ − 2Vₑ,ₙ + Vₑ,ₙ₊₁", ref: { c: "Rattay F. Analysis of models for external stimulation of axons. IEEE Trans Biomed Eng 1986;33(10):974-7", doi: "10.1109/TBME.1986.325670", pmid: "3770787" } },
    { y: 1992, c: "seg", who: "Robert Shannon", t: "Limite de carga segura", x: "Modelo de níveis seguros que relaciona carga por fase e densidade de carga: a fronteira eletroquímica.", f: "log D = k − log Q", ref: { c: "Shannon RV. A model of safe levels for electrical stimulation. IEEE Trans Biomed Eng 1992;39(4):424-6", doi: "10.1109/10.126616", pmid: "1592409" } },
    { y: 1999, c: "mod", who: "Frank Rattay", t: "O mecanismo básico", x: "Generaliza a função de ativação para neurônios inteiros e para o bloqueio.", f: "Δ²Vₑ em cabo e neurônio", ref: { c: "Rattay F. The basic mechanism for the electrical stimulation of the nervous system. Neuroscience 1999;89(2):335-46", doi: "10.1016/s0306-4522(98)00330-3", pmid: "10077317" } },
    { y: 2002, c: "mod", who: "McIntyre, Richardson e Grill", t: "Modelo MRG", x: "Fibra mielinizada com membrana ativa e internodo em duplo cabo: o próximo passo do axon.", f: "duplo cabo", ref: { c: "McIntyre CC, Richardson AG, Grill WM. Modeling the excitability of mammalian nerve fibers. J Neurophysiol 2002;87(2):995-1006", doi: "10.1152/jn.00353.2001", pmid: "11826063" } },
    { y: 2005, c: "tec", who: "Boyden, Zhang, Bamberg, Nagel e Deisseroth", t: "Optogenética", x: "Canal sensível à luz controla neurônios geneticamente marcados com precisão de milissegundos: seletividade molecular, sem contato.", f: "seletividade genética", ref: { c: "Boyden ES et al. Millisecond-timescale, genetically targeted optical control of neural activity. Nat Neurosci 2005;8(9):1263-8", doi: "10.1038/nn1525", pmid: "16116447" } },
    { y: 2008, c: "tec", who: "Assaf, Blumenfeld-Katzir, Yovel e Basser", t: "AxCaliber", x: "Estimativa da distribuição de calibres axonais por RM de difusão, validada contra histologia: caminho para a dose calculada pelo calibre.", f: "p(D) in vivo", ref: { c: "Assaf Y et al. AxCaliber: a method for measuring axon diameter distribution from diffusion MRI. Magn Reson Med 2008;59(6):1347-54", doi: "10.1002/mrm.21577", pmid: "18506799" } },
    { y: 2010, c: "tec", who: "Tufail et al.", t: "Ultrassom estimula o cérebro intacto", x: "Ultrassom pulsado transcraniano estimula circuitos no camundongo sem aquecimento mensurável, com resolução lateral de cerca de 2 mm.", f: "onda mecânica", ref: { c: "Tufail Y et al. Transcranial pulsed ultrasound stimulates intact brain circuits. Neuron 2010;66(5):681-94", doi: "10.1016/j.neuron.2010.05.008", pmid: "20547127" } },
    { y: 2019, c: "mod", who: "Pelot, Behrend e Grill", t: "O meio importa", x: "Em elementos finitos, a resistividade do perineuro e do endoneuro altera bastante os limiares (até cerca de 130 % com perineuro mais resistivo), mais nas fibras finas.", f: "ρ do perineuro e do endoneuro", ref: { c: "Pelot NA, Behrend CE, Grill WM. On the parameters used in finite element modeling of compound peripheral nerves. J Neural Eng 2019;16(1):016007", doi: "10.1088/1741-2552/aaeb0c", pmid: "30507555" } },
    { y: 2021, c: "tec", who: "Shi et al.", t: "Emissor optoacústico de fibra afilada", x: "Ultrassom com precisão espacial de 39,6 µm ativa neurônios isolados, mas a fonte encosta no tecido.", f: "luz → som", ref: { c: "Shi L et al. Non-genetic photoacoustic stimulation of single neurons by a tapered fiber optoacoustic emitter. Light Sci Appl 2021;10(1):143", doi: "10.1038/s41377-021-00580-z", pmid: "34257273" } },
    { y: 2022, c: "tec", who: "Duque et al.", t: "Sonogenética", x: "O canal humano TRPA1 torna neurônios sensíveis ao ultrassom, inclusive através do crânio intacto do camundongo.", f: "gene + ultrassom", ref: { c: "Duque M et al. Sonogenetic control of mammalian cells using exogenous Transient Receptor Potential A1 channels. Nat Commun 2022;13(1):600", doi: "10.1038/s41467-022-28205-y", pmid: "35140203" } },
    { y: 2026, c: "axon", who: "Lucas da Silva Teixeira", t: "axon.m3d.pro", x: "Preditor aberto de limiar por calibre, com simulador no navegador e código público.", f: "I ∝ D⁻¹·¹³ · Aδ/Aβ ≈ 3,2", ref: { c: "Este trabalho (XIV Semana da Física, Ibilce/UNESP)", url: "https://axon.m3d.pro" } }
  ];

  // ---- Tabela de fibras (valores típicos de livros-texto; as faixas variam entre fontes)
  const FIB = [
    ["Aα", "Ia, Ib", "13–20 µm", "sim", "70–120", "Músculos: motoneurônios α, fusos e órgãos tendinosos de Golgi", "Motricidade e propriocepção"],
    ["Aβ", "II", "6–12 µm", "sim", "30–70", "Pele e articulações: Meissner, Pacini, Ruffini", "Tato fino, pressão, vibração"],
    ["Aγ", "—", "5–8 µm", "sim", "15–30", "Fibras intrafusais (motoneurônios γ)", "Tônus muscular"],
    ["Aδ", "III", "1–5 µm", "sim", "12–30", "Pele, mucosas, periósteo (terminações livres)", "Dor rápida, frio, tato grosseiro"],
    ["B", "—", "< 3 µm", "sim", "3–15", "Autonômicas pré-ganglionares", "SNA pré-ganglionar"],
    ["C", "IV", "0,2–1,5 µm", "não", "0,5–2", "Pele, vísceras, vasos, pós-ganglionares", "Dor lenta, calor, coceira, SNA pós-ganglionar"]
  ];

  // ---- Documentação do estudo (XIV Semana da Física), organizada por tema
  const T = { lit: "LITERATURA", pre: "PREMISSA", der: "DERIVADO", mod: "RESULTADO DE MODELO · SEMENTE 42", hip: "HIPÓTESE / EVIDÊNCIA EM INVESTIGAÇÃO" };
  const DOC = [
    { id: "pergunta", ic: "?", t: "A pergunta", b: `<p class="axh-lead">Se a dor viaja por nervos, e nervos são elétricos, por que não se desliga a dor com eletricidade?</p><p>Resposta curta do estudo: porque a física acende o tato primeiro. A pergunta útil passa a ser <b>quanto, exatamente, para cada nervo</b>.</p>` },
    { id: "problema", ic: "⚡", t: "O problema: as fibras erradas respondem primeiro", b: `<p>A dor viaja pelas fibras mais finas do corpo (Aδ e C). Um estímulo externo acende primeiro as mais grossas (Aβ, do tato): é o <b>recrutamento inverso</b>, em que o limiar de ativação cai com o diâmetro. Quando a corrente chega à dose tolerável, motoras e táteis já estão acesas e as da dor ainda não. <b>O problema é de acesso, não de potência.</b></p>
      <p>O desvio histórico foi a teoria do portão (Melzack e Wall, 1965): ativar Aβ fecha um portão na medula. É o princípio da TENS e da estimulação medular. Funciona, e por isso o obstáculo de fundo ficou sessenta anos sem solução. <span class="axh-tag lit">${T.lit}</span></p>` },
    { id: "fisica", ic: "∂²", t: "A física: o nervo responde à curvatura do campo", b: `<p>O que despolariza um nó de Ranvier é a <b>diferença entre vizinhos</b>, não o valor do potencial: f<sub>n</sub> ∝ V<sub>e,n−1</sub> − 2V<sub>e,n</sub> + V<sub>e,n+1</sub> (Rattay, 1986). Um campo uniforme, por maior que seja, não despolariza nada.</p>
      <p>A fibra grossa tem nós mais afastados (L ≈ 100·D): mede a mesma curva com uma régua mais longa e vê um degrau maior. A causa é geométrica, não fisiológica. <span class="axh-tag lit">${T.lit}</span></p>` },
    { id: "metodo", ic: "▦", t: "Método: um modelo pequeno, com fontes rastreáveis", b: `<ol class="axh-steps"><li><b>Entrada:</b> distribuição de calibres p(D), distância r, duração do pulso t<sub>p</sub>.</li><li><b>Grade:</b> 41 nós de Ranvier, membrana passiva, fonte pontual; Euler explícito com Δt = 1 µs.</li><li><b>Limiar:</b> regime linear, I<sub>lim</sub> = V<sub>lim</sub>/h.</li><li><b>Monte Carlo:</b> 20 000 fibras, semente 42.</li><li><b>Recrutamento:</b> F<sub>k</sub>(I) por classe.</li><li><b>Janela:</b> Aδ com no máximo 10 % de Aβ.</li><li><b>Incerteza:</b> bootstrap com 2 000 reamostragens → IC 95 %.</li></ol>
      <table class="axh-tbl"><tr><th>Parâmetro</th><th>Valor</th><th>Procedência</th></tr>
      <tr><td>Geometria</td><td>d = 0,7·D · L = 100·D · nó de 2,5 µm</td><td><span class="axh-tag lit">${T.lit}</span></td></tr>
      <tr><td>Membrana</td><td>c<sub>m</sub> = 2 µF/cm² · g<sub>L</sub> = 30,3 mS/cm²</td><td><span class="axh-tag lit">${T.lit}</span> McNeal 1976</td></tr>
      <tr><td>Axoplasma</td><td>ρ<sub>i</sub> = 110 Ω·cm (testado de 70 a 150)</td><td><span class="axh-tag lit">${T.lit}</span></td></tr>
      <tr><td>Meio externo</td><td>ρ<sub>e</sub> = 300 Ω·cm (não afeta as razões)</td><td><span class="axh-tag pre">${T.pre}</span></td></tr>
      <tr><td>Limiar</td><td>V<sub>lim</sub> = 20 mV (afeta a escala absoluta)</td><td><span class="axh-tag pre">${T.pre}</span></td></tr>
      <tr><td>Pulso</td><td>retangular de 100 µs</td><td><span class="axh-tag pre">${T.pre}</span></td></tr></table>
      <p><b>Verificação:</b> 41 → 81 nós muda o limiar em menos de 0,5 %; Δt → 0,25 µs, em menos de 1 %; o passo de 1 µs fica cerca de 7× abaixo do limite de estabilidade de Euler, Δt &lt; C/(g + 4G<sub>a</sub>) ≈ 7 µs; as razões independem de ρ<sub>e</sub>. Verificado não é validado: só razões e tendências são interpretáveis. <span class="axh-tag der">${T.der}</span></p>` },
    { id: "resultados", ic: "↘", t: "Resultados do modelo", b: `<div class="axh-kpis"><div><b>I ∝ D<sup>−1,13</sup></b><span>o limiar cai com o calibre em lei de potência (1 a 16 µm, a 1 mm)</span></div><div><b>3,2×</b><span>Aδ (3 µm) precisa de 3,2 vezes a corrente de Aβ (9 µm) a 1 mm · 2,2× a 0,5 mm · 4,1× a 1,5 mm</span></div><div><b>0,38 %</b><span>das Aδ recrutadas quando 10 % das Aβ já estão: não há janela de seletividade invertida por amplitude</span></div><div><b>3,10</b><span>razão das medianas no fascículo simulado (0,25 mA Aβ × 0,78 mA Aδ; IC 95 % 2,98–3,22)</span></div></div>
      <p>Limiares a 1 mm com pulso de 100 µs: 5,61 mA (1 µm), 0,30 mA (9 µm), 0,21 mA (16 µm). As curvas para outras distâncias são paralelas: a distância desloca o limiar, mas quase não muda o expoente. A razão é estável para ρ<sub>i</sub> de 70 a 150 Ω·cm. <span class="axh-tag mod">${T.mod}</span></p>
      <p class="axh-note">Premissa frágil: a composição do fascículo é hipotética (40 % Aβ ~ N(9; 1,5) µm; 60 % Aδ ~ N(3; 0,8) µm). O simulador recalcula estes números ao vivo com o mesmo núcleo. <span class="axh-tag pre">${T.pre}</span></p>` },
    { id: "ultrassom", ic: "≋", t: "E se mirássemos uma fibra só? O custo do ultrassom", b: `<p>λ = c/f, com c ≈ 1500 m/s. A 1,5 MHz o foco tem cerca de 1 mm e contém da ordem de 10 000 axônios. Para λ = 10 µm seria preciso ≈ 150 MHz, e a atenuação (≈ 0,5 dB/cm por MHz) chega a ≈ 75 dB/cm: a onda vira calor antes de chegar ao nervo. Vencer a difração aciona a atenuação. <span class="axh-tag der">${T.der}</span></p>
      <ul class="axh-ul"><li><b>Difração:</b> o foco nunca fica menor que a onda.</li><li><b>Atenuação:</b> encurtar a onda a converte em calor.</li><li><b>Amortecimento:</b> em meio viscoso não há ressonância afiada, nem seleção por frequência.</li><li><b>Escala molecular:</b> canais vibram em GHz–THz, muito acima do ultrassom.</li></ul>` },
    { id: "seguranca", ic: "⛨", t: "Quatro fronteiras de segurança, simultâneas", b: `<table class="axh-tbl"><tr><th>Fronteira</th><th>Critério de referência</th><th>Fonte</th></tr>
      <tr><td>Eletroquímica</td><td>Shannon: log D = k − log Q, com k &lt; 1,75</td><td>Shannon 1992; McCreery 1990</td></tr>
      <tr><td>Térmica</td><td>ΔT ≤ 2 °C ou dose ≤ 2 CEM43 em tecido cerebral</td><td>Consenso ITRUSST 2025</td></tr>
      <tr><td>Mecânica</td><td>MI ≤ 1,9 e I<sub>SPTA.3</sub> ≤ 720 mW/cm²</td><td>FDA 2019</td></tr>
      <tr><td>Biológica</td><td>Reação glial e fibrose em implante crônico; sem limite consensual</td><td>—</td></tr></table>
      <p>Basta uma falhar. O limite de 720 mW/cm² descreve a segurança do imageamento, não a fronteira da neuromodulação terapêutica. A apresentação cita um bloqueio reversível do ciático de rato a 1,5 MHz com I<sub>SPTA</sub> de 1436 W/cm², sem seletividade por nociceptor demonstrada (Sangwan et al., 2026). <span class="axh-tag lit">${T.lit}</span></p>
      <p class="axh-note">Sangwan et al. (2026) é citado conforme a apresentação do autor; não foi localizado no PubMed em 29/11/2026.</p>` },
    { id: "estado", ic: "◎", t: "Onde a barreira já caiu, e a que preço", b: `<p>Um emissor optoacústico de fibra afilada estimula neurônios isolados com precisão de 39,6 µm (Shi et al., 2021), mas a fonte encosta no tecido: troca-se um problema físico por um problema cirúrgico. Sem contato, a via aberta é molecular: optogenética (Boyden et al., 2005) e sonogenética (Duque et al., 2022), ainda pré-clínicas. <span class="axh-tag lit">${T.lit}</span></p>` },
    { id: "limites", ic: "!", t: "Limitações declaradas", b: `<ul class="axh-ul"><li><b>Membrana passiva:</b> sem canais dependentes de voltagem, não prevê disparo, propagação, bloqueio anódico nem pós-potenciais.</li><li><b>Meio homogêneo:</b> eletrodo pontual; perineuro, anisotropia e fluido real ignorados. O perineuro desvia a maior parte da corrente: é a primeira simplificação a substituir.</li><li><b>Fascículo hipotético:</b> fibras B e C fora do estudo; diâmetros sorteados, não histológicos.</li><li><b>Verificado, não validado:</b> sem confronto com dados experimentais independentes; correntes absolutas são ordens de grandeza.</li><li>Levantamento narrativo com critérios declarados (82 referências), sujeito a viés de seleção; revisão sistemática (PRISMA-P/S, SYRCLE, ASME V&V 40, GRADE) protocolada, não executada.</li></ul>` },
    { id: "escada", ic: "⇧", t: "Como se testa isso, e em que ordem", b: `<table class="axh-tbl"><tr><th>Fase</th><th>O quê</th><th>Passa se</th></tr>
      <tr><td>0 · In silico</td><td>MRG completo em NEURON; elementos finitos; ASME V&V 40</td><td>convergência e reprodução de limiares publicados</td></tr>
      <tr><td>1 · Bancada / phantom</td><td>hidrofone em gel; mapas de pressão e ΔT</td><td>erro de posição &lt; 0,2 mm e ΔT &lt; 1 °C</td></tr>
      <tr><td>2 · Ex vivo</td><td>ciático isolado; potencial de ação composto</td><td>razão de limiares medida × prevista (3,1)</td></tr>
      <tr><td>3 · In vivo (animal)</td><td>modelo de dor em roedor; histologia de segurança</td><td>analgesia reversível sem lesão; CEUA prévia</td></tr></table>
      <p>Hipóteses: H1, expoente entre 1,0 e 1,4; H2, sem janela invertida por amplitude; H3, a dose atinge as fronteiras de segurança antes. Nenhuma fase começa sem o critério da anterior. Fases 0 e 1 dispensam apreciação ética (Res. CNS 510/2016); fases 2 e 3 exigem CEUA aprovada. Sem humanos. <span class="axh-tag hip">${T.hip}</span></p>
      <p class="axh-note">Escopo deste portal: o axon cobre a simulação in silico. Bancada, ex vivo e in vivo pertencem a um projeto vinculado, sujeito à aprovação das entidades responsáveis.</p>` },
    { id: "proximos", ic: "→", t: "Próximos passos", b: `<ul class="axh-ul"><li><b>Ampliar o modelo:</b> membrana ativa (MRG em NEURON), fibras B e C, elementos finitos com perineuro e endoneuro, forma de pulso, frequência e temperatura.</li><li><b>Fluidos e interação não invasiva:</b> o líquido endoneural define ρ<sub>e</sub> e carrega a energia do ultrassom (força de radiação, fluxo, calor viscoso, cavitação). Como isso muda limiar e seletividade?</li><li><b>Dose pelo nervo:</b> estimar o calibre por RM de difusão (AxCaliber) e derivar o estímulo, em vez de ajustá-lo pela resposta do paciente.</li><li>Medir a razão de limiares ex vivo e confrontá-la com 3,1.</li></ul>` },
    { id: "conclusao", ic: "✓", t: "Conclusão", b: `<div class="axh-kpis"><div><b>3,2× · 0,38 %</b><span>escolher a dor pela intensidade não funciona: a razão é geométrica, não tecnológica</span></div><div><b>150 MHz · 75 dB/cm</b><span>onda externa não resolve uma fibra única; o mais perto disso exige fonte encostada no tecido</span></div><div><b>RM de difusão → dose</b><span>estimar o calibre e derivar o estímulo</span></div></div>` }
  ];
  const GLOS = [
    ["fis", "Função de ativação", "Segunda diferença espacial do potencial extracelular nos nós, Vₑ,ₙ₋₁ − 2Vₑ,ₙ + Vₑ,ₙ₊₁: o termo que despolariza a fibra (Rattay)."],
    ["fis", "Potencial extracelular (Vₑ)", "Potencial criado no meio pelo eletrodo; para fonte pontual em meio homogêneo, Vₑ = −ρₑI/(4πR)."],
    ["fis", "Resistividade (ρ)", "Quanto um meio se opõe à corrente. ρᵢ: axoplasma (110 Ω·cm); ρₑ: meio externo (300 Ω·cm, premissa)."],
    ["fis", "Regime linear", "Abaixo do limiar a membrana passiva responde proporcionalmente à corrente: dobrar I dobra V."],
    ["fis", "Difração", "A onda não se concentra num ponto menor que cerca de meio comprimento de onda: limita o tamanho do foco."],
    ["fis", "Atenuação", "Perda de amplitude ao atravessar o tecido; cresce com a frequência (≈ 0,5 dB/cm por MHz)."],
    ["fis", "Cavitação", "Formação e oscilação ou colapso de microbolhas sob pressão acústica negativa."],
    ["fisio", "Nó de Ranvier", "Trecho curto (≈ 2,5 µm) sem mielina onde ficam os canais iônicos e por onde o campo entra."],
    ["fisio", "Internodo (L)", "Distância entre nós, ≈ 100 vezes o diâmetro da fibra."],
    ["fisio", "Mielina e razão g", "Bainha isolante; a razão g = d/D entre diâmetro interno e externo vale ≈ 0,7."],
    ["fisio", "Limiar de ativação", "Menor corrente que leva a membrana ao potencial crítico (aqui, 20 mV acima do repouso)."],
    ["fisio", "Reobase e cronaxia", "Corrente mínima com pulso longo e o tempo de pulso que exige o dobro dela."],
    ["fisio", "Recrutamento inverso", "Estímulo externo ativa primeiro as fibras grossas, o inverso da ordem natural."],
    ["fisio", "Potencial de ação composto", "Soma dos disparos de muitas fibras de um nervo; revelou as classes A, B e C."],
    ["fisio", "Perineuro e endoneuro", "Bainha resistiva em volta de cada fascículo e tecido conjuntivo com fluido entre as fibras."],
    ["cli", "Teoria do portão", "Fibras grossas inibem, na medula, a transmissão das finas (Melzack e Wall, 1965)."],
    ["cli", "TENS", "Estimulação elétrica nervosa transcutânea: eletrodos na pele ativam fibras Aβ para aliviar dor."],
    ["mod", "Equação do cabo (nodal)", "Balanço de corrente em cada nó: capacitiva, de fuga, axial entre vizinhos e a vinda do campo externo."],
    ["mod", "Euler explícito", "Integração passo a passo, V(t+Δt) = V + Δt·dV/dt; estável se Δt < C/(g + 4Gₐ)."],
    ["mod", "Verificação × validação", "Verificar: resolver certo as equações. Validar: as equações descreverem o mundo, por confronto com dados."],
    ["mod", "Modelo MRG", "Fibra mielinizada com membrana ativa (McIntyre, Richardson e Grill, 2002)."],
    ["est", "Monte Carlo", "Sortear muitas fibras (aqui 20 000) para obter a distribuição dos limiares."],
    ["est", "Bootstrap", "Reamostrar os dados (2 000 vezes) para estimar intervalos de confiança."],
    ["est", "Semente", "Número que inicia o gerador pseudoaleatório (42): mesma semente, mesmo resultado."],
    ["est", "Janela de seletividade", "Faixa de corrente que ativa uma classe sem ativar outra; aqui, Aδ com no máximo 10 % de Aβ."],
    ["seg", "Relação de Shannon", "log D = k − log Q: combinações de carga e densidade de carga seguras se k < 1,75."],
    ["seg", "Índice mecânico (MI)", "Pressão negativa de pico dividida pela raiz da frequência; limite diagnóstico de 1,9."],
    ["tec", "AxCaliber", "Técnica de RM de difusão que estima a distribuição de calibres axonais."]
  ];
  CAT.est = ["Estatística", "#b86b9c"];

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const link = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
  function refHTML(r) {
    if (!r) return "";
    const one = q => `${esc(q.c)}${q.doi ? ` · ${link(D(q.doi), "DOI " + esc(q.doi))}` : ""}${q.pmid ? ` · ${link(PM(q.pmid), "PMID " + q.pmid)}` : ""}${q.url ? ` · ${link(q.url, "fonte")}` : ""}`;
    return one(r) + (r.also ? `<br>${one(r.also)}` : "");
  }
  function css() {
    if (document.getElementById("axh-css")) return;
    const s = document.createElement("style"); s.id = "axh-css";
    s.textContent = `.axh{--axh-line:rgba(127,140,155,.35);--axh-soft:rgba(127,140,155,.10);font-size:14px;line-height:1.5}
.axh a{color:inherit;text-decoration:underline;text-decoration-color:rgba(127,140,155,.6)}
.axh-chips{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 12px}.axh-chip{border:1px solid var(--axh-line);background:transparent;color:inherit;border-radius:999px;padding:3px 10px;font:inherit;font-size:12px;cursor:pointer}
.axh-chip.on{background:var(--axh-soft);font-weight:600}.axh-chip i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:5px;vertical-align:0}
.axh-thread{border:1px solid var(--axh-line);border-left:4px solid #1fa58b;border-radius:10px;padding:10px 14px;margin:0 0 14px;background:var(--axh-soft)}
.axh-thread h4{margin:0 0 4px;font-size:14px}.axh-thread p{margin:0;font-size:13px}
.axh-tl{position:relative;margin:0;padding:0 0 0 22px;list-style:none}.axh-tl:before{content:"";position:absolute;left:7px;top:4px;bottom:4px;width:2px;background:var(--axh-line)}
.axh-ev{position:relative;margin:0 0 12px}.axh-ev:before{content:"";position:absolute;left:-20px;top:6px;width:10px;height:10px;border-radius:50%;background:var(--c);box-shadow:0 0 0 3px var(--axh-soft)}
.axh-ev.th:before{width:12px;height:12px;left:-21px;top:5px;box-shadow:0 0 0 3px rgba(31,165,139,.35)}
.axh-yr{font-weight:700;font-variant-numeric:tabular-nums;margin-right:6px}.axh-ct{font-size:11px;text-transform:uppercase;letter-spacing:.04em;color:var(--c);font-weight:700}
.axh-ev h5{margin:2px 0;font-size:14px}.axh-ev .who{opacity:.75;font-size:12.5px}.axh-ev p{margin:3px 0;font-size:13px}
.axh-f{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;background:var(--axh-soft);border-radius:6px;padding:1px 6px;display:inline-block;margin:2px 0}
.axh-ref{font-size:11.5px;opacity:.8;margin-top:3px}
.axh-doc details{border:1px solid var(--axh-line);border-radius:10px;margin:0 0 8px;background:var(--axh-soft)}
.axh-doc summary{cursor:pointer;padding:9px 12px;font-weight:600;list-style:none;display:flex;gap:10px;align-items:center}.axh-doc summary::-webkit-details-marker{display:none}
.axh-doc summary .ic{display:inline-grid;place-items:center;min-width:26px;height:26px;border-radius:8px;background:rgba(31,165,139,.18);font-size:13px}
.axh-doc details>div{padding:0 14px 10px}.axh-doc p{margin:6px 0}.axh-lead{font-size:16px;font-weight:600}
.axh-tbl{border-collapse:collapse;width:100%;font-size:12.5px;margin:6px 0}.axh-tbl th,.axh-tbl td{border-bottom:1px solid var(--axh-line);padding:5px 6px;text-align:left;vertical-align:top}
.axh-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;margin:6px 0}.axh-kpis div{border:1px solid var(--axh-line);border-radius:10px;padding:8px 10px}
.axh-kpis b{display:block;font-size:17px}.axh-kpis span{font-size:12px;opacity:.85}
.axh-steps,.axh-ul{margin:6px 0;padding-left:20px}.axh-steps li,.axh-ul li{margin:2px 0}.axh-note{font-size:12px;opacity:.8}
.axh-tag{display:inline-block;font-size:10px;font-weight:700;letter-spacing:.03em;border-radius:5px;padding:1px 5px;border:1px solid currentColor;opacity:.85;vertical-align:1px}
.axh-tag.lit{color:#1f8fb0}.axh-tag.pre{color:#c9822a}.axh-tag.der{color:#7a6bd6}.axh-tag.mod{color:#1fa58b}.axh-tag.hip{color:#d0604a}
.axh-gl{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px}.axh-gl div{border:1px solid var(--axh-line);border-radius:8px;padding:7px 9px;font-size:12.5px}.axh-gl b{display:block;font-size:13px}
.axh-q{width:100%;max-width:340px;padding:6px 10px;border-radius:8px;border:1px solid var(--axh-line);background:transparent;color:inherit;font:inherit;margin:0 0 10px}`;
    document.head.appendChild(s);
  }

  function timeline(host, opt) {
    css(); opt = opt || {}; const st = { cat: "all" };
    const cats = ["all", ...Object.keys(CAT).filter(k => EV.some(e => e.c === k))];
    host.classList.add("axh");
    const draw = () => {
      const list = EV.filter(e => st.cat === "all" || (st.cat === "thread" ? e.thread : e.c === st.cat));
      host.innerHTML = `${opt.thread === false ? "" : `<div class="axh-thread"><h4>Como nasceu o critério diâmetro ↔ velocidade (1907–1944)</h4><p>Göthlin supõe a relação em 1907; o osciloscópio de raios catódicos (1922) revela o potencial composto (1924); Gasser e Erlanger ligam cada pico a um calibre (1927) e agrupam as fibras em A, B e C (1930); Hursh mede a reta velocidade × diâmetro (1939); Gasser consolida a classificação (1941) e Lloyd propõe os grupos I a IV (1943). Nobel em 1944. Os marcos desse fio aparecem com contorno verde.</p></div>`}
        <div class="axh-chips">${[...cats.slice(0, 1), "thread", ...cats.slice(1)].map(k => `<button class="axh-chip${st.cat === k ? " on" : ""}" data-k="${k}">${k === "all" ? "Todos" : k === "thread" ? "Classificação das fibras" : `<i style="background:${CAT[k][1]}"></i>${CAT[k][0]}`}</button>`).join("")}</div>
        <ol class="axh-tl">${list.map(e => `<li class="axh-ev${e.thread ? " th" : ""}" style="--c:${CAT[e.c][1]}"><span class="axh-yr">${e.y}</span><span class="axh-ct">${CAT[e.c][0]}</span><h5>${esc(e.t)}</h5><div class="who">${esc(e.who)}</div><p>${esc(e.x)}</p>${e.f ? `<span class="axh-f">${esc(e.f)}</span>` : ""}<div class="axh-ref">${refHTML(e.ref)}</div></li>`).join("")}</ol>`;
      host.querySelectorAll(".axh-chip").forEach(b => b.onclick = () => { st.cat = b.dataset.k; draw(); });
    };
    draw(); return host;
  }
  function docs(host, opt) {
    css(); opt = opt || {}; host.classList.add("axh", "axh-doc");
    const open = new Set(opt.open || ["pergunta", "resultados"]);
    host.innerHTML = DOC.map(s => `<details${open.has(s.id) ? " open" : ""} id="axh-${s.id}"><summary><span class="ic">${s.ic}</span>${esc(s.t)}</summary><div>${s.b}</div></details>`).join("")
      + (opt.fibers === false ? "" : `<details id="axh-fibras"><summary><span class="ic">≡</span>Seis tipos de fibra, uma regra: mais grossa, mais rápida</summary><div><table class="axh-tbl"><tr><th>Fibra</th><th>Lloyd</th><th>Diâmetro</th><th>Mielina</th><th>Velocidade (m/s)</th><th>Onde</th><th>Função</th></tr>${FIB.map(r => `<tr>${r.map(v => `<td>${esc(v)}</td>`).join("")}</tr>`).join("")}</table><p class="axh-note">Valores típicos de livros-texto; as faixas variam entre fontes. O mesmo diâmetro que dá velocidade também facilita o acesso do estímulo elétrico, e esse é o problema.</p></div></details>`)
      + (opt.glossary === false ? "" : `<details id="axh-glossario"><summary><span class="ic">Aa</span>Glossário</summary><div><input class="axh-q" placeholder="Filtrar termos…" aria-label="Filtrar o glossário"><div class="axh-gl">${GLOS.map(([c, t, d]) => `<div data-s="${esc((t + " " + d).toLowerCase())}"><b>${esc(t)}</b><span class="axh-ct" style="--c:${(CAT[c] || CAT.mod)[1]};color:var(--c)">${(CAT[c] || CAT.mod)[0]}</span><br>${esc(d)}</div>`).join("")}</div></div></details>`);
    const q = host.querySelector(".axh-q"); if (q) q.oninput = () => { const v = q.value.trim().toLowerCase(); host.querySelectorAll(".axh-gl>div").forEach(d => d.style.display = !v || d.dataset.s.includes(v) ? "" : "none"); };
    return host;
  }
  g.AxonHistory = { EVENTS: EV, DOC, FIB, GLOS, CAT, timeline, docs, refHTML };
  // montagem automática: <div data-axon-history="timeline|docs"></div>
  const auto = () => document.querySelectorAll("[data-axon-history]").forEach(el => { if (el.dataset.axhDone) return; el.dataset.axhDone = "1"; (el.dataset.axonHistory === "docs" ? docs : timeline)(el); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", auto); else auto();
})(window);
