#!/usr/bin/env python3
"""Reorganiza docs/manual-usuario.html por tema (v0.16): as seções por versão (v0.8–v0.16) são
distribuídas nos capítulos de cada assunto, os trechos desatualizados são reescritos e o índice é refeito.
Uso único (idempotente só sobre a versão anterior à reorganização)."""
import re, pathlib, sys

P = pathlib.Path(__file__).resolve().parents[1] / "docs" / "manual-usuario.html"
s = P.read_text(encoding="utf-8")
if 'id="estudar"' in s:
    sys.exit("já reorganizado")

head, rest = s.split('<main>', 1)
main, tail = rest.split('</main>', 1)
SEC = {m.group(1): m.group(0) for m in re.finditer(r'<section id="([^"]+)"[^>]*>[\s\S]*?</section>', main)}

def inner(sid):
    h = SEC[sid]
    h = re.sub(r'^<section id="[^"]+"[^>]*>\s*', '', h); h = re.sub(r'\s*</section>$', '', h)
    return h

def untag(h):  # tira o selo de versão dos títulos
    return re.sub(r'\s*<span class="mono">v0\.\d+</span>', '', re.sub(r'\s*v0\.\d+(?=</h2>)', '', h))

def demote(h):
    return h.replace('<h3', '<h4').replace('</h3>', '</h4>').replace('<h2', '<h3').replace('</h2>', '</h3>')

def parts(sid):
    """Divide uma seção em {título do h3: html do h3 até o próximo h3}; '_intro' é o que vem antes."""
    body = re.sub(r'^\s*<h2>[\s\S]*?</h2>', '', inner(sid))
    out, chunks = {}, re.split(r'(?=<h3>)', body)
    out["_intro"] = chunks[0]
    for c in chunks[1:]:
        t = re.sub(r'<[^>]+>', '', re.match(r'<h3>([\s\S]*?)</h3>', c).group(1)).strip()
        out[t] = c
    return out

def sec(sid, title, body):
    return f'<section id="{sid}">\n  <h2>{title}</h2>\n{body}\n</section>\n'

V11, V12, V13, V14, V15, V16 = parts("v011"), parts("v012"), inner("v013"), parts("v014"), parts("v015"), inner("v016")
pick = lambda d, prefix: next(v for k, v in d.items() if k.startswith(prefix))

# ---------------------------------------------------------------- Começar
acesso = sec("acesso", "Primeiros passos", '''  <ol class="steps">
    <li><b>Abra</b> <a href="https://axon.m3d.pro">https://axon.m3d.pro</a> num navegador com WebGL (Chrome, Edge, Firefox ou Safari atuais). Não há instalação. A página inicial apresenta o projeto: o diorama 3D (o controle <b>Intensidade do estímulo</b> mostra as fibras do tato, Aβ, disparando antes das da dor, Aδ), a <b>prova de conceito</b> com o núcleo do modelo em 31 linhas, <b>o estudo</b> apresentado na Semana da Física, a <b>linha do tempo</b> das pesquisas, as novidades e os atalhos <b>Entrar pelo seu contexto</b>.</li>
    <li><b>Entre no simulador</b> por <b>Ir para o simulador</b> (<span class="mono">/simulador.html</span>) ou por um dos atalhos de contexto. Uma tela de carga mostra a porcentagem e cada etapa; em poucos segundos a interação é liberada (veja <a href="#carga">Carregamento</a>).</li>
    <li><b>Escolha o contexto</b> na primeira visita: quem você é (fisioterapeuta, médico, estudante, físico) e o procedimento (acupuntura, auriculoterapia, TENS…). A interface passa a mostrar as funções relacionadas; <b>Pular</b> abre a interface completa. Dá para trocar a qualquer momento pelo chip no topo (veja <a href="#contexto">Seu contexto</a>).</li>
    <li><b>Idioma:</b> clique numa das bandeiras do canto superior direito (🇨🇳 Mandarim, 🇪🇸 Espanhol, 🇬🇧 Inglês, 🇮🇳 Hindi, 🇧🇷 Português). A escolha fica salva neste navegador.</li>
    <li><b>Conexão:</b> o indicador ao lado da versão mostra se o servidor está conectado (IA do Axon Bot, da tradução e do assistente ativas) ou <i>offline</i>. Offline, tudo o que é cálculo continua funcionando no navegador.</li>
    <li><b>Comece a explorar:</b> clique num ponto do corpo, gire com o mouse e use a roda para descer de escala, ou abra a <b>Bandeja</b> de instrumentos e aplique um deles na pele.</li>
    <li><b>Celular ou tablet:</b> o modelo ocupa a tela; os painéis abrem como gavetas pela barra inferior e as janelas como folhas.</li>
  </ol>''')

