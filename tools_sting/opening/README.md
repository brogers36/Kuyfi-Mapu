The opening film (Dec 15): the nightmare of the end of Kewün Newen, the wake, the four story cards, the title.
Build: python3 nm.py dream.mp4 · python3 wake.py wake.mp4 · python3 cards.py all · python3 aud.py
then: ffmpeg -f concat -safe 0 -i list.txt -c copy v.mp4 && ffmpeg -i v.mp4 -i op_audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -shortest ../../www/intro.mp4
nm.py needs /home/claude/film/spr/ngoyman4_0.png (the wraith sprite, extracted from src/gemini.js) and
cards.py needs /home/claude/work/lof_clean.png (a clean k_lof screenshot for the blurred title card).
