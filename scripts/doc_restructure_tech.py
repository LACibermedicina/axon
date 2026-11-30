#!/usr/bin/env python3
"""Reorganiza docs/manual-tecnico.html por tema (v0.16): mapa único de módulos do frontend, seções por
assunto no lugar das seções por versão, rotas da API completas e trechos desatualizados reescritos."""
import re, pathlib, sys

P = pathlib.Path(__file__).resolve().parents[1] / "docs" / "manual-tecnico.html"
s = P.read_text(encoding="utf-8")
if 'id="mapa"' in s:
    sys.exit("já reorganizado")
head, rest = s.split('<main>', 1)
main, tail = rest.split('</main>', 1)
SEC = {m.group(1): m.group(0) for m in re.finditer(r'<section id="([^"]+)"[^>]*>[\s\S]*?</section>', main)}

def body(sid):
    h = re.sub(r'^<section id="[^"]+"[^>]*>\s*', '', SEC[sid]); h = re.sub(r'\s*</section>$', '', h)
    return re.sub(r'^\s*<h2>[\s\S]*?</h2>', '', h)
def sec(sid, title, b):
    return f'<section id="{sid}">\n  <h2>{title}</h2>\n{b}\n</section>\n'
def split_h3(h):
    ch = re.split(r'(?=<h3[\s>])', h); out = {"_intro": ch[0]}
    for c in ch[1:]:
        out[re.sub(r'<[^>]+>', '', re.match(r'<h3[^>]*>([\s\S]*?)</h3>', c).group(1)).strip()] = c
    return out
pick = lambda d, pre: next(v for k, v in d.items() if k.startswith(pre))
drop_tables = lambda h: re.sub(r'<div class="scroll"><table class="stack"><tr><th>Arquivo</th>[\s\S]*?</table></div>', '', h)

# ---------------------------------------------------------------- mapa de módulos do frontend
rows = {}
for sid in ["v08", "v011", "v012", "v013", "v014", "v015"]:
    for f, glob, d in re.findall(r'<tr><td class="mono">(js/[^<]+)</td><td class="mono">([^<]*)</td><td>([\s\S]*?)</td></tr>', SEC[sid]):
        if f in rows:
            rows[f][1] = rows[f][1] + " · " + d if d not in rows[f][1] else rows[f][1]
            if glob not in rows[f][0]: rows[f][0] += " · " + glob
        else:
            rows[f] = [glob, d]
