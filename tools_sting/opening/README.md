The opening film (Dec 15): the nightmare of the end of Kewün Newen, the wake, the four story cards, the title.
Build: python3 nm.py dream.mp4 · python3 wake.py wake.mp4 · python3 cards.py all · python3 aud.py
then: ffmpeg -f concat -safe 0 -i list.txt -c copy v.mp4 && ffmpeg -i v.mp4 -i op_audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -shortest ../../www/intro.mp4
nm.py needs /home/claude/film/spr/ngoyman4_0.png (the wraith sprite, extracted from src/gemini.js) and
cards.py needs /home/claude/work/lof_clean.png (a clean k_lof screenshot for the blurred title card).

Illustrated version (Dec 15): art/opening/op_*.png (Gemini). python3 film2.py dream|wake|cards|title, then concat list2.txt (card0.mp4 from cards.py) and mux op_audio.wav; re-encode at crf 24 with +faststart for the web.

Flashbacks (Dec 15): film2.py flash -> flash2.mp4; aud_fb.py splices their sound into op_audio.wav -> op_audio2.wav; concat list3.txt, mux op_audio2.wav.
