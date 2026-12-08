# Video spec: boost-x-daily-20261208.mp4

## What the video is

A 9:16 vertical video, 1080x1920, 30 fps, about 20 seconds, no audio, final
file `video/boost-x-daily-20261208.mp4` in this entry directory. It is attached
to post 1 only. It shows the four @makefunai pool posts being boosted, using
each pool post's original photo and its original text, with a slow zoom on the
photo and a BOOSTED label. It states the stakes on screen and ends on
make.fun's official referral end card with the referral code typed in.

No AI regeneration is used for any image. Every visual comes from the pool
posts' original photos or from plain ffmpeg graphics built from scratch
(solid colours and text). No Chrome screenshots are used anywhere in this
spec: headless Chrome at /opt/meta-chromium/chrome cannot start on this VM
(it exits at startup with a WebGL domain policy error), so every card is
composited with ffmpeg from the photo plus the original text, which is the
primary path below, not a fallback.

## Timeline (20.0 seconds total)

| Time | Segment | Length | Content |
| --- | --- | --- | --- |
| 0.0-2.0 | Opener | 2.0 s | Magenta card: title plus the stakes |
| 2.0-5.5 | Card 1 | 3.5 s | Pool post 1, Wow Keywords (Dan Kulkov) |
| 5.5-9.0 | Card 2 | 3.5 s | Pool post 2, The Marketing Vault (Daniel Pope) |
| 9.0-12.5 | Card 3 | 3.5 s | Pool post 3, Creator Hunter (Paulius Masalskas) |
| 12.5-16.0 | Card 4 | 3.5 s | Pool post 4, Subscribr (Gil Hildebrand) |
| 16.0-20.0 | Closer | 4.0 s | Call to join the bounty; the end card covers its last 2.5 s |

## Layout of one pool-post card (1080x1920)

- Top bar, y 0 to 150: solid make.fun magenta #c41c83, white bold text
  "BOOSTED" at left (x 80, y 42, 56 px) and the card number at right
  ("1 / 4", "2 / 4", "3 / 4", "4 / 4", 44 px, right aligned with 80 px margin).
- Account line, y 190: "@makefunai" in light grey #bbbbbb, 36 px, x 80.
- Photo window, y 280 to 888: the pool post's original photo, 1600x900,
  scaled into a 1080x608 window with a slow zoom (zoompan, 1.00 to 1.10 over
  the 3.5 s), centred.
- Original post text, y 960: white, 38 px, line spacing 16, x 80, the exact
  words of the pool post, wrapped into lines as given in the text files below.
- Bottom line 1, y 1560: "Quote it on X. $100 shared by the top 50." in white
  bold, 36 px, x 80.
- Bottom line 2, y 1640: "make.fun/bounty/boost-x-daily-20261208-2000" in
  white, 32 px, x 80.
- Background: dark ink #191419 everywhere else.

