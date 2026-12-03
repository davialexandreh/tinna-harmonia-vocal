*** Settings ***
Documentation       Mídia do hero: vídeo de fundo e retrato da Tinna.
...                 O Chromium do Playwright não traz codec H.264, então aqui
...                 se verifica o elemento e os atributos, não a reprodução.
Resource            resources/comum.resource
Test Teardown       Close Browser    ALL

*** Test Cases ***
Vídeo De Fundo Não Atrapalha Quem Está Lendo
    Abrir Site No Desktop
    Sleep    1s
    ${video} =    Evaluate JavaScript    ${None}
    ...    () => { const v = document.querySelector('video'); return JSON.stringify({ existe: !!v, mudo: v?.muted, semControles: !v?.controls, emLoop: v?.loop, naLinha: v?.playsInline, posterAntes: !!document.querySelector('main section picture img') && !!(v.compareDocumentPosition(document.querySelector('main section picture img')) & Node.DOCUMENT_POSITION_PRECEDING) }); }
    Should Contain    ${video}    "existe":true
    Should Contain    ${video}    "mudo":true
    Should Contain    ${video}    "semControles":true
    Should Contain    ${video}    "emLoop":true
    Should Contain    ${video}    "naLinha":true
    Should Contain    ${video}    "posterAntes":true

Cada Tela Recebe O Seu Vídeo E O Seu Pôster
    [Documentation]    Vídeo vertical no celular, horizontal do tablet em diante.
    ...    O pôster vem do <picture> e o vídeo do script, pela mesma regra.
    Abrir Site No Celular
    ${celular} =    Evaluate JavaScript    ${None}
    ...    () => new Promise(ok => setTimeout(() => { const v = document.querySelector('video'); const i = document.querySelector('main section picture img'); ok(JSON.stringify({ video: v.getAttribute('src'), poster: i.currentSrc.split('/').pop() })); }, 1000))
    Should Contain    ${celular}    hero-mobile.mp4
    Should Contain    ${celular}    hero-mobile-poster.jpg
    Close Browser    ALL

    New Browser    chromium    headless=${True}
    New Context    viewport={'width': 768, 'height': 1024}
    New Page    ${BASE_URL}
    ${tablet} =    Evaluate JavaScript    ${None}
    ...    () => new Promise(ok => setTimeout(() => { const v = document.querySelector('video'); const i = document.querySelector('main section picture img'); ok(JSON.stringify({ video: v.getAttribute('src'), poster: i.currentSrc.split('/').pop() })); }, 1000))
    Should Contain    ${tablet}    hero-desktop.mp4
    Should Contain    ${tablet}    hero-desktop-poster.jpg

Retrato Da Tinna Fica No Bloco De Quem Ensina, Não No Hero
    [Documentation]    A foto é da seção "quem ensina" e carrega em lazy: no
    ...    hero ela competiria com o vídeo e com o LCP.
    Abrir Site No Celular
    ${onde} =    Evaluate JavaScript    ${None}
    ...    () => { const i = document.querySelector('img[alt*="Tinna"]'); const hero = document.querySelector('main section'); return JSON.stringify({ noHero: !!hero.querySelector('img[alt*="Tinna"]'), lazy: i.loading, secao: i.closest('section')?.querySelector('h2')?.textContent ?? '' }); }
    Should Contain    ${onde}    "noHero":false
    Should Contain    ${onde}    "lazy":"lazy"
    Should Contain    ${onde}    Tinna Silva

    ${img} =    Evaluate JavaScript    ${None}
    ...    () => { const i = document.querySelector('img[alt*="Tinna"]'); i.scrollIntoView({ block: 'center', behavior: 'instant' }); return new Promise(ok => { const pronto = () => ok(JSON.stringify({ carregou: i.complete && i.naturalWidth > 0, alt: i.alt, arquivo: i.currentSrc.split('/').pop(), temDimensoes: !!(i.getAttribute('width') && i.getAttribute('height')) })); i.complete ? pronto() : i.addEventListener('load', pronto, { once: true }); }); }
    Should Contain    ${img}    "carregou":true
    Should Contain    ${img}    "temDimensoes":true
    Should Contain    ${img}    tinna-480.webp

Com Movimento Reduzido O Vídeo Não Toca
    [Documentation]    O elemento existe sempre, para o pôster aparecer no
    ...    primeiro quadro. O que movimento reduzido garante é que ele fique
    ...    parado e sem arquivo: nenhum byte de vídeo é baixado.
    New Browser    chromium    headless=${True}
    New Context    viewport={'width': 1280, 'height': 800}    reducedMotion=reduce
    New Page    ${BASE_URL}
    Sleep    1.5s
    ${estado} =    Evaluate JavaScript    ${None}
    ...    () => { const v = document.querySelector('video'); return JSON.stringify({ existe: !!v, parado: v.paused, semAutoplay: !v.hasAttribute('autoplay'), semArquivo: !v.getAttribute('src'), poster: document.querySelector('main section picture img').currentSrc.split('/').pop() }); }
    Should Contain    ${estado}    "existe":true
    Should Contain    ${estado}    "parado":true
    Should Contain    ${estado}    "semAutoplay":true
    Should Contain    ${estado}    "semArquivo":true
    Should Contain    ${estado}    hero-desktop-poster.jpg

Sem JavaScript O Pôster Aparece Do Mesmo Jeito
    [Documentation]    Sem script não há quem mande tocar, e é o pôster que
    ...    preenche a tela. É por isso que o vídeo não traz autoplay no HTML.
    New Browser    chromium    headless=${True}
    New Context    viewport={'width': 1280, 'height': 800}    javaScriptEnabled=${False}
    New Page    ${BASE_URL}
    ${poster} =    Get Attribute    main section picture img    src
    Should Contain    ${poster}    hero-desktop-poster.jpg
    # Sem JavaScript não dá para avaliar script na página: a ausência do
    # atributo se verifica pelo próprio seletor.
    Get Element Count    video[autoplay]    ==    0