EXTRA = {
    "js/model.js": ["AxonModel", "Port do núcleo verificado: <span class=\"mono\">h()</span> e <span class=\"mono\">Ith()</span> idênticos ao Python (mesma ordem de operações); Monte Carlo com mulberry32 (semente 42)."],
    "js/stage3d.js": ["AxonStage", "Palco 3D com zoom semântico (níveis 1–5), materiais PBR, carga da anatomia (<span class=\"mono\">fetchLayer</span>, <span class=\"mono\">loadLayer</span>, <span class=\"mono\">ensureMuscles</span>), pontos reflexos, instrumentos no corpo."],
    "js/app.js": ["AxonApp", "Estado, gerenciador de janelas, Dock, mini-apps, painéis lateral e de propriedades, <span class=\"mono\">setMod</span>, <span class=\"mono\">compute</span>."],
    "js/boot.js": ["AxonBoot", "Tela de carga com porcentagem: <span class=\"mono\">start</span>, <span class=\"mono\">task</span>, <span class=\"mono\">fetchProgress</span>; eventos <span class=\"mono\">axon:ready</span> e <span class=\"mono\">axon:taskdone</span>."],
    "js/autotrans.js": ["AxonAutoTrans", "Tradução da tela inteira por IA ao clicar numa bandeira; também no portal e nos manuais."],
    "js/i18n.js": ["AxonI18n", "Dicionários estáticos dos rótulos fixos (pt, en, es, zh, hi)."],
    "js/data.js": ["AxonData", "Modalidades (<span class=\"mono\">MODS</span>), fibras, regiões, mecanismos, protocolo e referências, com etiqueta de procedência."],
    "js/icons.js": ["AxonIcons", "Ícones volumétricos em SVG (ids únicos por uso)."],
    "js/charts.js": ["AxonCharts", "Gráficos quantitativos em Canvas 2D, sem dependências."],
    "js/textures.js": ["AxonTextures", "Texturas procedurais dos tecidos (fbm e Worley com semente fixa), em cache."],
    "js/reference.js": ["AXON_REFERENCE", "Resultados canônicos gerados por <span class=\"mono\">run_reference()</span> (semente 42). Não editar."],
    "js/release.js": ["AXON_RELEASE", "Versão no ar e registro de alterações, gerados por <span class=\"mono\">scripts/release.py</span>. Não editar."],
    "js/reflexui.js": ["AxonReflexUI", "Janela Pontos reflexos: cores por família, associações em camadas, visibilidade."],
    "js/morpho.js": ["AxonMorpho", "Preditor morfométrico de calibres por classe e nervo (paridade com <span class=\"mono\">backend/core/morphometry.py</span>)."],
    "js/axongraph.js": ["AxonGraph", "Grafo 3D de correlações do foco até órgãos e sistemas."],
    "js/sim.js": ["AxonSim", "Modo Simulação: caso, sessão, monitor, pontuação."],
    "js/physio.js": ["AxonPhysio", "Rede de fenômenos secundários e desfecho por Monte Carlo (pesos HIPÓTESE)."],
    "js/cases.js": ["AxonCases", "Casos clínicos fictícios (axon-case/1) e validação da importação."],
    "js/bot3d.js": ["AxonBot3D", "Axon Bot como personagem 3D arrastável."],
    "js/profile.js": ["AxonProfile", "Contexto do usuário (profissão × procedimento): escolha em dois passos, filtro da interface, painel Seu contexto."],
    "js/landing3d.js": ["—", "Diorama voxel da página inicial."],
    "js/portal.js": ["—", "Página inicial: notícias, linha do tempo, agenda, podcast, galeria, programa, boletim e apoio."],
    "js/admin.js": ["—", "Painel da coordenação (assistente de IA com propostas revisáveis, conteúdo, mídia, podcast, boletim)."],
    "js/programa.js": ["AXON_PROGRAMA", "Conteúdo do programa de pesquisa, gerado por <span class=\"mono\">scripts/build_programa.py</span>. Não editar."],
}
for f, v in EXTRA.items():
    rows.setdefault(f, v)
actual = sorted(p.name for p in (P.parents[1] / "frontend" / "js").glob("*.js"))
missing = [a for a in actual if "js/" + a not in rows]
if missing:
    sys.exit(f"módulos sem descrição: {missing}")
mapa = sec("mapa", "Mapa de módulos do frontend", f'''  <p>Os {len(actual)} arquivos de <span class="mono">frontend/js/</span>, carregados sem bundler em ordem fixa (<span class="mono">simulador.html</span>). Cada módulo expõe um global <span class="mono">Axon*</span>; a comunicação entre módulos é por esses globais e por eventos no <span class="mono">document</span> (<span class="mono">axon:ready</span>, <span class="mono">axon:scale</span>, <span class="mono">axon:select</span>, <span class="mono">axon:interact</span>, <span class="mono">axon:patient</span>, <span class="mono">axon:muscles</span>, <span class="mono">axon:context</span>…).</p>
  <div class="scroll"><table class="stack"><tr><th>Arquivo</th><th>Global</th><th>Responsabilidade</th></tr>
''' + "\n".join(f'    <tr><td class="mono">{f}</td><td class="mono">{g}</td><td>{d}</td></tr>' for f, (g, d) in sorted(rows.items())) + "\n  </table></div>")

