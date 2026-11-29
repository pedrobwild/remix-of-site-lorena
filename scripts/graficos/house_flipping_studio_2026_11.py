#!/usr/bin/env python3
"""Gráficos e imagem de compartilhamento do artigo
/conteudos/house-flipping-studio-sao-paulo (nov/2026).

Os números estão embutidos abaixo e vêm de três fontes:

- PREMIO: levantamento Bewild de preço pedido, 466 anúncios de venda de studios de
  22 a 30 m², sem vaga, em 29 prédios de São Paulo (QuintoAndar, lidos em 27/11/2026).
  Prêmio por m² sobre a unidade sem armários do mesmo prédio, com controle de área e
  intervalo de 95% (reamostragem por prédio). Preço de anúncio, não de venda fechada.
- CUSTO: orçamentos de reforma completa da Bewild para imóveis de 24 a 28 m².
  Reforma completa: Índice Bewild, edição de novembro de 2026. Marcenaria: preço por
  item nos orçamentos criados de 18/03 a 26/11/2026 (consulta de 29/11/2026), dentro
  de uma reforma completa, sem projeto nem gestão.
- DESCONTO: simulação do artigo (unidade cujas vizinhas sem armários pedem R$ 375 mil,
  reforma completa, 4% de custos de compra, 6% de corretagem, 15% sobre o ganho).

Uso: python3 scripts/graficos/house_flipping_studio_2026_11.py [--og]
Gera a versão larga (viewBox 600) e a de celular (380 de largura, sufixo -m) em
public/images/blog/house-flipping-studio-sao-paulo/ e imprime, por arquivo, nome,
largura e altura (usados no <img> do artigo).
"""
import os, sys, textwrap
sys.path.insert(0, os.path.dirname(__file__))
import pilar_custo_2026_11 as g
import perfil_quem_reforma_2026_11 as p  # aplica o corte e o tamanho mínimo da versão de celular
from pilar_custo_2026_11 import Svg, AZUL, LARANJA, TINTA, CINZA, LINHA, MARCA, brl, esc

SLUG = "house-flipping-studio-sao-paulo"
OUT = os.path.join(p.RAIZ, "public", "images", "blog", SLUG)

BASE_SEM_ARMARIOS = 375000  # preço pedido mediano das 69 unidades sem armários
ANUNCIOS, PREDIOS, SEM_ARMARIOS = 466, 29, 69
# (estado, prêmio %, intervalo de 95%, anúncios)
PREMIO = [
    ("Só ar-condicionado ou um armário", 4.7, (0.1, 9.7), 23),
    ("Armários na cozinha e no quarto", 13.4, (10.5, 16.5), 49),
    ("Mobiliado", 16.6, (13.5, 20.0), 325),
]
REFORMA_COMPLETA = (70537, 241)       # mediana, orçamentos (Índice Bewild, 24 a 28 m²)
MARCENARIA_TODA = (22790, 241)        # mediana, orçamentos com marcenaria
ARMARIOS_COZ_QUARTO = (16050, 175)    # armários da cozinha + guarda-roupa
# (rótulo, preço de compra, resultado líquido)
DESCONTO = [
    ("Sem desconto", 375000, -49522),
    ("13% de desconto", 326250, 1001),
    ("20% de desconto", 300000, 24206),
    ("25% de desconto", 281250, 40781),
]
FONTE_ANUNCIOS = f"Fonte: Bewild, {ANUNCIOS} anúncios de venda, 27/11/2026"
FONTE_MISTA = "Fonte: Bewild, anúncios e orçamentos, nov/2026"


def pc(v):
    return f"{v:.1f}".replace(".", ",") + "%"


def premio_rs(v):
    """Prêmio em reais sobre a unidade sem armários (mesma conta do artigo)."""
    return round(BASE_SEM_ARMARIOS * v / 100)


assert premio_rs(13.4) == 50250 and premio_rs(16.6) == 62250


def c_premio(W):
    linhas = [(e, f"{n} anúncios · intervalo de {pc(a)} a {pc(b)}", v, "+" + pc(v)) for e, v, (a, b), n in PREMIO]
    s = Svg(W, "Prêmio pedido por m² sobre o studio sem armários do mesmo prédio",
            "; ".join(f"{e}: {t}, {nota}" for e, nota, _, t in linhas)
            + f". {ANUNCIOS} anúncios de venda de studios de 22 a 30 m² em {PREDIOS} prédios de São Paulo, lidos em 27/11/2026. Preço pedido, não de venda fechada.")
    y = s.cabecalho("LEVANTAMENTO BEWILD · NOV/2026", "Studio com armários pede 13,4% a mais que o vizinho sem armários",
                    f"Preço pedido por m² acima da unidade sem armários do mesmo prédio. {ANUNCIOS} anúncios de venda em {PREDIOS} prédios de São Paulo.")
    y = p.barras(s, y + 6, linhas, 20.0, destaque=("Armários na cozinha e no quarto",), passo=66)
    y = p.nota(s, y - 6, f"Preço de anúncio, não de venda fechada. Studios de 22 a 30 m², sem vaga. Base da comparação: {SEM_ARMARIOS} unidades sem armários. "
                         "Intervalo de 95%. Laranja: o estado que a marcenaria entrega sem os móveis.")
    return s.salvar("01-premio-por-estado", s.rodape(y + 4, FONTE_ANUNCIOS))


