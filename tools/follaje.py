"""Genera assets/follaje-a.svg … follaje-g.svg: las ramas de hojas que se usan como máscara en los costados.
Uso: python tools/follaje.py
"""
import math

def bez(p, t):
    a, b, c, d = p
    u = 1 - t
    x = u**3*a[0] + 3*u*u*t*b[0] + 3*u*t*t*c[0] + t**3*d[0]
    y = u**3*a[1] + 3*u*u*t*b[1] + 3*u*t*t*c[1] + t**3*d[1]
    dx = 3*u*u*(b[0]-a[0]) + 6*u*t*(c[0]-b[0]) + 3*t*t*(d[0]-c[0])
    dy = 3*u*u*(b[1]-a[1]) + 6*u*t*(c[1]-b[1]) + 3*t*t*(d[1]-c[1])
    return x, y, math.degrees(math.atan2(dy, dx))

def hoja(x, y, ang, largo, alfa, redonda=False):
    if redonda:  # hoja casi circular, tipo eucalipto
        w = largo * 0.46
        d = f"M0 0C{largo*.05:.1f} {-w:.1f} {largo*.95:.1f} {-w:.1f} {largo:.1f} 0C{largo*.95:.1f} {w:.1f} {largo*.05:.1f} {w:.1f} 0 0Z"
    else:
        w = largo * 0.3
        d = f"M0 0C{largo*.25:.1f} {-w:.1f} {largo*.75:.1f} {-w*.85:.1f} {largo:.1f} 0C{largo*.75:.1f} {w*.85:.1f} {largo*.25:.1f} {w:.1f} 0 0Z"
    return f'<path d="{d}" transform="translate({x:.1f} {y:.1f}) rotate({ang:.1f})" fill-opacity="{alfa:.2f}"/>'

def rama(p, n, largo0, largo1, grosor, t0=0.08, pares=False, redonda=False):
    out = [f'<path d="M{p[0][0]} {p[0][1]}C{p[1][0]} {p[1][1]} {p[2][0]} {p[2][1]} {p[3][0]} {p[3][1]}" fill="none" stroke="#000" stroke-width="{grosor}" stroke-linecap="round"/>']
    for i in range(n):
        t = t0 + (1 - t0) * i / (n - 1)
        x, y, a = bez(p, t)
        lado = 1 if i % 2 else -1
        largo = largo0 + (largo1 - largo0) * t
        giro = 48 + 10 * math.sin(i * 1.7)
        alfa = 0.6 + 0.4 * abs(math.sin(i * 2.3 + 1))
        out.append(hoja(x, y, a + lado * giro, largo, alfa, redonda))
        if pares:  # hoja gemela al otro lado, como en un helecho
            out.append(hoja(x, y, a - lado * giro, largo * 0.92, alfa, redonda))
    x, y, a = bez(p, 1)
    out.append(hoja(x, y, a, largo1, 0.9, redonda))  # hoja de la punta
    return out

def dibujo(nombre, ancho, alto, principal, ramitas, bayas=()):
    """principal: (curva, hojas, largo0, largo1, grosor). ramitas: (t de donde nace, 3 puntos, hojas, largo0, largo1).
    Cada ramita nace de un punto exacto del tallo principal, para que no quede suelta."""
    curva = principal[0]
    partes = rama(*principal)
    for t, resto, n, l0, l1 in ramitas:
        x, y, _ = bez(curva, t)
        partes += rama([(round(x, 1), round(y, 1))] + resto, n, l0, l1, 2, 0.3)
    # bayas: (t de donde nace, dx, dy) -> un tallito con un racimo de tres bolitas en la punta.
    for t, dx, dy in bayas:
        x, y, _ = bez(curva, t)
        fx, fy = x + dx, y + dy
        partes.append(f'<path d="M{x:.1f} {y:.1f}Q{x + dx * .2:.1f} {y + dy * .8:.1f} {fx:.1f} {fy:.1f}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/>')
        for bx, by, r in ((0, 0, 7.5), (10, 9, 6.5), (-9, 9, 6)):
            partes.append(f'<circle cx="{fx + bx:.1f}" cy="{fy + by:.1f}" r="{r}"/>')
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {ancho} {alto}">\n'
           + "\n".join(partes) + "\n</svg>\n")
    open(f"assets/follaje-{nombre}.svg", "w", encoding="utf-8").write(svg)

# Todas entran por el borde derecho, arriba. Son distintas a propósito: no repetir la misma en toda la página.
# a: arco largo que baja y vuelve, con una ramita.
dibujo("a", 200, 500, ([(200, 10), (110, 70), (40, 230), (95, 480)], 12, 64, 30, 3),
       [(0.5, [(46, 300), (26, 340), (12, 410)], 5, 38, 22)])
# b: rama corta y ancha, de hojas grandes.
dibujo("b", 240, 300, ([(240, 20), (150, 24), (70, 90), (44, 270)], 8, 62, 34, 3),
       [(0.42, [(150, 130), (176, 190), (170, 270)], 4, 44, 26)])
# c: colgante fina de hojas chicas, tipo sauce.
dibujo("c", 160, 560, ([(160, 8), (96, 40), (70, 220), (84, 540)], 19, 36, 20, 2.5),
       [(0.22, [(40, 150), (22, 240), (30, 360)], 8, 28, 16)])
# d: rama abierta que se extiende hacia adentro, con dos ramitas que cuelgan.
dibujo("d", 320, 340, ([(320, 30), (220, 6), (110, 60), (30, 200)], 10, 60, 32, 3),
       [(0.32, [(216, 120), (204, 190), (224, 290)], 5, 40, 24),
        (0.72, [(84, 190), (78, 250), (96, 320)], 4, 36, 22)])
# e: tallo en S con pocas hojas redondas en pares, tipo eucalipto, sin ramitas.
dibujo("e", 220, 420, ([(220, 20), (120, 30), (160, 230), (64, 396)], 10, 44, 28, 2.5, 0.1, True, True), [])
# f: fronda de hojas en pares, tipo helecho, sin ramitas.
dibujo("f", 180, 460, ([(180, 14), (120, 60), (86, 220), (110, 440)], 11, 46, 18, 2.5, 0.08, True), [])
# g: rama con pocas hojas y racimos de bayas (solo en la portada, a la izquierda).
dibujo("g", 220, 440, ([(220, 14), (150, 40), (70, 160), (64, 400)], 6, 56, 32, 3, 0.12), [],
       [(0.2, -30, 34), (0.42, 44, 30), (0.63, -38, 30), (0.84, 38, 26)])