# ---------------------------------------------------------------- seções por assunto
V15 = split_h3(body("v015"))
carga = sec("boot", "Carregamento e tela de carga", body("boot") + "\n" + re.sub(r'<h3([^>]*)>Carregamento</h3>', r'<h3\1>Desempenho</h3>', pick(V15, "Carregamento")))
anat = SEC["anatomia"]
port_part = re.search(r'<h3[^>]*>Portal, painel e feeds[\s\S]*?(?=</section>)', anat).group(0)
anat = anat.replace(port_part, "")
anat = re.sub(r'(<td>Pele \(\+ dermátomos\)</td>(?:<td>[^<]*</td>){3}<td>)[^<]*', r'\1abertura, em paralelo', anat)
anat = re.sub(r'(<td>Esqueleto e discos</td>(?:<td>[^<]*</td>){3}<td>)[^<]*', r'\1abertura, em paralelo', anat)
anat = re.sub(r'(<td>Órgãos e regiões encefálicas</td>(?:<td>[^<]*</td>){3}<td>)[^<]*', r'\1abertura, em paralelo', anat)
anat = re.sub(r'(<td>Vasos</td>(?:<td>[^<]*</td>){3}<td>)[^<]*', r'\1abertura, em paralelo', anat)
anat = re.sub(r'(<td>Músculos</td>(?:<td>[^<]*</td>){3}<td>)[^<]*', r'\1segundo plano, após a liberação', anat)
anat = re.sub(r'(<h3[^>]*>Pontos reflexos e associações em camadas) \(v0\.4\)</h3>', r'\1</h3>', anat)
portal = sec("portal", "Portal, painel e feeds", re.sub(r'^<h3[^>]*>[\s\S]*?</h3>', '', port_part))

corpo = sec("corpo", "Corpo do paciente e níveis por estrutura", drop_tables(body("v012")))
morpho = sec("morpho", "Preditor morfométrico e grafo de correlações", body("v09"))
atlasd = sec("atlasdados", "Atlas integrado e base de referências", drop_tables(body("v013")))
interacao = sec("interacao", "Interação no corpo, testes e diário de bordo", drop_tables(body("v011")))
mesa = sec("mesa", "Mesa de trabalho, dissecção e plano terapêutico", drop_tables(body("v08")))
analise = sec("analise", "Análise da predição, variações e histotripsia", body("v014"))
conceito = sec("conceito", "Prova de conceito e linha do tempo", V15["_intro"] + "".join(v for k, v in V15.items() if k not in ("_intro",) and not k.startswith("Carregamento")))
perfil = sec("perfil", "Contexto do usuário (profissão × procedimento)", body("v016") + '''
  <div class="scroll"><table class="stack"><tr><th>Código</th><th>Perfil ou procedimento</th></tr>
    <tr><td class="mono">fisio · med · estud · fis</td><td>fisioterapeuta, médico(a), estudante, físico(a)</td></tr>
    <tr><td class="mono">acup · ea · aur · tens · scs · us · histo · all</td><td>acupuntura e acupressão, eletroacupuntura, auriculoterapia e taVNS, TENS, estimulação medular e kHz, ultrassom focalizado, histotripsia, todas</td></tr></table></div>
  <p>Para acrescentar um procedimento, inclua uma entrada em <span class="mono">PROCS</span> com as modalidades existentes em <span class="mono">MODS</span> (<span class="mono">data.js</span>); para uma profissão, uma entrada em <span class="mono">ROLES</span> com ids do Dock e dos ícones da área de trabalho. Não há outro lugar a alterar.</p>''')

# ---------------------------------------------------------------- correções pontuais
repo = SEC["repo"]
repo = repo.replace("│   ├── app/main.py · app/ai.py   # API e IA contextual com failover", "│   ├── app/main.py · ai.py · portal.py · logbook.py   # API, IA com failover, portal, diário")
repo = re.sub(r'│ ├── tests/[^\n]*', '│   ├── tests/                     # 47 testes (núcleo, módulos, morfometria, API, portal, diário)', repo)
repo = re.sub(r'(│   └── js/)[^\n]*', r'\1                         # 44 módulos — ver Mapa de módulos', repo)
repo = re.sub(r'(├── scripts/)[^\n]*', r'\1 setup_vps.sh deploy.sh autoupdate.sh lib-ports.sh merge-env.sh ci-sync-ai-env.sh release.py build_*.py doc_capture/', repo)
repo = repo.replace("│   ├── index.html · css/axon.css · nginx.conf · Dockerfile", "│   ├── index.html · simulador.html · css/ · anatomy/ · vendor/ · nginx.conf · Dockerfile")
if "morphometry.py" not in repo:
    repo = repo.replace("│   │   └── anatomy.py", "│   │   ├── morphometry.py         # preditor morfométrico (paridade com morpho.js)\n│   │   └── anatomy.py")