def c_custo(W):
    grupos = [
        ("MOBILIADO", [("Prêmio pedido no anúncio", "", premio_rs(16.6)),
                       ("Reforma completa", f"{REFORMA_COMPLETA[1]} orçamentos", REFORMA_COMPLETA[0])]),
        ("ARMÁRIOS NA COZINHA E NO QUARTO", [("Prêmio pedido no anúncio", "", premio_rs(13.4)),
                                             ("Marcenaria de todos os ambientes", f"{MARCENARIA_TODA[1]} orçamentos", MARCENARIA_TODA[0]),
                                             ("Armários da cozinha e guarda-roupa", f"{ARMARIOS_COZ_QUARTO[1]} orçamentos", ARMARIOS_COZ_QUARTO[0])]),
    ]
    devolve = round(100 * premio_rs(16.6) / REFORMA_COMPLETA[0])
    assert devolve == 88 and premio_rs(13.4) > 2 * MARCENARIA_TODA[0]
    s = Svg(W, "Prêmio pedido no anúncio e custo nos orçamentos da Bewild",
            "; ".join(f"{t.capitalize()}: " + ", ".join(f"{r.lower()} {brl(v)}" + (f" ({n})" if n else "") for r, n, v in itens) for t, itens in grupos)
            + ". Prêmio sobre uma unidade de R$ 375 mil; custos medianos para imóveis de 24 a 28 m².")
    y = s.cabecalho("PRÊMIO × CUSTO", f"O anúncio devolve {devolve}% da reforma completa e mais que o dobro da marcenaria",
                    "Quanto o anúncio pede a mais sobre uma unidade de R$\u00a0375\u00a0mil e quanto custa nos orçamentos da Bewild de 24 a 28\u00a0m².")
    y = p.legenda(s, y + 2, [(LARANJA, "Prêmio pedido no anúncio"), (AZUL, "Custo mediano nos orçamentos")]) + 6
    vmax = REFORMA_COMPLETA[0]
    for k, (titulo, itens) in enumerate(grupos):
        if k: y += 8
        s.t(32, y, titulo, 12 if W == 600 else 13, "m", MARCA, 700, extra=' letter-spacing="1"'); y += 26
        y = p.barras(s, y, [(r, n, v, brl(v)) for r, n, v in itens], vmax, destaque=("Prêmio pedido no anúncio",), passo=50)
    y = p.nota(s, y - 2, "Prêmio: preço de anúncio, não de venda fechada. Custos: orçamentos de reforma completa; a marcenaria é o preço dentro "
                         "dessa reforma, sem projeto nem gestão (orçamentos de 18/03 a 26/11/2026).")
    return s.salvar("02-premio-x-custo", s.rodape(y + 4, FONTE_MISTA))


def c_desconto(W):
    s = Svg(W, "Resultado líquido do flip com reforma completa, por desconto obtido na compra",
            "; ".join(f"{r} (compra por {brl(c)}): {'prejuízo' if v < 0 else 'resultado'} de {brl(abs(v))}" for r, c, v in DESCONTO)
            + ". Simulação para um studio cujos vizinhos sem armários pedem R$ 375 mil.")
    y = s.cabecalho("DE ONDE VEM O LUCRO", "Com reforma completa, o flip só empata com 13% de desconto na compra",
                    "Resultado líquido de comprar, reformar e vender um studio cujos vizinhos sem armários pedem R$\u00a0375\u00a0mil.")
    y = p.legenda(s, y + 2, [(LARANJA, "Prejuízo"), (AZUL, "Resultado positivo")]) + 6
    neg, pos = max(-v for _, _, v in DESCONTO), max(v for _, _, v in DESCONTO)
    larg = s.W - 64 - 96  # espaço para o valor à direita da maior barra positiva
    un = larg / (neg + pos)
    x0 = 32 + neg * un
    topo = y - 14
    fn = 12.5 if W == 600 else p.CELULAR_MIN
    for r, c, v in DESCONTO:
        s.t(32, y, r, 14.5, "s", TINTA, 600)
        s.t(s.W - 32, y, f"compra por {brl(c)}", fn, "m", CINZA, anchor="end")
        w = max(abs(v) * un, 2)
        s.rect(x0 - w if v < 0 else x0, y + 8, w, 16, LARANJA if v < 0 else AZUL, 4)
        s.t((x0 if v < 0 else x0 + w) + 8, y + 21, ("− " if v < 0 else "+ ") + brl(abs(v)), 14, "s", TINTA, 700)
        y += 54
    s.line(x0, topo + 16, x0, y - 26, CINZA, 1)
    y = p.nota(s, y - 6, "Simulação: reforma de R$ 70.537, venda pelo preço pedido do mobiliado (R$ 437.250), 4% de custos de compra, "
                         "6% de corretagem e 15% de imposto sobre o ganho. Não inclui condomínio, IPTU nem custo do capital.")
    return s.salvar("03-resultado-por-desconto", s.rodape(y + 4, "Fonte: Bewild, simulação com dados de nov/2026"))


