#!/usr/bin/env python3
"""Pixel-art share cards for SUPER TYPESCRIPT BROS. Drawn, not generated."""
from PIL import Image

INK = (0x0E, 0x14, 0x28)
GOLD = (0xF5, 0xC5, 0x42)
GOLD_DK = (0xA8, 0x78, 0x10)
GOLD_LT = (0xFF, 0xE7, 0xA0)
BLUE = (0x31, 0x78, 0xC6)
DEEP = (0x17, 0x3E, 0x78)
CREAM = (0xF6, 0xF1, 0xE7)
EMBER = (0xE2, 0x3D, 0x3D)
EMBER_DK = (0x8A, 0x18, 0x18)
GRASS = (0x5C, 0xCE, 0x3C)
GRASS_DK = (0x2E, 0x8A, 0x22)
DIRT = (0xC4, 0x6A, 0x32)
DIRT_DK = (0x8A, 0x44, 0x20)
BRICK = (0xE0, 0x60, 0x38)
BRICK_DK = (0x8A, 0x30, 0x18)
PIPE = (0x2A, 0xAA, 0x48)
PIPE_HI = (0x8A, 0xF0, 0x7A)
PIPE_LO = (0x14, 0x68, 0x28)
WHITE = (0xFF, 0xFF, 0xFF)
HILL = (0x14, 0x2C, 0x58)

F7 = {
    "A": ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
    "B": ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
    "C": ["01111", "10000", "10000", "10000", "10000", "10000", "01111"],
    "E": ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
    "I": ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
    "J": ["00111", "00010", "00010", "00010", "10010", "10010", "01100"],
    "L": ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
    "M": ["10001", "11011", "10101", "10001", "10001", "10001", "10001"],
    "N": ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
    "O": ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
    "P": ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
    "R": ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
    "S": ["01110", "10001", "10000", "01110", "00001", "10001", "01110"],
    "T": ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
    "U": ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
    "Y": ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
    ".": ["00000", "00000", "00000", "00000", "00000", "01100", "01100"],
    " ": ["000", "000", "000", "000", "000", "000", "000"],
}
F6 = {
    "B": ["11110", "10001", "11110", "10001", "10001", "11110"],
    "C": ["01110", "10001", "10000", "10000", "10001", "01110"],
    "E": ["11111", "10000", "11110", "10000", "10000", "11111"],
    "I": ["11111", "00100", "00100", "00100", "00100", "11111"],
    "O": ["01110", "10001", "10001", "10001", "10001", "01110"],
    "P": ["11110", "10001", "11110", "10000", "10000", "10000"],
    "R": ["11110", "10001", "11110", "10100", "10010", "10001"],
    "S": ["01110", "10000", "01110", "00001", "10001", "01110"],
    "T": ["11111", "00100", "00100", "00100", "00100", "00100"],
    "U": ["10001", "10001", "10001", "10001", "10001", "01110"],
    "Y": ["10001", "10001", "01010", "00100", "00100", "00100"],
    ".": ["00000", "00000", "00000", "00000", "01100", "01100"],
    " ": ["000", "000", "000", "000", "000", "000"],
}


def new_canvas(w, h, c):
    im = Image.new("RGB", (w, h), c)
    return im, im.load()


def rect(px, x, y, w, h, c, W, H):
    x0, y0 = max(0, int(x)), max(0, int(y))
    x1, y1 = min(W, int(x + w)), min(H, int(y + h))
    for yy in range(y0, y1):
        for xx in range(x0, x1):
            px[xx, yy] = c


def lerp(a, b, t):
    t = 0 if t < 0 else 1 if t > 1 else t
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def quant(c, step=12):
    return tuple(min(255, int(round(v / step) * step)) for v in c)


def sky(px, W, H, horizon):
    for y in range(H):
        t = y / max(1, horizon)
        if t < 0.45:
            c = lerp(INK, DEEP, t / 0.45)
        elif t < 0.78:
            c = lerp(DEEP, BLUE, (t - 0.45) / 0.33)
        elif t < 1:
            c = lerp(BLUE, lerp(EMBER, GOLD, 0.35), (t - 0.78) / 0.22)
        else:
            c = lerp(EMBER_DK, INK, min(1, (y - horizon) / 18))
        c = quant(c, 10)
        for x in range(W):
            px[x, y] = c