verif = SEC["verificacao"].replace("axon v0.2.0-alpha", "axon (v0.16.0-alpha)")

api = SEC["api"].replace("</section>", '''  <h3>Demais rotas</h3>
  <div class="scroll"><table class="stack"><tr><th>Método</th><th>Rota</th><th>Uso</th></tr>
    <tr><td>GET</td><td class="mono">/release</td><td>Registro completo de versões</td></tr>
    <tr><td>POST</td><td class="mono">/morpho/predict</td><td>Preditor morfométrico (nervo + paciente anônimo)</td></tr>
    <tr><td>POST</td><td class="mono">/ai/patient · /ai/plan</td><td>Texto → paciente e caso fictícios; fatos calculados → justificativa (a IA não gera números)</td></tr>
    <tr><td>POST · GET · DELETE</td><td class="mono">/logbook · /logbook/{id} · /logbook/{id}/comments</td><td>Diário de bordo publicado (token de edição)</td></tr>
    <tr><td>GET · POST</td><td class="mono">/portal/public · /portal/subscribe · /portal/support · /portal/unsubscribe</td><td>Portal público e inscrições</td></tr>
    <tr><td>GET</td><td class="mono">/portal/feed.xml · /portal/podcast.xml · /portal/calendar.ics · /portal/media/{nome}</td><td>Feeds e mídia publicada</td></tr>
    <tr><td>*</td><td class="mono">/portal/admin/…</td><td>Administração (Bearer ADMIN_TOKEN) — ver <a href="#portal">Portal</a></td></tr>
  </table></div>
</section>''')

front = SEC["frontend"].replace("Biblioteca externa: Three.js r128 via cdnjs. Para operação 100 % offline, coloque <span class=\"mono\">three.min.js</span> em <span class=\"mono\">frontend/vendor/</span> e troque a tag; <span class=\"mono\">scripts/build_standalone.py</span> gera um HTML único.",
    "Biblioteca externa: Three.js r128 via cdnjs, com cópia local em <span class=\"mono\">frontend/vendor/three.min.js</span> carregada automaticamente quando o CDN falha. <span class=\"mono\">scripts/build_artifacts.py</span> gera versões em HTML único (simulador, página inicial e manuais).")

seg = re.sub(r'<tr><td>Acesso \(RBAC\)</td><td>[\s\S]*?</td></tr>', '<tr><td>Acesso</td><td>Simulador público e somente leitura; portal administrado com <span class="mono">ADMIN_TOKEN</span> (Bearer); diário de bordo com token de edição por publicação. RBAC com JWT continua planejado para quando houver persistência de usuários.</td></tr>', SEC["seguranca"])

testes = SEC["testes"].replace("# 28 passed (+4 de API quando fastapi/httpx instalados)", "# 47 passed, 1 skipped (v0.16)")
testes = testes.replace("</section>", '''  <h3>Frontend</h3>
  <p>Sem suíte automatizada no CI. Antes de cada versão, o navegador é testado sem interface (Playwright + Chrome): abertura sem erros de página, janelas novas, paridade do núcleo JS com o Python (<span class="mono">Ith(3)/Ith(9)</span> e prova de conceito "idêntico") e tempo até <span class="mono">axon:ready</span> com rede limitada (<span class="mono">scripts/doc_capture/loadtime.js</span> com <span class="mono">srv_gz.py</span>, que imita o gzip do nginx).</p>
</section>''')

cicd = SEC["cicd"].replace("</section>", '''  <div class="note">O passo <b>Shell scripts e Compose</b> do job <span class="mono">test</span> cria um <span class="mono">.env</span> vazio antes de <span class="mono">docker compose config</span>: o Compose exige o arquivo declarado em <span class="mono">env_file</span>, e o CI não tem segredos. As actions usam versões que rodam em Node 24 (<span class="mono">checkout@v5</span>, <span class="mono">setup-python@v6</span>).</div>
</section>''')

