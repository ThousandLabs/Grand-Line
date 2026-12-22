#!/usr/bin/env python3
"""Fabrique les voix anglaises de Grand Line avec Supertonic 3 (hors ligne, sans serveur).

Préparation : pip install sherpa-onnx numpy scipy, plus ffmpeg. Dans le dossier courant, décompresser
sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2 et, pour le contrôle à l'oreille automatique,
sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8.tar.bz2
(publications « tts-models » et « asr-models » du dépôt k2-fsa/sherpa-onnx).

Usage : python3 outils/voix.py liste.json
liste.json : [["mots", "Hello."], ["bako", "Good morning!"], ["line", "Hooray!"], ...]
« mots » sert aux mots et aux phrases sans personnage. Les fichiers vont dans audio/, puis audio/index.json est refait.
Un fichier existant n'est pas remplacé. Chaque voix est réécoutée par reconnaissance vocale : en cas de doute,
elle est refaite jusqu'à 5 fois, puis signalée « à écouter »."""
import json, os, re, subprocess, sys
from fractions import Fraction
import numpy as np
import sherpa_onnx as so
from scipy.signal import resample_poly

ICI = os.path.dirname(os.path.abspath(__file__)); AUDIO = os.path.join(ICI, '..', 'audio'); HZ = 32000
S = 'sherpa-onnx-supertonic-3-tts-int8-2026-05-11/'; P = 'sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/'
NUMERO = '.3'  # le même que dans VK et VM (app.js)
# personnage : (voix du générateur, vitesse, hauteur)
VOIX = {'mots': (0, .95, 1), 'oro': (9, .95, 1), 'ada': (1, .92, 1), 'bako': (8, 1.05, 1), 'mira': (2, .88, .94),
        'theo': (5, .91, 1), 'noor': (4, .97, 1), 'line': (1, 1.05, 1.14)}
# mots à deux prononciations : écriture donnée au générateur
DIRE = {'live':'liv','close':'cloze','lead':'leed','read':'reed','tear':'teer','wound':'woond','used':'yoozd','used to':'yoost to','get used to':'get yoost to','use':'yooz','use up':'yooz up','lives':'livz','she lives':'she livz','refuse':'refuze','he does':'he duz','does':'duz','lead, led, led':'leed, led, led','read, read, read':'reed, red, red','wind, wound, wound':'wined, wownd, wownd','tear, tore, torn':'tair, tore, torn','wear and tear':'wear and tair','tear down':'tair down'}

def nom(cle, texte):
    h = 0x811c9dc5; b = (cle + NUMERO + '|' + texte.strip()).encode('utf-16-le')
    for i in range(0, len(b), 2): h = ((h ^ (b[i] | b[i + 1] << 8)) * 0x01000193) & 0xffffffff
    return '%08x' % h

def echelle(x, r):
    f = Fraction(r).limit_denominator(1000); return resample_poly(x, f.numerator, f.denominator).astype(np.float32)

def finition(x, sr):
    x = echelle(x, HZ / sr); i = np.where(abs(x) > .012 * abs(x).max())[0]
    x = x[max(0, i[0] - 1200):i[-1] + 3000].copy(); n = min(400, len(x) // 4)
    x[:n] *= np.linspace(0, 1, n); x[-2 * n:] *= np.linspace(1, 0, 2 * n)
    y = x[abs(x) > .03 * abs(x).max()]; x = x * (.11 / np.sqrt((y ** 2).mean())); m = abs(x).max()
    return (x * (.93 / m) if m > .93 else x).astype(np.float32)

def main():
    voix = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(num_threads=2, supertonic=so.OfflineTtsSupertonicModelConfig(
        duration_predictor=S + 'duration_predictor.int8.onnx', text_encoder=S + 'text_encoder.int8.onnx', vector_estimator=S + 'vector_estimator.int8.onnx',
        vocoder=S + 'vocoder.int8.onnx', tts_json=S + 'tts.json', unicode_indexer=S + 'unicode_indexer.bin', voice_style=S + 'voice.bin'))))
    oreille = so.OfflineRecognizer.from_transducer(encoder=P + 'encoder.int8.onnx', decoder=P + 'decoder.int8.onnx', joiner=P + 'joiner.int8.onnx',
                                                   tokens=P + 'tokens.txt', num_threads=2, model_type='nemo_transducer')
    net = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
    for cle, texte in json.load(open(sys.argv[1])):
        f = os.path.join(AUDIO, nom(cle, texte) + '.mp3')
        if os.path.exists(f): continue
        sid, vit, haut = VOIX[cle]; dire = DIRE.get(texte, texte)
        if cle == 'line': dire = re.sub(r'\bYay!', 'Yaaay!', dire)
        if ' ' not in texte: dire = dire[0].upper() + dire[1:]; vit *= .92
        if dire[-1] not in '.!?': dire += '.'
        for essai, pas in enumerate((10, 14, 8, 18, 12)):
            c = so.GenerationConfig(); c.sid = sid; c.speed = vit / haut * (1, .95, 1.04, .9, .98)[essai]; c.num_steps = pas; c.extra = {'lang': 'en'}
            g = voix.generate(dire, c); x = finition(echelle(np.array(g.samples, np.float32), 1 / haut), g.sample_rate)
            st = oreille.create_stream(); z = np.zeros(HZ // 2, np.float32); st.accept_waveform(HZ, np.concatenate([z, x, z])); oreille.decode_stream(st)
            entendu = st.result.text.strip()
            if net(entendu) == net(texte): break
        else: print('à écouter :', texte, '| entendu :', entendu)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', str(HZ), '-i', '-', '-b:a', '48k', f], input=x.tobytes(), check=True)
    json.dump(sorted(n[:-4] for n in os.listdir(AUDIO) if n.endswith('.mp3')), open(os.path.join(AUDIO, 'index.json'), 'w'), separators=(',', ':'))

main()