def blob(px, cx, cy, r, c, W, H, aspect=1.0):
    r2 = r * r
    for y in range(int(cy - r), int(cy + r) + 1):
        for x in range(int(cx - r * aspect), int(cx + r * aspect) + 1):
            dx = (x - cx) / aspect
            dy = y - cy
            if dx * dx + dy * dy <= r2:
                if 0 <= x < W and 0 <= y < H:
                    px[x, y] = c


def cloud(px, x, y, W, H):
    blob(px, x, y, 7, WHITE, W, H, 1.7)
    blob(px, x - 8, y + 2, 5, WHITE, W, H, 1.4)
    blob(px, x + 9, y + 2, 5, CREAM, W, H, 1.3)


def hill(px, cx, base, r, c, W, H):
    for y in range(int(base - r), int(base) + 1):
        for x in range(int(cx - r), int(cx + r) + 1):
            dx = x - cx
            dy = y - base
            if dx * dx + dy * dy <= r * r and 0 <= x < W and 0 <= y < H:
                px[x, y] = c


def ground(px, y0, W, H):
    rect(px, 0, y0, W, 3, GRASS, W, H)
    rect(px, 0, y0 + 3, W, 2, GRASS_DK, W, H)
    rect(px, 0, y0 + 5, W, H - (y0 + 5), DIRT, W, H)
    # pebbles and grass tufts
    for x in range(4, W, 18):
        rect(px, x, y0 + 8, 3, 2, DIRT_DK, W, H)
        rect(px, x + 9, y0 + 12, 2, 2, DIRT_DK, W, H)
    for x in range(0, W, 10):
        rect(px, x, y0, 2, 1, (0xB6, 0xF0, 0x78), W, H)


def brick(px, x, y, s, W, H):
    rect(px, x, y, 16 * s, 16 * s, BRICK, W, H)
    rect(px, x, y, 16 * s, s, BRICK_DK, W, H)
    rect(px, x, y + 15 * s, 16 * s, s, BRICK_DK, W, H)
    rect(px, x, y + 7 * s, 16 * s, s, BRICK_DK, W, H)
    rect(px, x + 7 * s, y + s, s, 6 * s, BRICK_DK, W, H)
    rect(px, x + 3 * s, y + 8 * s, s, 6 * s, BRICK_DK, W, H)
    rect(px, x + 12 * s, y + 8 * s, s, 6 * s, BRICK_DK, W, H)


def question(px, x, y, s, W, H):
    rect(px, x, y, 16 * s, 16 * s, GOLD, W, H)
    rect(px, x, y, 16 * s, s, GOLD_DK, W, H)
    rect(px, x, y + 15 * s, 16 * s, s, GOLD_DK, W, H)
    rect(px, x, y, s, 16 * s, GOLD_DK, W, H)
    rect(px, x + 15 * s, y, s, 16 * s, GOLD_DK, W, H)
    rect(px, x + s, y + s, 14 * s, s, GOLD_LT, W, H)
    rect(px, x + s, y + s, s, 13 * s, GOLD_LT, W, H)
    ink = (0x6A, 0x4A, 0x08)
    # question mark
    rect(px, x + 6 * s, y + 3 * s, 4 * s, s, ink, W, H)
    rect(px, x + 5 * s, y + 4 * s, s, 2 * s, ink, W, H)
    rect(px, x + 10 * s, y + 4 * s, s, 2 * s, ink, W, H)
    rect(px, x + 8 * s, y + 6 * s, 2 * s, 2 * s, ink, W, H)
    rect(px, x + 7 * s, y + 8 * s, 2 * s, s, ink, W, H)
    rect(px, x + 7 * s, y + 11 * s, 2 * s, 2 * s, ink, W, H)


def coin(px, x, y, s, W, H):
    rect(px, x + 2 * s, y, 4 * s, 12 * s, GOLD, W, H)
    rect(px, x + 2 * s, y, 4 * s, 2 * s, GOLD_LT, W, H)
    rect(px, x + 2 * s, y + 10 * s, 4 * s, 2 * s, GOLD_DK, W, H)


def pipe(px, x, y, s, w_tiles, h_tiles, W, H):
    pw, ph = 16 * s * w_tiles, 16 * s * h_tiles
    rect(px, x, y, pw, ph, PIPE, W, H)
    rect(px, x, y, 3 * s, ph, PIPE_HI, W, H)
    rect(px, x + pw - 3 * s, y, 3 * s, ph, PIPE_LO, W, H)
    # lip
    rect(px, x - 2 * s, y, pw + 4 * s, 4 * s, PIPE, W, H)
    rect(px, x - 2 * s, y, 3 * s, 4 * s, PIPE_HI, W, H)
    rect(px, x + pw - s, y, 3 * s, 4 * s, PIPE_LO, W, H)


