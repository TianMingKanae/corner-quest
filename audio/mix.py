"""Master the battle and companion cues. Place the original Sound WAV takes in out/sonic.
The game ships one gapless stereo bank, with quiet space on both sides of each cue.
"""
from functools import lru_cache
import subprocess
import json
from scipy.io import wavfile
from scipy.signal import resample, butter, sosfilt
from score import ROOT, SR, imageio_ffmpeg, np
from effects import names, render, slot

lab = ROOT / "out" / "sonic"
bank = ROOT / "docs" / "cq-effects.mp3"
ff = imageio_ffmpeg.get_ffmpeg_exe()
N = round(SR * slot)
original = {}
blade = {"edge": (0,1.49), "thrust": (3,5.07), "whack": (7,9.2)}
extra = "click equip turn pass hit tick last chat win loss draw".split()
heroes = "mio luna rhea iris faye selene nora rin vera astra hana yuki claire kael lucien rajin tina marlene shion kohaku pip brinna sana elio lyra zarek".split()

@lru_cache(None)
def take(k):
    if k.startswith("+"):
        return original[k[1:]]
    rate, data = wavfile.read(lab / (("blades" if k in blade else k) + ".wav"))
    if k in blade:
        start, end = blade[k]
        data = data[round(rate*start):round(rate*end)]
    if data.ndim == 1:
        data = np.column_stack([data, data])
    x = sosfilt(butter(2, 43, fs=rate, btype="highpass", output="sos"), data.astype(float), axis=0)
    peak = abs(x).max()
    if np.issubdtype(data.dtype, np.integer) and peak < 24:
        raise ValueError("Silent source " + k)
    i, j = np.flatnonzero(abs(x).max(axis=1) > peak * .027)[[0,-1]]
    x = x[max(i-round(.007*rate),0):j+round(.12*rate)]
    x = resample(x, round(len(x)*SR/rate))
    return x / abs(x).max()

def layer(k, amp=1, delay=0, speed=1, length=1.14, pan=0):
    x = take(k)
    if speed != 1:
        x = resample(x, round(len(x)/abs(speed)))
        if speed < 0:
            x = x[::-1]
    start = round((delay+.005)*SR)
    x = x[:min(round(SR*length),round(SR*1.17)-start)].astype(float)
    t = np.arange(len(x))/SR
    fade = np.minimum(1, t/.002)*np.minimum(1, t[::-1]/min(.084,length*.21))
    y = np.zeros((N,2))
    y[start:start+len(x)] = x * (fade * amp)[:,None] * np.sqrt([1-pan,1+pan])
    return y

def master(*layers, level=1):
    raw = sum(layer(c) if isinstance(c,str) else layer(*c) for c in layers)
    # Loudest 50ms of a cue governs the level. Short UI transients stay softer.
    loud = np.sqrt((raw.reshape(25,-1,2)**2).mean(axis=(1,2))).max()
    x = .86*np.tanh(raw*min(1.4/abs(raw).max(),.245/loud))
    return (level*x).astype("<f4")