entrega = SEC["entrega"].replace("pílula <span class=\"mono\">v0.2.0-alpha</span>", "pílula <span class=\"mono\">v0.16.0-alpha</span>").replace("</section>", '''  <h3>Um deploy por vez</h3>
  <p>O deploy por SSH (CI) e o <span class="mono">autoupdate.sh</span> da VPS podem disparar juntos. <span class="mono">deploy.sh</span> toma uma trava exclusiva em <span class="mono">data/status/.deploy.lock</span> (espera até 10 min) e repete <span class="mono">docker compose up</span> até 3 vezes se o daemon ainda estiver removendo o contêiner anterior. A checagem de porta reconhece como do axon a porta configurada em contêineres do projeto em qualquer estado (<span class="mono">docker inspect</span>), inclusive parados ou em remoção.</p>
</section>''')

roadmap = sec("roadmap", "Roadmap", '''  <p>Próximos passos técnicos, em ordem de dependência. Datas não são fixadas aqui; as fases experimentais pertencem ao projeto vinculado e dependem de aprovação.</p>
  <div class="scroll"><table class="stack"><tr><th>Etapa</th><th>Escopo</th><th>Por quê</th></tr>
    <tr><td>Membrana ativa</td><td>Modelo MRG (McIntyre et al., 2002) em NEURON ou port, nos mesmos pontos da grade</td><td>Disparo, propagação, bloqueio, força-duração realista (a cronaxia passiva fica abaixo de 20 µs)</td></tr>
    <tr><td>Campo realista</td><td>Elementos finitos com perineuro e endoneuro; eletrodo não pontual; importação de campo tabelado</td><td>O perineuro altera bastante os limiares (Pelot et al., 2019)</td></tr>
    <tr><td>Estímulo</td><td>Pulsos bifásicos, trens, frequência, temperatura</td><td>Hoje só pulso monofásico isolado</td></tr>
    <tr><td>Fibras B e C</td><td>Cabo contínuo ativo para amielínicas</td><td>Hoje só estimativa passiva em Variações</td></tr>
    <tr><td>Dose pelo calibre</td><td>Importar p(D) estimada por RM de difusão (AxCaliber)</td><td>Substituir a premissa do fascículo</td></tr>
    <tr><td>Verificação formal</td><td>Comparação com MRG/NEURON, hipercubo latino, propagação de incerteza (ASME V&amp;V 40, Fase 0)</td><td>Pré-requisito de qualquer validação</td></tr>
    <tr><td>Persistência</td><td>PostgreSQL + Neo4j; RBAC; salas WebRTC completas</td><td>Contas, grafos de vias e colaboração</td></tr>
  </table></div>''')

prob = SEC["problemas"]
prob = re.sub(r'(“HTTP_PORT ocupada por outro serviço” no deploy[\s\S]*?</summary>\s*<p>|“HTTP_PORT ocupada por outro serviço” no deploy</[^>]+>\s*<p>)[\s\S]*?</p>',
              lambda m: m.group(1) + 'Desde a v0.15.1, contêineres do axon parados ou em remoção já não disparam esse erro. Se aparecer, outro serviço tomou a porta: rode <span class="mono">sudo bash scripts/setup_vps.sh &lt;email&gt;</span>, que escolhe uma porta livre e atualiza o vhost. Para ver quem ocupa: <span class="mono">sudo ss -ltnp | grep :20180</span>.</p>', prob, count=1)
extra = [("“removal of container … is already in progress” no deploy", "Dois <span class=\"mono\">compose up</span> simultâneos (CI e autoupdate). Desde a v0.15 o <span class=\"mono\">deploy.sh</span> usa trava e tenta de novo. Se persistir: <span class=\"mono\">docker compose ps -a</span> e <span class=\"mono\">docker rm -f</span> nos contêineres mortos do projeto."),
         ("CI falha em “Shell scripts e Compose” sem teste quebrado", "Falta de <span class=\"mono\">.env</span> no checkout (Compose v5). O workflow cria um vazio; confira se o passo não foi alterado."),
         ("Músculos não aparecem", "Carregam em segundo plano depois da liberação; acompanhe a nota no palco e o evento <span class=\"mono\">axon:muscles</span>. Na VPS, confira se <span class=\"mono\">/anatomy/muscles.bin.gz</span> existe no contêiner web (gerado no Dockerfile)."),
         ("Interface sem algumas funções", "É o contexto do usuário: chip no topo → trocar, ou “Mostrar a interface completa”. Para limpar: <span class=\"mono\">localStorage.removeItem(\"axon.profile.v1\")</span>.")]