def braces(px, x, y, s, c, W, H):
    # a chunky { 
    rect(px, x + 2 * s, y, s, s, c, W, H)
    rect(px, x + s, y + s, s, 2 * s, c, W, H)
    rect(px, x, y + 3 * s, s, 2 * s, c, W, H)
    rect(px, x + s, y + 5 * s, s, 2 * s, c, W, H)
    rect(px, x + 2 * s, y + 7 * s, s, s, c, W, H)


def draw_ty(px, ox, oy, s, W, H):
    """Hooded runner Ty, leaping right. Sprite space ~26 x 40."""
    HOD, DEP, GOL, INK_, CRM = BLUE, DEEP, GOLD, INK, CREAM

    def r(x, y, w, h, c):
        rect(px, ox + x * s, oy + y * s, w * s, h * s, c, W, H)

    # back hood
    r(6, 1, 12, 3, DEP)
    r(5, 3, 14, 8, DEP)
    r(6, 4, 12, 6, HOD)
    # face in the hood shadow
    r(8, 6, 8, 5, CRM)
    r(8, 7, 8, 3, GOL)  # visor band
    r(9, 8, 2, 2, INK_)
    r(13, 8, 2, 2, INK_)
    # hood rim
    r(5, 11, 14, 2, DEP)
    r(7, 11, 10, 1, HOD)
    # cloak body
    r(4, 13, 16, 14, HOD)
    r(5, 14, 14, 12, DEP)
    # gold belt
    r(5, 20, 14, 2, GOL)
    r(10, 20, 3, 2, GOLD_LT)
    # rear arm
    r(2, 15, 3, 6, HOD)
    r(1, 16, 2, 4, DEP)
    # forward arm (leap)
    r(18, 14, 5, 3, HOD)
    r(21, 15, 3, 2, DEP)
    # legs, split jump
    r(5, 27, 5, 6, DEP)
    r(14, 26, 5, 5, DEP)
    r(4, 32, 6, 2, INK_)
    r(15, 30, 6, 2, INK_)
    # ember spark at the trailing foot
    r(3, 33, 2, 2, EMBER)
    r(22, 12, 2, 2, GOLD_LT)


def text_metrics(text, font, scale, gap):
    h = len(next(font[c] for c in text if c in font)) * scale
    w = 0
    for i, ch in enumerate(text):
        w += len(font[ch][0]) * scale
        if i != len(text) - 1:
            w += gap * scale
    return w, h


def draw_text(px, text, x, y, font, scale, fill, gap, W, H, outline=INK, outline_px=1):
    """Returns (x, y, w, h) bounds including outline."""
    w, h = text_metrics(text, font, scale, gap)

    def stamp(dx, dy, color):
        cx = x + dx
        for i, ch in enumerate(text):
            g = font[ch]
            gw = len(g[0])
            for gy, row in enumerate(g):
                for gx, bit in enumerate(row):
                    if bit == "1":
                        rect(px, cx + gx * scale, y + dy + gy * scale, scale, scale, color, W, H)
            cx += gw * scale
            if i != len(text) - 1:
                cx += gap * scale

    if outline is not None and outline_px:
        for oy in range(-outline_px, outline_px + 1):
            for ox in range(-outline_px, outline_px + 1):
                if ox == 0 and oy == 0:
                    continue
                stamp(ox, oy, outline)
    stamp(0, 0, fill)
    return (x - outline_px, y - outline_px, w + outline_px * 2, h + outline_px * 2)


def center_text(px, text, y, font, scale, fill, gap, W, H, outline=INK, outline_px=1):
    w, _ = text_metrics(text, font, scale, gap)
    x = (W - w) // 2
    return draw_text(px, text, x, y, font, scale, fill, gap, W, H, outline, outline_px)


