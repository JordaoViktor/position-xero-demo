import json, os, datetime, glob
ROOT='research/measurements'
ORDER=['desktop','desktop-small','tablet','mobile','mobile-small']
VP_CFG={
 'desktop':{'width':1440,'height':900,'dpr':1,'mobile':False},
 'desktop-small':{'width':1280,'height':720,'dpr':1,'mobile':False},
 'tablet':{'width':768,'height':1024,'dpr':1,'mobile':True},
 'mobile':{'width':390,'height':844,'dpr':1,'mobile':True},
 'mobile-small':{'width':360,'height':800,'dpr':1,'mobile':True},
}
steps={'desktop':2,'mobile':2,'desktop-small':5,'tablet':5,'mobile-small':5}
now=datetime.datetime.now(datetime.timezone.utc).isoformat()

structures={vp:json.load(open(f'{ROOT}/structure/{vp}.json')) for vp in ORDER}
timelines={vp:json.load(open(f'{ROOT}/timeline/{vp}.json')) for vp in ('desktop','mobile')}

# ---------- evidence.json ----------
evidence_items=[
 {'id':'E-001','kind':'specification','path':'/Users/jordaovictorpinheiro/Downloads/README-Position-Xero-Rebuild.md','description':'Briefing do assessment, regras clean-room, protocolo de captura, fases e alvos de qualidade.'},
 {'id':'E-002','kind':'rea-passive-inspection','path':'research/measurements/rea-inspect-initial.json','description':'Inventário passivo REA: 26 recursos aprovados, fingerprints públicos, acessibilidade, DOM nodes, scripts sem captura de fonte, storage keys.'},
 {'id':'E-003','kind':'dom-measurement','path':'research/measurements/desktop-initial.json','description':'Medição inicial desktop 1440x900: título, meta robots, scroll, canvases, headings, WebGL (atenção: o teste de antialias inicial foi feito no canvas errado; usar performance/desktop.json para o canvas principal).'},
 {'id':'E-004','kind':'scroll-probe','path':'research/measurements/scroll-probe.json','description':'Sonda preliminar de scrollTo programático e estrutura DOM em viewport 1200px; usar somente como pista estrutural, não como medida canônica.'},
 {'id':'E-005','kind':'screenshot-matrix','path':'research/reference/desktop/progress-*.png','description':'61 capturas desktop 1440x900 (passo 2% + inícios 5%; 0–100%). Contact sheet: research/reference/contact-sheets/desktop-step2.jpg.'},
 {'id':'E-006','kind':'screenshot-matrix','path':'research/reference/mobile/progress-*.png','description':'61 capturas mobile 390x844 (passo 2% + inícios 5%; 0–100%). Contact sheet: research/reference/contact-sheets/mobile-step2.jpg.'},
 {'id':'E-007','kind':'screenshot-matrix','path':'research/reference/desktop-small/progress-*.png','description':'21 capturas desktop-small 1280x720 em passo 5%.'},
 {'id':'E-008','kind':'screenshot-matrix','path':'research/reference/tablet/progress-*.png','description':'21 capturas tablet 768x1024 em passo 5% (emulação touch).'},
 {'id':'E-009','kind':'screenshot-matrix','path':'research/reference/mobile-small/progress-*.png','description':'21 capturas mobile-small 360x800 em passo 5% (emulação touch).'},
 {'id':'E-010','kind':'structure-measurement','path':'research/measurements/structure/{desktop,desktop-small,tablet,mobile,mobile-small}.json','description':'Geometria das 12 runways, ledger, footer, header, canvas, controles e textos visíveis por viewport.'},
 {'id':'E-011','kind':'timeline-measurement','path':'research/measurements/timeline/{desktop,mobile}.json','description':'201 amostras a cada 0.5% de progresso com opacidade/transform/geometria das camadas e itens de works/services.'},
 {'id':'E-012','kind':'style-measurement','path':'research/measurements/styles-{desktop,mobile}.json','description':'Estilos computados de 66 seletores (tipografia, cores, spacing, botões e controles) em desktop e mobile.'},
 {'id':'E-013','kind':'dom-inventory','path':'research/measurements/overlay-class-inventory.json','description':'Inventário de classes e hierarquia semântica das camadas de overlay em 1440px, sem HTML/CSS/JS bruto.'},
 {'id':'E-014','kind':'interaction-measurement','path':'research/measurements/interactions.json','description':'Menu móvel, scroll lock, Escape, foco/teclado, hover, resize ao vivo, swipe touch, paridade de scroll reverso, loader e erros.'},
 {'id':'E-015','kind':'interaction-measurement','path':'research/measurements/input-mechanics.json','description':'Rolagem suave (wheel) versus scrollTo programático, reversão, rajada de wheel e calculadora (casos, arredondamento e teclado) em página limpa.'},
 {'id':'E-016','kind':'performance-measurement','path':'research/measurements/performance/{desktop,mobile}.json','description':'Navigation Timing, FCP, recursos, DOM, memória, WebGL e intervalos de frame durante 6s de scroll linear.'},
 {'id':'E-017','kind':'reduced-motion-measurement','path':'research/measurements/reduced-motion.json; research/measurements/reduced-motion-structure.json','description':'Fallback prefers-reduced-motion: sem Lenis, sem canvas principal, runways colapsadas, conteúdo em fluxo linear e wheel nativo.'},
 {'id':'E-018','kind':'screenshot-state','path':'research/reference/mobile/menu-open.jpg; research/reference/mobile/loading-reload.jpg','description':'Estado do menu móvel aberto e captura de 0,85s após reload no mobile (transição/hero).'},
 {'id':'E-019','kind':'content-inventory','path':'research/measurements/content-inventory.json','description':'Título, meta description, textos e papéis visíveis por camada e runway (derivado do DOM; sem HTML bruto).'},
 {'id':'E-020','kind':'breakpoint-probe','path':'research/measurements/breakpoints.json','description':'Sondagem de display em larguras 1440, 1100, 1024, 768, 390, 360 e busca binária do corte de navegação: 768 colapsado / 769 expandido.'},
 {'id':'E-021','kind':'scripts','path':'research/scripts/{cdp-lib,inspect-page,probe-scroll-structure,capture-progress,contact-sheet,measure-structure,probe-timeline,probe-styles,measure-performance,probe-interactions,probe-input-mechanics,extract-content,build-manifests}.*','description':'Scripts reprodutíveis de captura e medição; nenhum código-fonte original foi baixado ou copiado.'},
 {'id':'E-022','kind':'layout-measurement','path':'research/measurements/grids.json','description':'Grid templates medidos em 1440, 1280, 768, 390 e 360 px para ledger, stats, mvCols, footer, works/service e outros.'},
]
ev={'schemaVersion':1,'generatedAt':now,'root':os.getcwd(),'privacy':'Capturas de referência, contact sheets e estados de menu são privados/locais e não devem ser versionados nem embarcados no rebuild. Nenhum corpo de rede, source map, shader, CSS ou JS original foi copiado.','items':evidence_items}
json.dump(ev,open(f'{ROOT}/evidence.json','w'),ensure_ascii=False,indent=2)