fmt = (lambda q, a: f'<details><summary>{q}</summary><p>{a}</p></details>\n') if "<details" in prob else (lambda q, a: f'<h4>{q}</h4><p>{a}</p>\n')
prob = prob.replace("</section>", "".join(fmt(q, a) for q, a in extra) + "</section>")

adr = SEC["adr"].replace("</table>", '''<tr><td>008</td><td>Código exibido por <span class="mono">Function.toString</span>, sem <span class="mono">eval</span></td><td>O texto mostrado é o que roda; compatível com a CSP sem <span class="mono">unsafe-eval</span></td></tr>
    <tr><td>009</td><td>Referências com DOI/PMID só quando conferidas</td><td>Nada de citação inventada; o restante aparece sem identificador</td></tr>
    <tr><td>010</td><td>Malhas pré-comprimidas no build e carga em segundo plano</td><td>Abertura cerca de 3× mais rápida sem perder funções</td></tr>
    <tr><td>011</td><td>Contexto do usuário só filtra a interface</td><td>Os mesmos números em qualquer perfil; trocar de contexto nunca muda um resultado</td></tr></table>''', 1)

ORDER = [("Arquitetura", [("principios", SEC["principios"], "Princípios"), ("contexto", SEC["contexto"], "Contexto e containers"), ("repo", repo, "Estrutura do repositório"), ("mapa", mapa, "Mapa de módulos")]),
         ("Ciência", [("nucleo", SEC["nucleo"], "Núcleo nodal"), ("verificacao", verif, "Verificação"), ("modulos", SEC["modulos"], "Módulos científicos"), ("morpho", morpho, "Preditor morfométrico e grafo"), ("analise", analise, "Análise, variações e histotripsia"), ("conceito", conceito, "Prova de conceito e linha do tempo")]),
         ("Interfaces", [("api", api, "API REST"), ("frontend", front, "Frontend 3D"), ("boot", carga, "Carregamento"), ("anatomia", anat, "Anatomia BodyParts3D"), ("corpo", corpo, "Corpo do paciente e níveis"), ("atlasdados", atlasd, "Atlas e referências"), ("interacao", interacao, "Interação, testes e diário"), ("mesa", mesa, "Mesa, dissecção e plano"), ("simulacao", SEC["simulacao"], "Modo Simulação"), ("casos", SEC["casos"], "Casos clínicos (JSON)"), ("perfil", perfil, "Contexto do usuário"), ("ia", SEC["ia"], "IA contextual"), ("portal", portal, "Portal e feeds"), ("atlas", SEC["atlas"], "Atlas visual (figuras)")]),
         ("Operação", [("infra", SEC["infra"], "Implantação na VPS"), ("cicd", cicd, "CI/CD e SERVIDOR_ENV"), ("entrega", entrega, "Entrega contínua e versões"), ("seguranca", seg, "Segurança e LGPD"), ("testes", testes, "Testes")]),
         ("Processo", [("contrib", SEC["contrib"], "Contribuição"), ("adr", adr, "Decisões (ADR)"), ("roadmap", roadmap, "Roadmap"), ("problemas", prob, "Solução de problemas")])]
used = {sid for _, it in ORDER for sid, _, _ in it} | {"v08", "v09", "v011", "v012", "v013", "v014", "v015", "v016"}
if set(SEC) - used:
    sys.exit(f"seções não distribuídas: {sorted(set(SEC) - used)}")
toc = '<nav class="toc" aria-label="Índice">\n' + "\n".join(f'  <div class="grp">{g}</div>' + "".join(f'<a href="#{sid}">{t}</a>' for sid, _, t in it) for g, it in ORDER) + "\n</nav>\n"
head = re.sub(r'<nav class="toc"[\s\S]*?</nav>\n', toc, head, count=1)
P.write_text(head + "<main>\n\n" + "\n".join(h for _, it in ORDER for _, h, _ in it) + "\n</main>" + tail, encoding="utf-8")
print("ok", len(rows), "módulos no mapa")
