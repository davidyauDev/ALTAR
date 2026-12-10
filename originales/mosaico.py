import sys, os
from PIL import Image
base = sys.argv[1]; out = sys.argv[2]
# (archivo, foco_x, foco_y): punto que debe quedar dentro del recorte cuadrado
F = [
 ('beso-invitados.jpg',.5,.35), ('preboda-playa.jpg',.5,.45), ('sheyla-jose/sheyla-jose-retrato-06.jpg',.5,.4), ('engagement-pedida.jpg',.5,.6),
 ('iglesia-altar.jpg',.5,.5), ('sheyla-jose/sheyla-jose-prewedding-05.jpg',.5,.45), ('destino-callejon.jpg',.5,.55), ('pareja-intimidad.png',.5,.4),
 ('esposos-cipreses.jpg',.5,.5), ('sheyla-jose/sheyla-jose-religioso-08.jpg',.5,.35), ('preboda-tocador.jpg',.5,.45), ('beso-jardin.jpg',.5,.5),
 ('destino-volcan.jpg',.5,.75), ('sheyla-jose/sheyla-jose-fiesta-03.jpg',.5,.45), ('preboda-auto.jpg',.5,.6), ('esposos-torre.jpg',.4,.6),
 ('sheyla-jose/sheyla-jose-prewedding-08.jpg',.5,.4), ('ceremonia-jardin.jpg',.5,.55), ('preboda-calle.jpg',.5,.55), ('sheyla-jose/sheyla-jose-retrato-07.jpg',.5,.4),
 ('engagement-abrazo.jpg',.5,.5), ('montana-pareja.jpg',.6,.75), ('sheyla-jose/sheyla-jose-religioso-06.jpg',.5,.45), ('destino-escalinata.jpg',.5,.6),
 ('iglesia-pasillo.jpg',.5,.6), ('sheyla-jose/sheyla-jose-prewedding-07.jpg',.5,.5), ('engagement-paseo.jpg',.5,.6), ('sheyla-jose/sheyla-jose-fiesta-08.jpg',.5,.4),
 ('sheyla-jose/sheyla-jose-retrato-08.jpg',.5,.55), ('sheyla-jose/sheyla-jose-prewedding-06.jpg',.5,.45), ('sheyla-jose/sheyla-jose-religioso-07.jpg',.5,.5), ('sheyla-jose/sheyla-jose-prewedding-04.jpg',.5,.6),
]
COLS, T, G = 8, 240, 6
rows = (len(F)+COLS-1)//COLS
W = COLS*T + (COLS+1)*G; H = rows*T + (rows+1)*G
lienzo = Image.new('RGB', (W, H), (10, 10, 10))
for i,(n,fx,fy) in enumerate(F):
    im = Image.open(os.path.join(base, n)).convert('RGB')
    s = min(im.size)
    x = min(max(int(im.width*fx - s/2), 0), im.width - s)
    y = min(max(int(im.height*fy - s/2), 0), im.height - s)
    t = im.crop((x, y, x+s, y+s)).resize((T, T), Image.LANCZOS)
    c, r = i % COLS, i // COLS
    lienzo.paste(t, (G + c*(T+G), G + r*(T+G)))
lienzo.save(out, quality=86, optimize=True, progressive=True)
print(W, H, os.path.getsize(out)//1024, 'KB')