# ---------- overlay ranges ----------
def ranges(vals,thr=.05,cap_end=None):
    out=[]; start=None; prev=None
    for p,v in vals:
        on=v is not None and v>thr
        if on and start is None: start=p
        if not on and start is not None: out.append([start,prev]); start=None
        prev=p
    if start is not None: out.append([start,prev])
    if cap_end is not None and out:
        out[-1][1]=min(out[-1][1],cap_end) if out[-1][1] is not None else cap_end
    return out
layers={}
for vp in ('desktop','mobile'):
    S=timelines[vp]['samples']
    L={}
    for key in ['kv','hint','hud','rail','hero','stakes','works','mission','calc','vision','service','cognexa']:
        L[key]=ranges([(s['p'],s['layers'][key]['op'] if s['layers'][key] else None) for s in S])
    works_end=L['works'][-1][1] if L['works'] else None
    items=[]
    for i in range(len(S[0]['layers']['worksItems'])):
        rr=ranges([(s['p'],(s['layers']['worksItems'][i]['op'] if s['layers']['works'] and s['layers']['works']['op']>0.05 and len(s['layers']['worksItems'])>i and s['layers']['worksItems'][i] else None) or (0 if not (s['layers']['works'] and s['layers']['works']['op']>0.05) else None)) for s in S])
        items.append(rr)
    if items and works_end is not None and items[-1]:
        items[-1][-1][1]=works_end
    L['worksItems']=items
    L['serviceItems']=[ranges([(s['p'],(s['layers']['serviceItems'][i]['op'] if s['layers']['service'] and s['layers']['service']['op']>0.05 and len(s['layers']['serviceItems'])>i and s['layers']['serviceItems'][i] else None) or (0 if not (s['layers']['service'] and s['layers']['service']['op']>0.05) else None)) for s in S]) for i in range(len(S[0]['layers']['serviceItems']))]
    layers[vp]=L