def cues():
    if not original:
        original.update({k: render(k) for k in names})
    # Layer the original game timbres underneath the new physical sounds.
    games = {
        "sword": ["edge", ("+sword",.41), ("armor2",.22,.10,1.18)],
        "bow": ["drawbow", ("+bow",.48), ("zip",.38,.09,1.3,.41)],
        "spear": ["thrust", ("+spear",.56), ("whack",.64,.16,1.21)],
        "axe": ["chop", ("+axe",.58), ("wood",.35,.14,.8)],
        "crossbow": ["gear", ("drawbow",.63,.093,1.24), ("+crossbow",.55)],
        "wand": ["magic", ("+wand",.62), ("warp",.21,.1,1.5)],
        "dart": [("zip",.76,0,1.42,.48), ("snap",.60,.11,1.46,.27), ("+dart",.58)],
        "ring": [("thrust",.64,0,1.3,.39,-.42), ("+ring",.74), ("thrust",.43,.22,1.61,.27,.42)],
        "hammer": ["crush", ("+hammer",.72), ("stone",.38,.105,1.3)],
        "fire": ["flame", ("+fire",.46), ("magic",.24,.14,.83)],
        "arbalest": [("gear",.8,0,.77), ("+arbalest",.8), ("whack",.63,.19,.73)],
        "longbow": [("drawbow",1,0,.79), ("+longbow",.64), ("zip",.4,.13,.96)],
        "flip": [("page",1,0,1.18,.38), ("+flip",.53)],
        "flip2": [("page",1,0,.96,.43), ("+flip2",.52)],
        "flip3": [("page",1,0,1.32,.31), ("+flip3",.5)],
        "move": [("boot",1,0,1.02,.405), ("+move",.46)],
        "move2": [("wood",.96,0,1.13,.38), ("+move2",.54)],
        "weapon": [("edge",.39,0,1.33,.38), ("+weapon",.92), ("kit",.71,0,1.15)],
        "pickup": [("kit",.7,0,1.28), ("+pickup",.95)],
        "shield": ["armor2", ("+shield",.61)],
        "heal": ["cork", ("+heal",.77,.045)],
        "scan": [("warp",.42,0,1.45), ("+scan",1)],
        "rock": ["stone", ("+rock",.65)],
        "jump": ["vault", ("+jump",.44), ("boot",.74,.31,1.23,.4)],
        "teleport": ["warp", ("+teleport",.67)],
        "trap": ["snap", ("+trap",.57)],
        "bomb": ["boom", ("+bomb",.52), ("stone",.33,.19,.92)],
        "fog": ["storm2", ("+fog",.68)],
        "drop": ["kit", ("+drop",.72), ("gear",.39,.11,1.1)],
        "start": ["+start", ("warp",.28), ("page",.29,0,.86)],
        "click": [("tone",1,0,1.24,.14)],
        "equip": [("gear",.84,0,1.35,.31), ("tone",.74,.075,1.45,.15)],
        "turn": [("tone",1,0,.95,.22), ("tone",.73,.095,1.42,.23), ("+pickup",.36,0,1.25,.44)],
        "pass": [("page",1,0,.85,.32), ("wood",.55,.104,1.23,.27)],
        "hit": ["whack", ("+hammer",.57,0,1.14,.43)],
        "tick": [("tone",.91,0,1.45,.12)],
        "last": [("tone",.9,0,1.7,.105), ("tone",1,.106,1.36,.12)],
        "chat": [("pip",.74,0,1.64,.25), ("tone",.5,.04,1.51,.2)],
        "win": [("magic",.82,0,1.16), ("+start",.85)],
        "loss": [("storm2",.78,0,.86), ("+drop",.69,.04,.74)],
        "draw": [("page",.67,0,.78), ("tone",.59,.16,.92), ("tone",.61,.32,.92)],
    }
    quiet = dict(click=.48, tick=.50, last=.65, equip=.66, chat=.63, turn=.76,
                 move=.61, move2=.61, flip=.64, flip2=.64, flip3=.64)
    quiet["pass"] = .65
    assert list(games) == names + extra
    result = {k: master(*v,level=quiet.get(k,1)) for k,v in games.items()}
    cast = {
        "mio": ["mio", ("+scan",.17,.04,1.05)],
        "luna": ["luna", ("+shield",.20,0,1.33)],
        "rhea": ["rhea", ("tone",.29,.081,1.22,.32)],
        "iris": ["iris", ("zip",.5,.086,.83,.48)],
        "faye": ["faye", ("+heal",.19,.12,1.24)],
        "selene": [("selene",.39,0,-2.25,.31), ("selene",1,.099,.91)],
        "nora": ["nora", ("rhea",.58,.111,1.36), ("+pickup",.19,.13,1.1)],
        "rin": ["rin", ("page",.48,.017,1.35,.27)],
        "vera": ["vera", ("cork",.23,.17,.82,.45)],
        "astra": ["astra", ("tina",.32,.013,1.17,.44)],
        "hana": ["hana", ("faye",.5,.054,1.61,.58)],
        "yuki": [("yuki",1,0,1.23)],
        "claire": ["claire", ("tone",.35,.1,.88)],
        "kael": ["kael", ("mio",.5,.05,.89)],
        "lucien": ["lucien", ("pip",.29,.097,1.19,.52)],
        # A martial impact assembled from the game's combat foley and synth layers.
        "rajin": [("thrust",.81,0,1.38,.29), ("whack",1,.085,.86), ("+hammer",.74,.07,.91), ("+fire",.44,.09,1.24,.62)],
        "tina": ["tina", ("gear",.31,.09,1.27,.31)],
        "marlene": ["marlene", ("mio",.37,0,1.21)],
        "shion": ["shion", ("page",.39,.06,.93,.43)],
        "kohaku": ["kohaku", ("+jump",.14,.08,1.16)],
        "pip": ["pip", ("cork",.24,.11,1.21,.55)],
        "brinna": ["brinna", ("+weapon",.20,.16,1.46,.53)],
        "sana": [("hana",.40,0,1.32,.6,-.28), ("+shield",.64,.08,2.08,.75,.24), ("+shield",.34,.29,2.14,.69,-.16)],
        "elio": [("drawbow",.72,0,1.64,.59,-.28), ("+jump",.34,.04,.86,.75,.26), ("gear",.70,.26,1.53,.45,.19)],
        "lyra": [("cork",.24,0,1.52,.29), ("+heal",.52,.03,.84,.85,-.30), ("magic",.65,.07,1.25,.81,.22), ("+heal",.18,.27,.91,.70,.36)],
        "zarek": [("armor2",.95,0,.81,.56), ("edge",.55,.15,.66,.74,.20), ("flame",.63,.12,1.08,.87,-.18), ("+hammer",.25,.05,1.15,.83)],
    }
    assert list(cast) == heroes
    result.update({"hero-"+k:master(*v) for k,v in cast.items()})
    return result