contexto = sec("contexto", "Seu contexto: profissão e procedimento", untag(re.sub(r'^\s*<h2>[\s\S]*?</h2>', '', V16)) + '''
  <h3>O que muda e o que não muda</h3>
  <ul>
    <li><b>Muda:</b> os aplicativos do Dock, os ícones da área de trabalho, os botões de modalidade (só as do procedimento) e, para estudantes, o cartão de variações teciduais some. A modalidade e o instrumento da bandeja passam a ser os do procedimento.</li>
    <li><b>Não muda:</b> nenhum cálculo. Limiares, frações, segurança e desfechos são os mesmos em todos os contextos.</li>
    <li><b>Painel Seu contexto</b> (no painel de propriedades, à direita): atalhos para o instrumento na bandeja, a aba do atlas (mapa ou aurículo), o cenário terapêutico em Variações, o capítulo do livro e as janelas da profissão; avisos de premissa do procedimento; e a caixa <b>Mostrar a interface completa</b>.</li>
  </ul>''')

tela = SEC["tela"]
tela = tela.replace("<p>A ilustração do topo numera as dez áreas fixas do ambiente. Use esta tabela como legenda.</p>",
                    "<p>A ilustração do topo numera as dez áreas fixas do ambiente; as linhas 11 a 14 descrevem os elementos acrescentados nas versões recentes. O que aparece em algumas áreas depende do <a href=\"#contexto\">contexto</a> escolhido.</p>")
tela = re.sub(r'(<td>5</td><td>[^<]*</td><td>)[^<]*', r'\1TENS, SCS, EA, acupressão, taVNS, LIFU, TI, histotripsia e optoacústica; com um contexto escolhido, só as do procedimento.', tela)
tela = re.sub(r'(<td>8</td><td>[^<]*</td><td>)[^<]*', r'\1Abre os mini-apps, as atualizações e os manuais; com um contexto escolhido, só os da profissão.', tela)
tela = tela.replace("</table></div>", '''<tr><td>11</td><td>Barra superior</td><td>▶ Simulação, chip do contexto (ex.: “🩺 Fisioterapeuta · TENS ▾”), versão e conexão; grupos Teoria, Caso, Experimento, Anatomia e Vista; Iniciar testes.</td></tr>
    <tr><td>12</td><td>Ícones da área de trabalho</td><td>Novo caso, Paciente, Instrumentos (bandeja), Análise, Variações, Conceito e História, filtrados pelo contexto.</td></tr>
    <tr><td>13</td><td>Painel de propriedades</td><td>Seção do painel direito onde abrem Seu contexto, o cartão do paciente, a explicação, o registro de testes e outras janelas de propriedades.</td></tr>
    <tr><td>14</td><td>Minimapa e trilha de níveis</td><td>No alto do palco: onde você está no corpo e atalhos para cada nível.</td></tr></table></div>''', 1)