Opener layout (magenta #c41c83 background, white text, centred):
"make.fun" 96 px bold at y 620; "newest posts, boosted." 72 px bold at y 740;
"$100 on the line." 64 px at y 960; "Top 50 share it." 64 px at y 1040.

Closer layout (dark ink #191419 background, white text, centred):
"Your turn." 96 px bold at y 640; "Build on make.fun." 72 px bold at y 780;
"Enter the bounty." 72 px bold at y 880;
"make.fun/bounty/boost-x-daily-20261208-2000" 36 px at y 1060.

## Source photos (original pool-post photos, download as given)

- photo1.jpg: https://pbs.twimg.com/media/HY_-2W1WoAA4uW0.jpg?name=orig
- photo2.jpg: https://pbs.twimg.com/media/HY_YO_iX0AAMuRa.jpg?name=orig
- photo3.jpg: https://pbs.twimg.com/media/HY-kfapWQAAkyj8.jpg?name=orig
- photo4.jpg: https://pbs.twimg.com/media/HY95XuxXcAAxQqY.jpg?name=orig

Each one is 1600x900. Check with ffprobe after downloading; if a file is not
1600x900, stop and re-download it, do not stretch a different image into the
window.

## Original post texts, wrapped for the cards

Write each block into its own text file (card1.txt to card4.txt) in the video
directory, exactly as shown, one line per row. The drawtext filter reads the
file with its line breaks, so no escaping of colons or parentheses is needed
inside these files.

card1.txt (pool post 2130201577667584226):

```
MADE WITH AI: Dan Kulkov (@DanKulkov)
vibe coded Wow Keywords, an App Store
keyword tool, with Claude Code
(@claudeai) or Codex (@OpenAIDevs).
TrustMRR shows $26.8K in Stripe-verified
revenue.
```

card2.txt (pool post 2130159120573501688):

```
MADE WITH AI: Daniel Pope
(@theDanielPope), not a developer, built
The Marketing Vault mostly with Lovable
(@Lovable). He told Indie Hackers the AI
marketing app does ~$12K/month in gross
sales.
```

card3.txt (pool post 2130102330930467037):

```
MADE WITH AI: Paulius Masalskas
(@0xPaulius) built Creator Hunter with
Bolt (@boltdotnew) and Cursor (@build)
on his daily commute. He says the
database, which matches startups with
influencers, made $30K in its first 7
months.
```

card4.txt (pool post 2130054905956106570):

```
MADE WITH AI: Gil Hildebrand
(@gilhildebrand) vibe coded Subscribr
(@SubscribrAI), an AI YouTube
scriptwriting tool, with Claude Code
(@claudeai). On Starter Story in Dec 2025
he said it was making over $30,000 a
month.
```

## Referral end card (verified live against the press pack)

Source files, read live from https://make.fun/press/manifest.json and
https://make.fun/press/llms.txt (press kit edition 2026-11-21):

- Card file: https://make.fun/press/referral-card/9x16/makefun-card-9x16-transparent.webm
- Format: VP9 WebM with alpha, 1080x1920, 60 fps, 2.5 s, 768936 bytes
- sha256: 286b76c671fa3bf3b1580a7c71675d7b7e502f4fb374b56d30f1104044808cd1
- The card builds over transparency and then holds: a 90 percent magenta
  wash, the mark, the wordmark, the line "Use my referral code" and the empty
  field. It rests 1.433 s into the card.

Numbers verified against llms.txt and manifest.json (they match the reference
values from the earlier build exactly, so they are used as written):

- W=1080 H=1920 CARD=makefun-card-9x16-transparent.webm LEN=2.5 REST=1.433
- CX=210 CY=1232 CW=5 CH=78 MID=1271 SIZE=62
- Field outline: x 153, y 1174, 774 x 194 px. Caret: x 210, y 1232, 5 x 78 px.
  Copy button starts at x 770. Code box: x 210, y 1232, 510 x 78 px, centred
  on y 1271. Cover the caret first with white: x 208, y 1230, 9 x 82 px.
- Font: JetBrains Mono Bold (fallback Inter Bold), weight 700, size 62 px,
  ink #191419. An 8 character code takes 298 px in JetBrains Mono, inside the
  510 px box.
- Placement per llms.txt: lay the transparent card over the last 2.5 seconds
  of the clip (HOLD=0). From that frame, blur the clip about 28 px and turn
  its saturation down to 0.35, both easing in over about 0.8 seconds. Once
  the field comes to rest, type the referral code where the caret blinks.
- Decode the card with `-c:v libvpx-vp9` before its `-i`, or the alpha is
  lost and the card comes out on black.
- Referral code to type: 7f0qee22. Never leave the field empty, never use
  someone else's code.

## Commands (run from the video directory)

Set up. WORK is this entry's video directory. Check the fonts exist first;
if a path is missing, locate the font with fc-list and correct the variable
before running anything. JetBrains Mono Bold comes from the JetBrains Mono
page (https://www.jetbrains.com/lp/mono/); if it is not available, use Inter
Bold, and if that is not available either, DejaVu Sans Bold, then check the
last frame extra carefully, because the code width changes with the font.

```sh
WORK=~/workspace/makefun/boost-x-daily-20261208-entry/video
mkdir -p "$WORK"
FONT=/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf
FONTB=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf
MONO=/path/to/JetBrainsMono-Bold.ttf
ls -l "$FONT" "$FONTB" "$MONO"
```

Download the four photos and the card, and verify the card hash:

```sh
curl -L -o "$WORK/photo1.jpg" "https://pbs.twimg.com/media/HY_-2W1WoAA4uW0.jpg?name=orig"
curl -L -o "$WORK/photo2.jpg" "https://pbs.twimg.com/media/HY_YO_iX0AAMuRa.jpg?name=orig"
curl -L -o "$WORK/photo3.jpg" "https://pbs.twimg.com/media/HY-kfapWQAAkyj8.jpg?name=orig"
curl -L -o "$WORK/photo4.jpg" "https://pbs.twimg.com/media/HY95XuxXcAAxQqY.jpg?name=orig"
curl -L -o "$WORK/makefun-card-9x16-transparent.webm" "https://make.fun/press/referral-card/9x16/makefun-card-9x16-transparent.webm"
echo "286b76c671fa3bf3b1580a7c71675d7b7e502f4fb374b56d30f1104044808cd1  $WORK/makefun-card-9x16-transparent.webm" | sha256sum -c -
for f in 1 2 3 4; do ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "$WORK/photo$f.jpg"; done
```

Write card1.txt to card4.txt in $WORK with the wrapped texts above, then
build the four card backgrounds (one command per card; only the counter, the
text file and the output name change):

```sh
ffmpeg -f lavfi -i color=c=0x191419:s=1080x1920:d=1 -vf "drawbox=x=0:y=0:w=1080:h=150:color=0xc41c83:t=fill,drawtext=fontfile=$FONTB:text='BOOSTED':fontsize=56:fontcolor=white:x=80:y=42,drawtext=fontfile=$FONTB:text='1 / 4':fontsize=44:fontcolor=white:x=w-text_w-80:y=50,drawtext=fontfile=$FONT:text='@makefunai':fontsize=36:fontcolor=0xbbbbbb:x=80:y=190,drawtext=fontfile=$FONT:textfile=$WORK/card1.txt:fontsize=38:fontcolor=white:line_spacing=16:x=80:y=960,drawtext=fontfile=$FONTB:text='Quote it on X. \$100 shared by the top 50.':fontsize=36:fontcolor=white:x=80:y=1560,drawtext=fontfile=$FONT:text='make.fun/bounty/boost-x-daily-20261208-2000':fontsize=32:fontcolor=white:x=80:y=1640" -frames:v 1 -y "$WORK/card_bg_1.png"
```

Repeat for cards 2 to 4 with '2 / 4', card2.txt, card_bg_2.png, and so on.
Note the `\$` in the bottom line: the shell would eat an unescaped $100.

Build the opener and closer stills:

```sh
ffmpeg -f lavfi -i color=c=0xc41c83:s=1080x1920:d=2 -vf "drawtext=fontfile=$FONTB:text='make.fun':fontsize=96:fontcolor=white:x=(w-text_w)/2:y=620,drawtext=fontfile=$FONTB:text='newest posts, boosted.':fontsize=72:fontcolor=white:x=(w-text_w)/2:y=740,drawtext=fontfile=$FONT:text='\$100 on the line.':fontsize=64:fontcolor=white:x=(w-text_w)/2:y=960,drawtext=fontfile=$FONT:text='Top 50 share it.':fontsize=64:fontcolor=white:x=(w-text_w)/2:y=1040" -frames:v 1 -y "$WORK/opener.png"
ffmpeg -f lavfi -i color=c=0x191419:s=1080x1920:d=4 -vf "drawtext=fontfile=$FONTB:text='Your turn.':fontsize=96:fontcolor=white:x=(w-text_w)/2:y=640,drawtext=fontfile=$FONTB:text='Build on make.fun.':fontsize=72:fontcolor=white:x=(w-text_w)/2:y=780,drawtext=fontfile=$FONTB:text='Enter the bounty.':fontsize=72:fontcolor=white:x=(w-text_w)/2:y=880,drawtext=fontfile=$FONT:text='make.fun/bounty/boost-x-daily-20261208-2000':fontsize=36:fontcolor=white:x=(w-text_w)/2:y=1060" -frames:v 1 -y "$WORK/closer.png"
ffmpeg -loop 1 -framerate 30 -t 2 -i "$WORK/opener.png" -c:v libx264 -pix_fmt yuv420p -r 30 -an -y "$WORK/opener.mp4"
ffmpeg -loop 1 -framerate 30 -t 4 -i "$WORK/closer.png" -c:v libx264 -pix_fmt yuv420p -r 30 -an -y "$WORK/closer.mp4"
```

Build one 3.5 s segment per card (photo zooms slowly over the static card
background; repeat for segments 2 to 4 with the matching bg and photo):

```sh
ffmpeg -framerate 30 -loop 1 -t 3.5 -i "$WORK/card_bg_1.png" -i "$WORK/photo1.jpg" -filter_complex "[1:v]zoompan=z='min(zoom+0.0006,1.10)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=105:s=1080x608:fps=30,setsar=1[ph];[0:v][ph]overlay=0:280,format=yuv420p[v]" -map "[v]" -t 3.5 -r 30 -c:v libx264 -pix_fmt yuv420p -crf 18 -an -y "$WORK/seg1.mp4"
```

Concatenate opener, the four segments and closer into the base clip, then
check its duration is 20.0 s:

```sh
cd "$WORK"
printf "file 'opener.mp4'\nfile 'seg1.mp4'\nfile 'seg2.mp4'\nfile 'seg3.mp4'\nfile 'seg4.mp4'\nfile 'closer.mp4'\n" > concat.txt
ffmpeg -f concat -safe 0 -i concat.txt -c copy -y base.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 base.mp4
```

Lay the referral end card over the last 2.5 s. This is the recipe from
https://make.fun/press/llms.txt, with the code and the 9:16 numbers filled in:

```sh
CLIP=base.mp4 CODE=7f0qee22 FONT="$MONO"
W=1080 H=1920 CARD=makefun-card-9x16-transparent.webm LEN=2.5 REST=1.433 CX=210 CY=1232 CW=5 CH=78 MID=1271 SIZE=62
HOLD=0
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$CLIP")
T=$(awk "BEGIN{print $D+$HOLD-$LEN}")
ffmpeg -i "$CLIP" -c:v libvpx-vp9 -i "$CARD" -filter_complex "
[0:v]scale=$W:$H:force_original_aspect_ratio=increase,crop=$W:$H,setsar=1,fps=60,tpad=stop_mode=clone:stop_duration=$HOLD,format=yuva420p,split[clip][soft];
[soft]gblur=sigma=28,eq=saturation=0.35,fade=t=in:st=$T:d=0.8:alpha=1[soft];
[clip][soft]overlay[bg];
[1:v]format=yuva420p,setpts=PTS-STARTPTS+$T/TB[card];
[bg][card]overlay=eof_action=pass,
drawbox=x=$CX-2:y=$CY-2:w=$CW+4:h=$CH+4:color=white:t=fill:enable='gte(t,$T+$REST)',
drawtext=fontfile=$FONT:text=$CODE:fontsize=$SIZE:fontcolor=0x191419:x=$CX:y=$MID-(ascent-descent)/2:enable='gte(t,$T+$REST)'[v]" \
  -map '[v]' -map '0:a?' -c:v libx264 -pix_fmt yuv420p -crf 18 -c:a aac -movflags +faststart boost-x-daily-20261208.mp4
```

The output file is the final video: `video/boost-x-daily-20261208.mp4`.

## Frame checks the director must verify personally

Extract one frame per check with
`ffmpeg -ss <time> -i boost-x-daily-20261208.mp4 -frames:v 1 check_<time>.png`,
and the last frame with
`ffmpeg -sseof -0.1 -i boost-x-daily-20261208.mp4 -frames:v 1 last.png`.
Check each frame by looking at it, not by file size:

- t=1.0 (opener): solid magenta, "make.fun" and "newest posts, boosted."
  legible and centred, "$100 on the line." and "Top 50 share it." visible.
- t=3.7 (card 1): Wow Keywords photo visible and zoomed slightly, not
  stretched; the pool post text legible; magenta BOOSTED bar and "1 / 4" at
  the top; bottom lines visible.
- t=7.2 (card 2): The Marketing Vault photo and text, "2 / 4", all legible,
  no text cut off at the frame edges.
- t=10.7 (card 3): Creator Hunter photo and text, "3 / 4", all legible.
- t=14.2 (card 4): Subscribr photo and text, "4 / 4", all legible.
- t=16.5 (closer): "Your turn.", "Build on make.fun.", "Enter the bounty."
  and the bounty link legible on dark ink.
- t=18.0 (card building): the magenta wash arriving over the blurred closer,
  the mark and wordmark appearing, no black background.
- Last frame (t=19.9): the finished end card on magenta, the code 7f0qee22
  sitting in the white field left of the copy button, the caret covered, the
  mark and wordmark present, nothing stretched or cropped.

Also verify with ffprobe that the final file is 1080x1920, about 20 seconds,
and that the base clip before the card step was exactly 20.0 s. If any frame
fails, fix that segment and re-run from the concat step; do not ship a video
with an unreadable card or a missing code.