# ---------- viewports.json ----------
profiles=[]
for vp in ORDER:
    d=structures[vp]; ms=d['scroll']['maxScroll']; doc=d['scroll']['docHeight']
    glow=next(x for x in d['fixed'] if 'outro__glow' in x['cls'])
    outro_top=round(glow['rect'][1],2); footer_top=round(d['footer']['rect'][1],2); footer_h=round(d['footer']['rect'][3],2)
    # direct rects earlier measured in page; outro heights are canonical derived from body query captured in report generation (hardcoded from loop)
    outro_h={'desktop':1170,'desktop-small':936,'tablet':1024,'mobile':844,'mobile-small':800}[vp]
    run={}
    for s in d['sections']:
        k=s['cls'].split()[-1].replace('runway--','')
        t=round(s['rect'][1],2); h=round(s['rect'][3],2)
        run[k]={'topPx':t,'heightPx':h,'bottomPx':round(t+h,2),'progressStart':round(min(100,t/ms*100),2),'progressEnd':round(min(100,(t+h)/ms*100),2)}
    ledger=[]
    for i,s in enumerate(d['ledger']):
        t=round(s['rect'][1],2); h=round(s['rect'][3],2)
        ledger.append({'index':i,'topPx':t,'heightPx':h,'progressStart':round(min(100,t/ms*100),2),'progressEnd':round(min(100,(t+h)/ms*100),2),'textHead':s['text'][:120]})
    profiles.append({
      'id':vp,'cssViewport':[d['viewport']['w'],d['viewport']['h']],'dpr':d['viewport']['dpr'],'touchEmulation':VP_CFG[vp]['mobile'],
      'layoutMode':'desktop nav + rail' if vp in ('desktop','desktop-small') else 'collapsed header + hamburger; no rail/HUD',
      'document':{'height':doc,'maxScroll':ms,'mainHeight':round(d['scroll']['mainHeight'],2),'overflowHtml':'visible','overflowBody':'visible','scrollBehavior':'auto'},
      'header':{'heightPx':round(d['header']['rect'][3],2),'background':d['header']['bg'],'position':'fixed'},
      'h1':{'fontSize':d['headings']['h1']['style']['size'],'lineHeight':d['headings']['h1']['style']['line'],'weight':d['headings']['h1']['style']['weight']},
      'ledger':{'topPx':ledger[0]['topPx'],'heightPx':round(d['ledger'][0]['rect'][3],2),'sections':ledger[1:] if len(ledger)>1 else ledger},
      'outro':{'topPx':outro_top,'heightPx':outro_h,'progressStartRaw':round(outro_top/ms*100,2)},
      'footer':{'topPx':footer_top,'heightPx':footer_h,'progressStartRaw':round(footer_top/ms*100,2)},
      'runways':run,
      'capture':{'stepPercent':steps[vp],'progressPngCount':len(glob.glob(f'research/reference/{vp}/progress-*.png')),'manifest':f'research/measurements/progress-{vp}-{steps[vp]}.json'},
      'notes':[]
    })