carga = sec("carga", "Carregamento e idiomas", '''  <p>Ao abrir o simulador, uma tela mostra a porcentagem e cada etapa: o que está sendo baixado (com os megabytes recebidos), quantas estruturas foram montadas e o que ficou indisponível. A interação é liberada quando chegam a pele, o esqueleto, os órgãos e os vasos. Em seguida, sem bloquear a tela:</p>
  <ul>
    <li>os <b>457 músculos</b> carregam em segundo plano (uma nota no palco avisa); se você pedir a camada de músculos antes, ela aparece assim que terminar;</li>
    <li>os <b>níveis 2 a 5</b> são montados nos momentos ociosos; se você descer de nível antes disso, o nível é montado na hora.</li>
  </ul>
  <p>Numa conexão de 30 Mbit/s, a interação fica liberada em cerca de 7 s; a 10 Mbit/s, em cerca de 12 s (medido no Chrome). Nas visitas seguintes, as malhas anatômicas vêm do cache do navegador.</p>
  <p>A mesma tela aparece, menor, quando você pede algo demorado (por exemplo, trocar de idioma ou consultar a IA).</p>
  <p><b>Idiomas:</b> clique numa bandeira e toda a tela é traduzida por IA, com o contexto do que está aberto; o progresso aparece num anel em volta da bandeira. As bandeiras também estão no portal e nestes manuais. 🇧🇷 volta ao original. Símbolos, unidades, equações e etiquetas de procedência não são traduzidos.</p>''')

# ---------------------------------------------------------------- Navegar
escalas = SEC["escalas"].replace("</section>", demote(pick(V12, "Os níveis")).replace("<h3>", "<h3>").strip() + "\n</section>")
escalas = escalas.replace(demote(pick(V12, "Os níveis")).strip(), pick(V12, "Os níveis").strip())  # mantém como h3

janelas = sec("janelas", "Janelas, painéis e aparelhos", re.sub(r'^\s*<h2>[\s\S]*?</h2>', '', inner("janelas")) + "\n"
              + "<h3>Barra superior</h3>" + V11["_intro"] + "\n" + pick(V12, "Painel de") + "\n" + pick(V11, "Abas laterais") + "\n"
              + pick(V12, "Painéis mais") + "\n" + pick(V12, "Celular"))

gestos = sec("atalhos", "Gestos e atalhos", '''  <h3>No corpo</h3>''' + re.sub(r'^<h3>[\s\S]*?</h3>', '', pick(V11, "Gestos")) + '''
  <h3>Câmera, níveis e janelas</h3>''' + re.sub(r'^\s*<h2>[\s\S]*?</h2>', '', inner("atalhos")) + '''
  <p>A tecla <span class="mono">\\</span> oculta e mostra todos os painéis. Passe o mouse sobre um parâmetro para ler a descrição; clique 3 vezes para guardá-lo como nota.</p>''')

# ---------------------------------------------------------------- Simular
apps = SEC["apps"]
apps = apps.replace("<h2>Os oito mini-apps</h2>", "<h2>Mini-apps do Dock e janelas da área de trabalho</h2>")
apps = re.sub(r'<h3>\s*7 · Tradutor[^<]*</h3>\s*<p>[\s\S]*?</p>', '<h3>7 · Tradução</h3><p>Substituída pelas bandeiras do topo, que traduzem a tela inteira por IA (veja <a href="#carga">Carregamento e idiomas</a>).</p>', apps)
apps = apps.replace("</section>", '''  <h3>Janelas abertas pelos ícones e menus</h3>
  <div class="scroll"><table class="stack"><tr><th>Janela</th><th>Onde abrir</th><th>Para que serve</th></tr>
    <tr><td>Seu contexto</td><td>chip no topo</td><td>Atalhos do contexto escolhido e interface completa (<a href="#contexto">detalhes</a>).</td></tr>
    <tr><td>Novo caso · Paciente</td><td>ícones da área de trabalho</td><td>Caso fictício descrito em texto, biometria e condição; o corpo 3D acompanha (<a href="#paciente">detalhes</a>).</td></tr>
    <tr><td>Instrumentos (bandeja)</td><td>ícone · Experimento</td><td>Os instrumentos em 3D, com passo a passo de cada técnica.</td></tr>
    <tr><td>Análise</td><td>ícone</td><td>Equações, cálculo passo a passo, código com contexto e verificação (<a href="#analise">detalhes</a>).</td></tr>
    <tr><td>Variações</td><td>ícone</td><td>Outras fibras, força-duração, sensibilidade, cenários terapêuticos e complexidade.</td></tr>
    <tr><td>Conceito</td><td>ícone</td><td>Prova de conceito: o núcleo em 31 linhas, com o cálculo de cada linha (<a href="#conceito">detalhes</a>).</td></tr>
    <tr><td>História</td><td>ícone</td><td>Linha do tempo das pesquisas e documentação do estudo (<a href="#historia">detalhes</a>).</td></tr>
    <tr><td>Atlas de pontos</td><td>Anatomia</td><td>Mapa, lista de 361 pontos e extras, craniopuntura e aurículo (<a href="#pontos">detalhes</a>).</td></tr>
    <tr><td>Livro, manuscrito, registro de testes, notas</td><td>Teoria · Experimento</td><td>Teoria ao lado do experimento e diário de bordo (<a href="#diario">detalhes</a>).</td></tr>
    <tr><td>Profundidade, Imagens, Relações, SNC, Plano</td><td>Anatomia · Caso</td><td>Dissecção, TC/RM/RX/EMG, músculo ↔ nervo, mapa do SNC e plano terapêutico (<a href="#mesa">detalhes</a>).</td></tr>
    <tr><td>Calibre do axônio · Grafo 3D</td><td>Anatomia</td><td>Calibres previstos para o paciente e correlações até órgãos e sistemas (<a href="#calibre">detalhes</a>).</td></tr>
  </table></div>
</section>''')