def og():
    """Imagem de compartilhamento (1200×630). Precisa de rsvg-convert, Pillow e das
    fontes Manrope e JetBrains Mono instaladas (as de src/assets/fonts)."""
    import subprocess, tempfile
    from PIL import Image
    o = ['<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">'
         "<style>.s{font-family:Manrope, 'Helvetica Neue', Helvetica, Arial, sans-serif}.m{font-family:'JetBrains Mono', Menlo, Consolas, monospace}</style>"
         f'<rect width="1200" height="630" fill="#FFFFFF"/><rect width="520" height="630" fill="{MARCA}"/>']
    def t(x, y, txt, size, cls="s", fill=TINTA, weight=None, extra=""):
        w = f' font-weight="{weight}"' if weight else ""
        o.append(f'<text x="{x}" y="{y}" class="{cls}" font-size="{size}" fill="{fill}"{w}{extra}>{esc(txt)}</text>')
    t(48, 186, "LEVANTAMENTO BEWILD · NOV/2026", 17, "m", "#9FB3C8", 500, ' letter-spacing="3"')
    t(48, 248, "House flipping", 44, "s", "#FFFFFF", 700, ' letter-spacing="-1"')
    t(48, 300, "de studio em SP:", 44, "s", "#FFFFFF", 700, ' letter-spacing="-1"')
    t(48, 352, "quanto a reforma", 44, "s", "#F0A36B", 700, ' letter-spacing="-1"')
    t(48, 404, "devolve na venda", 44, "s", "#F0A36B", 700, ' letter-spacing="-1"')
    for k, l in enumerate(textwrap.wrap(f"Preço pedido em {ANUNCIOS} anúncios, comparado dentro do mesmo prédio.", 38)):
        t(48, 452 + k * 28, l, 19, "s", "#D5DEE8")
    t(48, 582, "bewild.com.br", 17, "m", "#FFFFFF", 700, ' letter-spacing="3"')
    t(576, 70, "PRÊMIO PEDIDO POR M²", 15, "m", MARCA, 700, ' letter-spacing="3"')
    t(576, 106, "Sobre o studio sem armários do mesmo prédio.", 21, "s", TINTA, 700)
    y = 172
    for e, v, (a, b), n in PREMIO:
        t(576, y, e, 19, "s", TINTA, 600)
        w = 430 * v / 20.0
        o.append(f'<rect x="576" y="{y + 14}" width="{w:.1f}" height="22" rx="6" fill="{LARANJA if e.startswith("Armários") else AZUL}"/>')
        t(576 + w + 14, y + 33, "+" + pc(v), 23, "s", TINTA, 700)
        t(576, y + 62, f"{n} anúncios · intervalo de {pc(a)} a {pc(b)}", 14, "m", CINZA)
        y += 112
    o.append(f'<line x1="576" y1="518" x2="1148" y2="518" stroke="{LINHA}" stroke-width="1"/>')
    for k, l in enumerate(textwrap.wrap(f"Anúncios de venda de studios de 22 a 30 m² em {PREDIOS} prédios de São Paulo, lidos em 27/11/2026. "
                                        "Preço pedido, não de venda fechada. Fonte: levantamento Bewild.", 80)):
        t(576, 546 + k * 21, l, 13.5, "s", CINZA)
    o.append("</svg>")
    tmp = os.path.join(tempfile.mkdtemp(), "og.svg")
    open(tmp, "w", encoding="utf8").write("".join(o))
    png = os.path.join(OUT, "og-house-flipping-studio.png")
    subprocess.run(["rsvg-convert", "-w", "1200", "-h", "630", tmp, "-o", png], check=True)
    img = Image.open(png).convert("RGBA")
    logo = Image.open(os.path.join(p.RAIZ, "src", "assets", "bewild-logo-white-480.webp")).convert("RGBA")
    logo = logo.resize((176, round(176 * logo.height / logo.width)), Image.LANCZOS)
    img.alpha_composite(logo, (46, 48))
    img.convert("RGB").save(png, optimize=True)
    return os.path.basename(png), 1200, 630


if __name__ == "__main__":
    g.OUT = OUT
    os.makedirs(OUT, exist_ok=True)
    for f in (c_premio, c_custo, c_desconto):
        for W in (600, 420): print(*f(W))
    if "--og" in sys.argv: print(*og())