bp=json.load(open(f'{ROOT}/breakpoints.json'))
viewports={'schemaVersion':1,'generatedAt':now,'method':'Medições derivadas de research/measurements/structure/*.json; percentuais = posição absoluta / maxScroll * 100, limitados a 100. Capturas em DPR 1, Chrome 159 isolado em macOS (Apple M4 Pro, ANGLE Metal).','profiles':profiles,'navigationBreakpoint':bp['binarySearch'],'breakpointSamples':bp['samples'],'limitations':['Mobile/tablet foram emulados por device metrics + touch emulation no Chrome do desktop; não são aparelhos reais.','Safe-area/notch, DPR 2/3 real, iOS Safari e Android Chrome ainda não foram testados.','O ponto de corte 768/769 foi medido para header nav/rail; outros breakpoints internos de layout não foram mapeados.']}
json.dump(viewports,open(f'{ROOT}/viewports.json','w'),ensure_ascii=False,indent=2)

# ---------- chapters.json ----------
chapter_defs=[
 {'id':'kv','runwayClass':'runway runway--kv','label':'Abertura XERO / KV','roles':['marca POSITION XERO','kicker SPECIALISTS IN','headline Web design and SEO.','parágrafo de apoio','CTA See the packages','hint SCROLL TO EXPLORE','HUD NEWS (desktop)'],'layers':['kv','hint','hud','hero'],'scene':'Ambiente quase preto (#05070A) com grade/corredor industrial, marca XERO gigante em blocos brancos e emblema X; luz fria azul/ciano, faíscas discretas e trilha binária em canvas fixo. No desktop há HUD de notícias no canto inferior direito.','camera':'Aparente aproximação/atravessamento da parede tipográfica nos primeiros ~3%; a marca e o texto inicial dão lugar ao hero textual. FOV, distância e rig exatos: unknown.','object':'Parede tipográfica, monograma e partículas binárias; movimento idle contínuo perceptível em capturas repetidas.','transitions':['0–0.5%: estado centrado kv-intro com headline e CTA.','0.5–3.5%: hero-layer textual à esquerda; scroll-hint e news-hud somem por volta de 1–1.5%.','3.5%+: hero ainda em fade até a seção seguinte.'],'interactions':['scroll-wheel','touch-swipe','keyboard-tab','skip-link'],'evidence':['E-005','E-006','E-010','E-011','E-012','E-015','E-019']},
 {'id':'works-intro','runwayClass':'runway runway--works-intro','label':'Demanda / Stakes → início de Works','roles':['H1 Web design and SEO for South African businesses','subheadline para negócios sul-africanos','serviços WEB DEVELOPMENT / SEARCH & AI VISIBILITY / LEAD SYSTEMS','definição de position zero','CTA Your website built free: see the packages','3 frases de stakes + kicker POSITION ZERO IS WHERE THAT DECISION GETS MADE','SELECTED WORK'],'layers':['hero','stakes','works'],'scene':'Parede de tipografia WORKS repetida, grande X metálico/facetado e peças cromadas; luz azul-violeta com acentos âmbar. No fim do bloco surge um objeto metálico radial claro (leque de lâminas/prismas) que introduz os trabalhos.','camera':'A câmera acompanha a mudança de escala do X e desloca o enquadramento para o objeto radial; câmera versus objeto não foi separado com precisão: inferred.','object':'Letras WORKS, X facetado, lâminas metálicas e brilho especular; transição de estado escuro para a galeria.','transitions':['hero-layer ativo aproximadamente 0.5–3.5% (desktop) / 0.5–2.5% (mobile).','stakes-layer ~4.5–7.5% desktop / 3.5–6% mobile, com três linhas e kicker.','works-layer começa ~8% desktop / 6.5% mobile.'],'interactions':['scroll-wheel','touch-swipe','keyboard-tab'],'evidence':['E-005','E-006','E-010','E-011','E-012','E-013','E-019']},
 {'id':'works','runwayClass':'runway runway--works','label':'Selected work / 7 projetos','roles':['rótulo de resultado por projeto','título/link do projeto','descrição','3 tags por projeto','link SELECTED WORK'],'layers':['works','worksItems'],'scene':'Galeria sequencial de sete peças visuais: Cognexa, Tiny Homes SA, Otaku Kulture, Cajee Botes, Vital Socks, Austek Engineering e Peak Leads. Cada projeto ocupa o fundo/3D com paleta e composição próprias; o texto fica à esquerda no desktop e sobre fundo escurecido no mobile.','camera':'Painéis/imagens entram em sequência e deslizam pelo enquadramento; câmera e object motion não foram separados: unknown/inferred.','object':'Sete painéis de projeto com rotação/inclinação, tipografia WORKS ao fundo e variação cromática por peça; overlay textual cruza em fade.','transitions':['works-layer ativo ~8–30.5% desktop / 6.5–25% mobile.','Itens 0–6 ativos em faixas consecutivas de ~2.5–3% cada (desktop) / ~2–2.5% (mobile).','SELECTED WORK permanece no canto inferior esquerdo durante a camada.'],'interactions':['works-item-link','selected-work-link','scroll-wheel','touch-swipe'],'evidence':['E-005','E-006','E-010','E-011','E-013','E-019']},
 {'id':'works-outro','runwayClass':'runway runway--works-outro','label':'Transição X → Position Zero','roles':['continuação de SELECTED WORK','início de POSITION ZERO'],'layers':['works','mission'],'scene':'X monumental de lâminas/barras metálicas e diagonais, com luz âmbar/laranja e azul; em seguida uma cunha branca substitui o quadro escuro.','camera':'Movimento de aproximação/rotação do X até o wipe branco; parâmetros exatos unknown.','object':'Estrutura X, planos diagonais e varredura de luz; transição de alto contraste para o painel branco.','transitions':['works-layer até ~30.5% desktop / 25% mobile.','mission-layer começa ~30.5% desktop / 24.5% mobile e domina o branco em ~32–33%.'],'interactions':['scroll-wheel','touch-swipe'],'evidence':['E-005','E-006','E-010','E-011','E-013']},
 {'id':'mission-in','runwayClass':'runway runway--mission-in','label':'Position Zero — entrada branca','roles':['POSITION ZERO (wordmark)','transição de luz'],'layers':['mission'],'scene':'Painel branco do Position Zero em formação: cunha/ângulo escuro residual no topo e marcas de registro; a luz ambiente é branco-azulada.','camera':'Sem corte de câmera distinto; a composição branca permanece fixa enquanto o conteúdo é revelado.','object':'Camada branca com grade de pontos/marcas de registro e brilho ciano nas bordas.','transitions':['mission-layer já visível desde ~30.5% desktop / 24.5% mobile; branco consolidado no início desta runway.'],'interactions':['scroll-wheel','touch-swipe'],'evidence':['E-005','E-006','E-010','E-011','E-013']},
 {'id':'mission','runwayClass':'runway runway--mission','label':'Position Zero — proof statement','roles':['heading visual POSITION ZERO','03 Every enquiry is tracked.','02 Reports show cost per lead.','01 We judge the work by enquiries.','Position zero is the answer above the answers. That’s where we put service businesses.'],'layers':['mission'],'scene':'Painel branco com grade pontilhada, cruzetas/marcas de registro e brilho ciano-azulado nas bordas; wordmark POSITION ZERO em SVG; três linhas numeradas à direita e frase em inglês no rodapé esquerdo.','camera':'Estático/scrub vertical; a câmera não muda de forma evidente, mas a luz e a revelação das linhas acompanham o progresso.','object':'Wordmark SVG, linhas de texto em Archivo 28.8px no desktop (15px no mobile), pontos e brilho de borda; a camada começa a sair quando a calculadora entra.','transitions':['mission-layer ativo ~30.5–40% desktop / 24.5–32.5% mobile.','Linhas 03/02/01 aparecem progressivamente; frase EN entra depois.','Saída em fade para o cartão da calculadora.'],'interactions':['scroll-wheel','touch-swipe'],'evidence':['E-005','E-006','E-010','E-011','E-012','E-013','E-019']},
 {'id':'calc','runwayClass':'runway runway--calc','label':'Calculadora de receita','roles':['FREE TOOL','How much revenue are missed leads costing you?','descrição da ferramenta','3 labels de slider','valores atuais','resultado anual','resultado mensal e clientes','nota aritmética','link how to count your enquiries','CTA Talk through your numbers →'],'layers':['calc'],'scene':'Cartão branco grande sobre campo de luz branco-azulada/ciano, com grade sutil e marcas de registro; texto escuro (#10161C/#46525C), sliders circulares e resultado anual em destaque.','camera':'Overlay fixo; não há câmera 3D própria — o fundo claro permanece enquanto o cartão entra/sai em fade.','object':'Três sliders HTML nativos estilizados, saídas formatadas em R$, total anual, subtítulo mensal e CTA laranja; layout muda para coluna no mobile.','transitions':['calc-layer ativo ~39.5–47.5% desktop / 32–38.5% mobile.','Entrada em fade junto ao fim de mission; saída em fade antes de First 90 days.'],'interactions':['calc-worth','calc-leads','calc-close','calc-keyboard','calc-note-link','calc-cta-link'],'evidence':['E-005','E-006','E-010','E-011','E-012','E-013','E-015','E-019']},
 {'id':'vision','runwayClass':'runway runway--vision','label':'The first 90 days','roles':['THE FIRST 90 DAYS','01 / AUDIT + texto','02 / BUILD + texto','03 / COMPOUND + texto','Written down before you sign. No twelve-month lock-in.'],'layers':['vision'],'scene':'Painel branco com wordmark THE FIRST 90 DAYS em SVG, cruzetas de registro, três colunas (Audit/Build/Compound) e linha final; luz ciano-esverdeada nas bordas.','camera':'Estático; a saída dissolve em luz/bandas desfocadas.','object':'Wordmark, três colunas de texto, marcas de registro e gradiente de luz; no mobile as colunas empilham.','transitions':['vision-layer ativo ~46.5–52.5% desktop / 38–42.5% mobile.','Saída em fade/lavagem clara; service-layer começa a surgir por volta de 52% desktop / 42% mobile.'],'interactions':['scroll-wheel','touch-swipe'],'evidence':['E-005','E-006','E-010','E-011','E-012','E-013','E-019']},
 {'id':'vision-out','runwayClass':'runway runway--vision-out','label':'Transição luminosa para serviços','roles':['transição visual sem texto principal'],'layers':['vision','service'],'scene':'Lavagem de luz branco-ciano com faixas/riscos desfocados no desktop (~55–56%) e campo verde-água no mobile (45%); em seguida o fundo volta ao escuro.','camera':'Sem câmera de cena; transição de cor/luz e reorganização de camadas.','object':'Brilho volumétrico/luzes lineares; não há objeto principal distinto.','transitions':['vision-layer até ~52.5% desktop / 42.5% mobile.','service-layer ensaia entrada em ~52–54% desktop / 42–46% mobile e consolida em ~58–59% / 46%.'],'interactions':['scroll-wheel','touch-swipe'],'evidence':['E-005','E-006','E-010','E-011','E-013']},
 {'id':'service-in','runwayClass':'runway runway--service-in','label':'Serviços — entrada','roles':['HAND-BUILT (rótulo)','prévia visual de interface/código'],'layers':['service'],'scene':'Fundo escuro retorna com grade/painéis de UI e lâminas 3D; rótulo HAND-BUILT e início do serviço 01.','camera':'A câmera avança sobre painéis de interface; detalhes exatos unknown.','object':'Painéis de UI/código flutuantes, linhas de grade e luz azul.','transitions':['service-layer ativo a partir de ~58–59% desktop / 46% mobile; item 01 definido em ~59.5% / 46.5%.'],'interactions':['scroll-wheel','touch-swipe'],'evidence':['E-005','E-006','E-010','E-011','E-013']},
 {'id':'service','runwayClass':'runway runway--service','label':'Serviços 01/02 + transição azul','roles':['01 / WEB DEVELOPMENT — Websites built for leads','descrição e linha EN','02 / AI + TRADITIONAL SEO — Search & AI visibility','descrição e linha EN','numeral grande 02 / transição azul'],'layers':['service','serviceItems'],'scene':'Dois blocos de serviço sobre composição escura com painéis de UI/código. Após o segundo bloco, o fundo vira azul profundo com numeral gigante 02 e transição para Cognexa.','camera':'Painéis de serviço deslizam/avançam; após o item 02 a câmera parece mergulhar no painel azul.','object':'Dois itens de serviço, ícones/rótulos em mono, títulos Archivo 43.2px (desktop)/40px (mobile), painéis de UI e grande numeral 02.','transitions':['service-layer ativo em ~52–54% e ~59–77% desktop; ~42–62% mobile.','Item 01: ~59.5–64% desktop / 46.5–52% mobile.','Item 02: ~64–68.5% desktop / 52–55.5% mobile.','Depois de ~68.5% desktop / 55.5% mobile, a camada permanece mostrando a transição azul até a entrada de Cognexa.'],'interactions':['scroll-wheel','touch-swipe'],'evidence':['E-005','E-006','E-010','E-011','E-012','E-013','E-019']},
 {'id':'cognexa','runwayClass':'runway runway--cognexa','label':'Cognexa — AI search','roles':['WHERE OUR AI SEARCH WORK COMES FROM','wordmark Cognexa','texto sobre a empresa de IA','link cognexa.co.za','AUTOMATION / AI SEARCH OPTIMISATION / CUSTOM AI BUILDS'],'layers':['cognexa'],'scene':'Cartão escuro emoldurado por linhas finas e cruzetas nos cantos; kicker ciano, wordmark grande Cognexa com X, texto à esquerda e três rótulos em mono; depois fade para preto.','camera':'Estático com parallax/scale sutil do wordmark; parâmetros unknown.','object':'Moldura retangular, wordmark Cognexa, X, linhas de canto e texto; sem câmera 3D distinta.','transitions':['cognexa-layer ativo ~73–77% desktop / 59–62% mobile.','Fade para preto antes do ledger (~78% desktop / 63% mobile).'],'interactions':['cognexa-link','cognexa-domain-link','scroll-wheel','touch-swipe'],'evidence':['E-005','E-006','E-010','E-011','E-012','E-013','E-019']},
 {'id':'ledger','runwayClass':'section.ledger','label':'Ledger estático escuro','roles':['Founder-led, with open-book reporting','Where the leads go missing','The website and the search come first','Why businesses work with us','Up and running in 3 steps','Industries we serve','Where we work','Latest posts'],'layers':[],'scene':'Seções DOM em fluxo normal sobre #05070A, sem overlay 3D fixo: fundadores/estatísticas, problema, serviços, por que, processo, indústrias, mercados e blog. Imagens: retrato dos fundadores e três thumbnails de blog.','camera':'Não se aplica — conteúdo em fluxo normal; o canvas WebGL permanece ao fundo, mas o ledger tem z-index próprio e fundo sólido.','object':'Cards, grids, números, links, imagem de fundadores e thumbnails de artigos.','transitions':['Sem scrub de câmera; entradas por layout/scroll nativo do documento.','O ledger ocupa ~80–99% do scroll no desktop e ~65–98% no mobile.'],'interactions':['ledger-links','footer-links','scroll-wheel','touch-swipe'],'evidence':['E-005','E-006','E-010','E-012','E-014','E-019']},
 {'id':'outro','runwayClass':'div#outro.outro','label':'CTA final + X luminoso','roles':['Your free website, built in code.','We build it free, then from $49.90 a month…','CTA See the packages','telefone +27 66 241 2155','CENTURION, GAUTENG · WE REPLY WITHIN 24 HOURS'],'layers':[],'scene':'CTA final alinhado à esquerda em fundo escuro; à direita, marca X luminosa com halo ciano/azul e reflexo no chão, em camadas canvas (outro__glow, outro__lottie) e SVG.','camera':'Não se aplica — composição de saída em fluxo, com animação/glow contínuos.','object':'Marca X, halo/glow, piso reflexivo e blocos de oferta; footer sobreposto na base do container.','transitions':['Entra no viewport perto do fim (~99.1% desktop / ~97.7% mobile; parte do conteúdo só aparece no scroll máximo).','O footer aparece na base do viewport final.'],'interactions':['outro-packages-link','outro-phone-link'],'evidence':['E-005','E-006','E-010','E-012','E-019']},
 {'id':'footer','runwayClass':'footer.footer','label':'Footer','roles':['Home / Packages / Blog / Work / SEO Packages / About / Cognexa / Contact / How We Work / FAQ / Markets / Web Design South Africa / Web Design Pretoria / SEO South Africa / Web Design Johannesburg','telefone','Blog / Web Design Prices / Instagram / Facebook / TikTok / LinkedIn / Sortlist','Contact us / Privacy Policy / Terms','copyright 2026'],'layers':[],'scene':'Rodapé escuro com colunas de links, contato, redes sociais e copyright; alinhamento muda de 4 colunas no desktop para blocos no mobile.','camera':'Não se aplica.','object':'Links, botões de contato, redes e texto legal.','transitions':['Visível apenas no viewport final (topo absoluto maior que maxScroll no desktop).'],'interactions':['footer-links','footer-phone-link','footer-legal-links'],'evidence':['E-005','E-006','E-010','E-012','E-019']},
]