paciente = sec("paciente", "O paciente simulado", pick(V12, "O corpo") + "\n" + pick(V11, "Livro, manuscrito"))
paciente = paciente.replace(pick(V11, "Livro, manuscrito"), "<h3>Cartão do paciente</h3><p>O cartão do paciente resume o caso fictício e os métodos mais indicados: porcentagem do modelo e, à parte, a taxa de resposta da literatura quando existe. As condições do caso (gestação, ascite, caquexia) aparecem no cartão e nos alertas da explicação.</p>")

modal = SEC["modalidades"].replace("</table>", '<tr><td>Histotripsia</td><td>Acústico, pulsos de alta pressão</td><td>Pressão no foco, probabilidade de cavitação, tamanho da lesão, nervo dentro da lesão, MI</td><td><span class="tag t-lit">LITERATURA</span> <span class="tag t-der">DERIVADO</span> <span class="tag t-pre">PREMISSA</span></td></tr></table>', 1)
modal = modal.replace("</section>", pick(V14, "Histotripsia") + "\n</section>")

pontos = sec("pontos", "Pontos, atlas e mapas", re.sub(r'^\s*<h2>[\s\S]*?</h2>', '', V13) + "\n" + pick(V11, "Atlas de pontos"))

diario = sec("diario", "Assistente, testes, notas e diário de bordo", pick(V11, "Assistente") + "\n" + pick(V11, "Livro, manuscrito"))

mesa, calibre = untag(SEC["mesa"]), untag(SEC["calibre"])

# ---------------------------------------------------------------- Estudar o modelo
analise = sec("analise", "Análise do modelo e variação de possibilidades", pick(V14, "Análise") + "\n" + pick(V15, "Análise do código") + "\n" + pick(V14, "Variação"))
conceito = sec("conceito", "Prova de conceito: o núcleo em 31 linhas", re.sub(r'^<h3>[\s\S]*?</h3>', '', pick(V15, "Prova")))
historia = sec("historia", "História das pesquisas e o estudo", re.sub(r'^<h3>[\s\S]*?</h3>', '', pick(V15, "História")) + "\n" + pick(V15, "O estudo"))
estudar = '<section id="estudar" class="divider"><h2>Estudar o modelo</h2><p class="lead">Quatro janelas para entender o que o axon calcula, de onde vêm as ideias e onde estão os limites.</p></section>\n'

