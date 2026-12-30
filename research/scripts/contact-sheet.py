from PIL import Image, ImageDraw, ImageFont
import sys, glob, os, re

viewport = sys.argv[1]
step = sys.argv[2] if len(sys.argv) > 2 else '5'
cols = int(sys.argv[3]) if len(sys.argv) > 3 else 4
thumb_w = int(sys.argv[4]) if len(sys.argv) > 4 else 360
files = sorted(glob.glob(f'research/reference/{viewport}/progress-*.png'))
if step == '5':
    files = [f for f in files if int(re.search(r'progress-(\d+)', os.path.basename(f)).group(1)) % 5 == 0]
elif step == '10':
    files = [f for f in files if int(re.search(r'progress-(\d+)', os.path.basename(f)).group(1)) % 10 == 0]
if not files:
    raise SystemExit('no files')
os.makedirs('research/reference/contact-sheets', exist_ok=True)
first = Image.open(files[0]).convert('RGB')
ratio = first.height / first.width
thumb_h = int(thumb_w * ratio)
label_h = 26
rows = (len(files) + cols - 1) // cols
sheet = Image.new('RGB', (cols * thumb_w, rows * (thumb_h + label_h)), (15, 18, 22))
draw = ImageDraw.Draw(sheet)
try:
    font = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf', 16)
except Exception:
    font = ImageFont.load_default()
for i, f in enumerate(files):
    img = Image.open(f).convert('RGB').resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
    x = (i % cols) * thumb_w
    y = (i // cols) * (thumb_h + label_h)
    sheet.paste(img, (x, y + label_h))
    p = re.search(r'progress-(\d+)', os.path.basename(f)).group(1)
    draw.text((x + 8, y + 4), f'{viewport} · {int(p)}%', fill=(235, 240, 245), font=font)
out = f'research/reference/contact-sheets/{viewport}-step{step}.jpg'
sheet.save(out, quality=88)
print(out, sheet.size)