def encode(path, y, dest):
    wavfile.write(path, SR, np.rint(y*32767).astype("<i2"))
    subprocess.run([ff,"-v","error","-y","-i",str(path),"-codec:a","libmp3lame","-q:a","2",
                    "-metadata","artist=Corner Quest","-metadata","title="+path.stem,str(dest)], check=True)
    read = subprocess.check_output([ff,"-v","error","-i",str(dest),"-f","f32le","pipe:1"])
    z = np.frombuffer(read,"<f4").reshape(-1,2)
    assert z.shape == y.shape and np.isfinite(z).all() and abs(z).max() < .99
    print(dest.name,len(z)/SR,round(float(abs(z).max()),3),dest.stat().st_size,flush=True)
    return z

if __name__ == "__main__":
    clips = cues()
    whole = np.concatenate(list(clips.values()))
    z = encode(lab/"effects.wav",whole,bank)
    report = {}
    for key, clip in zip(clips,z.reshape(-1,N,2)):
        a = abs(clip).max(axis=1)
        assert a[:round(.17*SR)].max() > .02 and a[-round(.04*SR):].max() < .0006, key
        report[key] = [round(float(a.max()),3),round(float(np.sqrt((clip**2).mean())),4)]
    assert len({x.tobytes() for x in z.reshape(-1,N,2)}) == len(clips)
    (lab/"levels.json").write_text(json.dumps(report,indent=2))
    showcase = ["hero-mio","hero-luna","hero-brinna","hero-yuki","hero-rajin","move","flip",
                "weapon","sword","bow","shield","heal","teleport","trap","bomb","win"]
    reel = np.zeros((round(SR*14.4),2))
    for key,t in zip(showcase,[0,1.15,2.2,3.18,4.48,5.49,5.85,6.3,7.12,7.9,8.57,9.26,10.25,11.29,11.86,13.08]):
        i = round(t*SR)
        reel[i:i+N] += clips[key]
    reel *= min(1,.84/abs(reel).max())
    preview = lab/"Corner-Quest-Preview.wav"
    encode(preview,reel,preview.with_suffix(".mp3"))