# ---------------------------------------------------------------- Interpretar e referência
limites = SEC["limites"].replace("</section>", '''  <div class="note"><b>Duração do pulso:</b> no núcleo passivo a cronaxia das fibras mielinizadas fica abaixo de 20 µs, enquanto a constante força-duração medida em humanos é de 459–665 µs (Mogyoros et al., 1996). Por isso, no simulador, alongar o pulso quase não muda o limiar: não use o axon para comparar durações de pulso. <span class="tag t-mod">RESULTADO DE MODELO</span></div>
</section>''')

faq = SEC["faq"]
faq = re.sub(r'(Por que as fibras C não aparecem nas curvas\?[\s\S]*?</summary>\s*<p>|Por que as fibras C não aparecem nas curvas\?</[^>]+>\s*<p>)[\s\S]*?</p>',
             lambda m: m.group(1) + 'São amielínicas, em feixes de Remak, com condução contínua: o modelo nodal das curvas principais não se aplica a elas. Em <b>Variações → Fibras</b> elas aparecem com uma estimativa por cabo contínuo passivo, que dá só a ordem de grandeza (cerca de 200 vezes o limiar de Aβ com pulso de 100 µs). <span class="tag t-pre">PREMISSA</span></p>', faq, 1)
faq_extra = '''<details><summary>Por que não vejo todas as funções?</summary><p>O <a href="#contexto">contexto</a> escolhido mostra só as funções da sua profissão e do procedimento. No painel Seu contexto, marque <b>Mostrar a interface completa</b>, ou troque o contexto pelo chip no topo.</p></details>
  <details><summary>A camada de músculos demora a aparecer.</summary><p>Os músculos são o maior pacote e carregam em segundo plano depois que a interação é liberada. A nota no palco some quando terminam.</p></details>
  <details><summary>A agulha de acupuntura sem corrente é simulada?</summary><p>Não como agulha: é representada pela estimulação mecânica focal (acupressão). O modelo não simula a mecânica da agulha nem o efeito local de inserção. <span class="tag t-pre">PREMISSA</span></p></details>
'''
faq = faq.replace("</section>", faq_extra + "</section>") if "<details" in faq else faq.replace("</section>", re.sub(r'<details><summary>([^<]*)</summary><p>', r'<p><b>\1</b><br>', faq_extra).replace("</p></details>", "</p>") + "</section>")

glos = SEC["glossario"].replace("</table>", '''<tr><td>Cronaxia e reobase</td><td>Reobase: corrente mínima com pulso longo. Cronaxia: duração do pulso que exige o dobro da reobase.</td></tr>
    <tr><td>D*</td><td>Menor diâmetro de fibra recrutado por uma corrente, à mesma distância do eletrodo.</td></tr>
    <tr><td>Histotripsia</td><td>Ultrassom focado de pressão muito alta em pulsos curtos: a cavitação fraciona o tecido no foco (ablação, não neuromodulação).</td></tr>
    <tr><td>Contexto</td><td>Profissão e procedimento escolhidos no axon; filtram o que aparece na tela, sem mudar cálculos.</td></tr></table>''', 1)

hist_rows = [("0.16", "29/11/2026", "Interface segmentada por profissão e procedimento."),
             ("0.15", "29/11/2026", "Prova de conceito, análise do código por função, linha do tempo histórica, documentação do estudo e carregamento cerca de três vezes mais rápido."),
             ("0.14", "24/11/2026", "Análise descritiva da predição, variação de possibilidades e histotripsia."),
             ("0.13", "24/11/2026", "Mapa integrado do atlas, com indicações e referências em cada ficha."),
             ("0.12", "24/11/2026", "Corpo do paciente (sexo, gestação, ascite, caquexia), níveis por estrutura e interface por aparelho."),
             ("0.11", "23/11/2026", "Catálogo completo de pontos, terminações nervosas, gestos no corpo, testes, notas, diário de bordo e livro."),
             ("0.10", "23/11/2026", "Atlas visual nos manuais, carregamento com porcentagem e tradução por IA nas bandeiras."),
             ("0.9", "23/11/2026", "Calibre do axônio a partir da biometria, axônio até a placa motora e grafo 3D de correlações."),
             ("0.8", "23/11/2026", "Mesa de trabalho, dissecção, imagens simuladas, mapas de pontos, SNC e plano terapêutico."),
             ("0.5–0.7", "23/11/2026", "Página inicial, Axon Bot 3D, tradução da tela e portal do projeto."),
             ("0.1–0.4", "21–22/11/2026", "Núcleo verificado, anatomia real, Modo Simulação e pontos reflexos.")]
