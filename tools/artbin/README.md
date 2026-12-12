# The art bin (docs/arte/Kuyfi_Mapu_arte.docx)

Every picture in Kuyfi Mapu, on contact sheets, in the format of Kewün Newen's art compendium. To rebuild it after new art lands, run from an empty working folder:

1. `python3 ext.py`: pulls every image stored in `src/*.js`, keeps those not byte-identical to Kewün Newen's (needs the Kewün repo at `/home/claude/kewun-ni-newen`), writes `img/` and `meta.json`.
2. `NODE_PATH=... node maps.js`: builds nothing; loads `master/index.html` in headless Chrome and screenshots the centre of every Kuyfi map into `maps/` (needs both master builds).
3. `python3 sheets.py`: draws the contact sheets into `sheets/` and writes `groups.json`.
4. `NODE_PATH=... node build.js`: writes `Kuyfi_Mapu_arte.docx` (green Arial).

Paths to the two repos are set at the top of `ext.py`, `maps.js` and `sheets.py`.