def build_og():
    W, H = 400, 210
    im, px = new_canvas(W, H, INK)
    sky(px, W, H, horizon=168)
    # sun
    blob(px, 340, 150, 22, EMBER, W, H)
    blob(px, 340, 150, 14, GOLD, W, H)
    blob(px, 340, 150, 7, GOLD_LT, W, H)
    hill(px, 70, 176, 48, HILL, W, H)
    hill(px, 150, 180, 36, (0x1A, 0x38, 0x68), W, H)
    hill(px, 250, 178, 42, HILL, W, H)
    cloud(px, 70, 36, W, H)
    cloud(px, 300, 28, W, H)
    braces(px, 18, 48, 2, GOLD, W, H)
    braces(px, 368, 58, 2, (0xF6, 0xF1, 0xE7), W, H)
    ground(px, 176, W, H)
    # floating bricks
    for i in range(3):
        brick(px, 24 + i * 18, 132, 1, W, H)
    question(px, 86, 108, 1, W, H)
    brick(px, 250, 148, 1, W, H)
    question(px, 270, 148, 1, W, H)
    coin(px, 96, 88, 1, W, H)
    coin(px, 112, 80, 1, W, H)
    pipe(px, 150, 144, 1, 2, 2, W, H)
    draw_ty(px, 312, 112, 2, W, H)
    # title lockup, centered, clear of the edges
    b1 = center_text(px, "SUPER", 28, F7, 4, GOLD, 1, W, H, outline_px=2)
    b2 = center_text(px, "TYPESCRIPT", 28 + 28 + 6, F7, 4, GOLD, 1, W, H, outline_px=2)
    b3 = center_text(px, "BROS.", 28 + (28 + 6) * 2, F7, 4, GOLD, 1, W, H, outline_px=2)
    bt = center_text(px, "RUN. JUMP. COMPILE.", 28 + (28 + 6) * 3 + 2, F7, 2, CREAM, 1, W, H, outline_px=1)
    boxes = [b1, b2, b3, bt]
    return im, boxes


def build_banner():
    W, H = 400, 88
    im, px = new_canvas(W, H, INK)
    sky(px, W, H, horizon=70)
    blob(px, 360, 58, 16, EMBER, W, H)
    blob(px, 360, 58, 9, GOLD, W, H)
    hill(px, 250, 74, 28, HILL, W, H)
    hill(px, 330, 76, 22, (0x1A, 0x38, 0x68), W, H)
    cloud(px, 300, 16, W, H)
    ground(px, 74, W, H)
    for i in range(3):
        brick(px, 230 + i * 18, 56, 1, W, H)
    question(px, 248, 40, 1, W, H)
    coin(px, 220, 28, 1, W, H)
    pipe(px, 352, 52, 1, 2, 1, W, H)
    draw_ty(px, 318, 30, 1, W, H)
    # lockup: left half, raised above the midline, clear of the top edge
    b1 = draw_text(px, "SUPER", 18, 8, F6, 2, GOLD, 1, W, H, outline_px=1)
    b2 = draw_text(px, "TYPESCRIPT", 18, 22, F6, 2, GOLD, 1, W, H, outline_px=1)
    b3 = draw_text(px, "BROS.", 18, 36, F6, 2, GOLD, 1, W, H, outline_px=1)
    return im, [b1, b2, b3]


def check_og(boxes, W=400, H=210):
    for x, y, w, h in boxes:
        assert x >= 16, (x, y, w, h)
        assert y >= 16, (x, y, w, h)
        assert x + w <= W - 16, (x, y, w, h)
        assert y + h <= H - 16, (x, y, w, h)


def check_banner(boxes, W=400, H=88):
    # left half, not in bottom fifth, lockup raised above midline
    tops, bots = [], []
    for x, y, w, h in boxes:
        assert x >= 8, (x, y, w, h)
        assert x + w < W * 0.5, (x, y, w, h, "right half")
        assert y >= 2, (x, y, w, h)
        assert y + h < H * 0.8, (x, y, w, h, "bottom fifth")
        tops.append(y)
        bots.append(y + h)
    mid = (min(tops) + max(bots)) / 2
    assert mid < H * 0.5, (mid, "lockup should sit above midline")


def upscale(im, factor):
    return im.resize((im.width * factor, im.height * factor), Image.Resampling.NEAREST)


def main():
    og, ob = build_og()
    check_og(ob)
    ban, bb = build_banner()
    check_banner(bb)
    og_big = upscale(og, 3)
    ban_big = upscale(ban, 3)
    assert og_big.size == (1200, 630), og_big.size
    assert ban_big.size == (1200, 264), ban_big.size
    og_big.save("/workspace/.grok/og-raw.png")
    ban_big.save("/workspace/.grok/banner-raw.png")
    print("og", og_big.size, "boxes", ob)
    print("banner", ban_big.size, "boxes", bb)


if __name__ == "__main__":
    main()