versao = SEC["versao"].replace("v0.2.0-alpha", "v0.16.0-alpha").replace("</section>", '''  <h3>Histórico resumido</h3>
  <div class="scroll"><table class="stack"><tr><th>Versão</th><th>Data</th><th>O que trouxe</th></tr>''' + "".join(f"<tr><td>{a}</td><td>{b}</td><td>{c}</td></tr>" for a, b, c in hist_rows) + '''</table></div>
  <p>O registro completo, item por item, está na janela Atualizações e no <span class="mono">CHANGELOG.md</span> do repositório.</p>
</section>''')

ORDER = [("Começar", [("sobre", SEC["sobre"], "O que é o axon"), ("acesso", acesso, "Primeiros passos"), ("contexto", contexto, "Seu contexto"), ("tela", tela, "Anatomia da tela"), ("carga", carga, "Carregamento e idiomas")]),
         ("Navegar", [("escalas", escalas, "Zoom semântico em 5 escalas"), ("janelas", janelas, "Janelas, painéis e aparelhos"), ("paineis", SEC["paineis"], "Painéis laterais"), ("atalhos", gestos, "Gestos e atalhos")]),
         ("Simular", [("apps", apps, "Mini-apps e janelas"), ("simulacao", SEC["simulacao"], "Modo Simulação"), ("paciente", paciente, "O paciente simulado"), ("modalidades", modal, "Modalidades"), ("integrativa", SEC["integrativa"], "Medicina integrativa"), ("pontos", pontos, "Pontos, atlas e mapas"), ("reflexos", SEC["reflexos"], "Pontos reflexos e camadas"), ("mesa", mesa, "Mesa, imagens e plano"), ("calibre", calibre, "Calibre do axônio e grafo"), ("diario", diario, "Assistente, testes e diário"), ("fluxos", SEC["fluxos"], "Fluxos de trabalho")]),
         ("Estudar o modelo", [("estudar", estudar, None), ("analise", analise, "Análise e variações"), ("conceito", conceito, "Prova de conceito"), ("historia", historia, "História e o estudo"), ("atlas", untag(SEC["atlas"]), "Atlas visual (figuras)")]),
         ("Interpretar", [("procedencia", SEC["procedencia"], "Etiquetas de procedência"), ("seguranca", SEC["seguranca"], "4 fronteiras de segurança"), ("limites", limites, "O que os números autorizam")]),
         ("Referência", [("faq", faq, "Perguntas frequentes"), ("glossario", glos, "Glossário"), ("portal", SEC["portal"], "Portal, agenda e podcast"), ("versao", versao, "Versão e histórico"), ("privacidade", SEC["privacidade"], "Privacidade e suporte")])]

used = {sid for _, items in ORDER for sid, _, _ in items}
dropped = sorted(set(SEC) - used - {"v011", "v012", "v013", "v014", "v015", "v016"})
if dropped:
    sys.exit(f"seções não distribuídas: {dropped}")

new_main = "\n\n" + "\n".join(h for _, items in ORDER for _, h, _ in items) + "\n"
toc = '<nav class="toc" aria-label="Índice">\n' + "\n".join(
    f'  <div class="grp">{g}</div>' + "".join(f'<a href="#{sid}">{t}</a>' for sid, _, t in items if t) for g, items in ORDER) + "\n</nav>\n"
head = re.sub(r'<nav class="toc"[\s\S]*?</nav>\n', toc, head, 1)
head = re.sub(r'versão \d+\.\d+\.\d+-alpha · \d{2}/\d{2}/\d{4}', 'versão 0.16.0-alpha · 29/11/2026', head)
P.write_text(head + "<main>" + new_main + "</main>" + tail, encoding="utf-8")
print("ok", len(head + new_main + tail))