# preliminary manual layer names mapping to timeline keys
layers_map={'desktop':layers['desktop'],'mobile':layers['mobile']}
chapters=[]
for c in chapter_defs:
    cid=c['id']
    item={'id':cid,'runwayClass':c['runwayClass'],'label':c['label'],'visibleTextRoles':c['roles'],'sceneDescription':c['scene'],'cameraMotionDescription':c['camera'],'objectMotionDescription':c['object'],'overlayTransitions':c['transitions'],'interactionIds':c['interactions'],'evidenceIds':c['evidence'],'confidence':{'visual':'observed','camera':'inferred/unknown','overlay':'observed'},'viewports':{}}
    for vp in ORDER:
        d=structures[vp]; ms=d['scroll']['maxScroll']; doc=d['scroll']['docHeight']
        if cid=='ledger':
            t=structures[vp]['ledger'][0]['rect'][1]; h=structures[vp]['ledger'][0]['rect'][3]
        elif cid=='outro':
            glow=next(x for x in d['fixed'] if 'outro__glow' in x['cls']); t=glow['rect'][1]; h={'desktop':1170,'desktop-small':936,'tablet':1024,'mobile':844,'mobile-small':800}[vp]
        elif cid=='footer':
            t=d['footer']['rect'][1]; h=d['footer']['rect'][3]
        else:
            s=next(x for x in d['sections'] if x['cls']==c['runwayClass']); t=s['rect'][1]; h=s['rect'][3]
        entry={'topPx':round(t,2),'heightPx':round(h,2),'bottomPx':round(t+h,2),'progressStartRaw':round(t/ms*100,2),'progressEndRaw':round((t+h)/ms*100,2),'progressStart':round(min(100,t/ms*100),2),'progressEnd':round(min(100,(t+h)/ms*100),2)}
        item['viewports'][vp]=entry
    active_keys = {
        'kv': ['kv','hint','hud','rail','hero'],
        'works-intro': ['hero','stakes','works'],
        'works': ['works','worksItems'],
        'works-outro': ['works','mission'],
        'mission-in': ['mission'],
        'mission': ['mission'],
        'calc': ['calc'],
        'vision': ['vision'],
        'vision-out': ['vision','service'],
        'service-in': ['service'],
        'service': ['service','serviceItems','rail'],
        'cognexa': ['cognexa'],
    }
    if cid in active_keys:
        keys = active_keys[cid]
        item['observedActiveProgress']={vp:{k:layers_map[vp].get(k) for k in keys} for vp in ('desktop','mobile')}
    else:
        item['observedActiveProgress']=None
    chapters.append(item)

ch={'schemaVersion':1,'generatedAt':now,'method':'Geometria absoluta em px por viewport; progressStart/End = posição / maxScroll * 100, limitado a 100. Faixas observedActiveProgress vêm de 201 amostras a 0.5% em desktop/mobile (limiar de opacidade > 0.05); viewports não primários não têm timeline de overlay a 0.5%.','chapters':chapters}
json.dump(ch,open(f'{ROOT}/chapters.json','w'),ensure_ascii=False,indent=2)
print('wrote evidence, viewports, chapters:',len(chapters),'chapters;',len(profiles),'profiles')
print('active ranges desktop keys', {k:layers_map['desktop'][k] for k in ['kv','hint','hud','rail','hero','stakes','works','mission','calc','vision','service','cognexa']})
print('works items D',layers_map['desktop']['worksItems'],'M',layers_map['mobile']['worksItems'])
print('service items D',layers_map['desktop']['serviceItems'],'M',layers_map['mobile']['serviceItems'])
