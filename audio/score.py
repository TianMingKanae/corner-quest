"""Corner Quest • four original, bar-aligned stereo loops.
Requires Python 3, numpy, scipy and imageio-ffmpeg. Run from any directory.
"""
from pathlib import Path
import subprocess, sys
import numpy as np
from scipy.signal import butter, sosfilt, oaconvolve
import imageio_ffmpeg

ROOT = Path(__file__).resolve().parents[1]
SR = 44100
TAU = np.pi*2
def freq(n):
    return 440*2**((n-69)/12)
def filt(a, f, kind='lowpass'):
    return sosfilt(butter(2, f, kind, fs=SR, output='sos'), a, axis=0)

# One character per eighth note. A dot sustains and a dash releases.
# Degrees run from 1 to 7, then a (upper tonic) through g.
scores = {
    'tide': (78, 6, 60, 'major', [
        ('C G6 Am F',   '3..532 2..-12 3.6.53 2.1..-'),
        ('C Em F G',    '5.3.21 7..532 4.6.5. 2..-35'),
        ('Am Em F C',   'a..765 3.5..3 4.6.a. 5..-35'),
        ('Dm Em F G',   '6.4.21 3..5.7 a.6.54 5..-23'),
        ('F G Em Am',   '6..5.6 7..a.b c..b75 a..-53'),
        ('Dm C F G',    '4.6.a. 3.5.32 1.4.65 2..-35'),
        ('Am G6 F Em',  'a.7.65 2..-32 1.4.6. 5.3..-'),
        ('Dm G C G',    '2.4.62 5..-32 1....- ---123')]),
    'sail': (114, 8, 62, 'major', [
        ('D A Bm G',   '1.35.65. 2..-3575 6.53.2.3 4..21.-5'),
        ('D Fsm G A', '3.53a.75 3.2.7..- 6.4521.4 5...-235'),
        ('Bm A G D',   '6..5.3.1 2.572.3. 4.65421. 3...--35'),
        ('Em Bm G A',  '4.2.6.42 3..1.235 6.5.4.6. 7..5..-7'),
        ('G A Fsm Bm', 'a.6.a.6. b..a7.5. 3.57c.b7 a..65..3'),
        ('G D Em A',   '4..6a.65 3.5.1..3 4.2.6..4 5...-357'),
        ('Bm G D A',   'a..76.35 6.4.21.- 3.5.a.75 2...--35'),
        ('G Em A A',   '6.54.21. 4.2.6..4 5..7b.75 2...-571')]),
    'orbit': (91, 6, 64, 'minor', [
        ('Em C G D',   '5..2.3 1...-3 7.5..3 4..---'),
        ('Em C Am D',  '2.35.. 6..5.3 4.1..- 2..-34'),
        ('Em G C Am',  '5.7.b. c..-75 6.3.a. 4..1..'),
        ('C G D B',    '3.61.. 2.3.5. 7..4.. 5...--'),
        ('C D Em G',   'a..6.3 7.4.2. 5..3.5 7.b.c.'),
        ('Am Em C D',  'd..c.a b..-53 6.1.3. 4..7..'),
        ('Em C G D',   'a..b.c a..-63 7.5.3. 2..-4.'),
        ('Am C B B',   '6.4.1. 3..6.. 2.5.b. 5...--')]),
    'ember': (138, 8, 57, 'minor', [
        ('Am F Dm Em', '1..51.23 6..53.1. 4..24.65 3.2.5..-'),
        ('Am F G E',   '1.3.5.7. a..65.3. 7.42.4.7 5...--25'),
        ('Am G F Dm',  'a..bca.5 7..5.4.2 6.3.1.36 4..6a.64'),
        ('Am G F E',   '5..3.1.5 7.24.5.7 a.6.3..4 5...2..-'),
        ('F G Am C',   '6...3.56 7..4.2.7 a..5a.bc b.7.5..3'),
        ('Dm Am F E',  '4.6.a..4 5.31.3.5 6..a.6.3 2...--25'),
        ('Am F Dm G',  'a..5.3.5 c..a.6.3 d..ca.64 7.5.2..4'),
        ('F Dm E E',   '6.3.1.35 4.2.6.4. 5..2b.52 5..-5252')])
}
roots={'C':36,'G':31,'D':38,'A':33,'Em':40,'Am':33,'F':41,'Bm':35,'Dm':38,'Fsm':42,'E':40,'G6':35,'B':35}
def chord(name):
    root=roots[name]
    r=31 if name=='G6' else root
    v=[r+12+i for i in (0,3 if name.endswith('m') else 4,7,14)]
    return root, sorted(n+12 if n<52 else n for n in v)

class Mix:
    def __init__(self,seconds,seed):
        self.rng=np.random.default_rng(seed)
        self.n=round(seconds*SR)
        self.mix=np.zeros((self.n,2),np.float32)
        self.fx=np.zeros_like(self.mix)
        self.cache={}
    def put(self,a,start,volume,pan,send=.2):
        pos=round(start*SR)%self.n
        stereo=(a[:,None]*np.sqrt([(1-pan)*.5,(1+pan)*.5])*volume).astype(np.float32)
        end=min(self.n-pos,len(a))
        for target,level in ((self.mix,1),(self.fx,send)):
            target[pos:pos+end]+=stereo[:end]*level
            if end<len(a):target[:len(a)-end]+=stereo[end:]*level
    def instrument(self,voice,midi,length):
        sr=SR
        sustain=voice in ('viola','reed','horn','pad')
        duration=length+(.65 if sustain else .28)
        t=np.arange(round(duration*sr))/sr
        f=freq(midi)
        wave=np.zeros_like(t)
        # A gently wandering phase, with a delayed vibrato on held notes.
        if sustain:
            rate=self.rng.uniform(4.6,5.45)
            vibrato=np.sin(TAU*rate*t)*np.minimum(1,t*2)*f*.00088
            for j in [-1,0,1]:
                phase=TAU*f*2**(j*(.002 if voice=='reed' else .005))*t+vibrato
                phase+=self.rng.uniform(-1,1)+.19*np.sin(TAU*t*.86+j)
                partials={'reed':[1,.21,.12,.024,.025],
                    'horn':[.8,1,.54,.34,.18,.11,.08],
                    'viola':[1,.57,.38,.26,.17,.14,.105,.088,.06,.052,.04,.02],
                    'pad':[1,.35,.18,.1,.05]}[voice]
                for h,amp in enumerate(partials,1):
                    wave+=np.sin(phase*h+j*h*h)*amp/3
            rise={'reed':.065,'viola':.16,'horn':.096,'pad':.38}[voice]
            amp=np.minimum(1,t/rise)**.8*(.92+.08*np.sin(t*5))
            if voice=='reed':
                wave+=.055*filt(self.rng.normal(size=len(t)),[900,4300],'bandpass')
            return wave*amp*np.exp(-np.maximum(t-length,0)*9)*np.minimum(1,(duration-t)*60)
        if voice=='bell':
            for r,level,decay in [(1,1,1.35),(2,.16,3),(3.01,.09,6),(4.19,.21,9),(6.27,.08,12)]:
                wave+=level*np.sin(TAU*f*r*t)*np.exp(-t*decay)
        elif voice in ('keys','harp','bass'):
            levels={'keys':[1,.43,.26,.31,.075,.078,.06,.04,.015],
                    'harp':[1,.52,.14,.17,.24,.13,.085,.08,.044,.025,.019,.018],
                    'bass':[1,.54,.38,.13,.08,.062]}[voice]
            for h,level in enumerate(levels,1):
                p=TAU*t*f*h*np.sqrt(1+.00022*h*h)
                wave+=level*(.64*np.sin(p)+.36*np.sin(p*1.0017))*np.exp(-t*(1.06+.53*h)*(1.6 if voice=='harp' else 1))
            wave+=.09*filt(self.rng.normal(size=len(t)),[400,5100],'bandpass')*np.exp(-69*t)
        else:
            raise ValueError(voice)
        return wave*np.minimum(1,t/.004)*np.exp(-np.maximum(t-length,0)*29)
    def note(self,at,voice,n,length,v,pan=0,send=.3):
        key=(voice,n,round(length,2))
        if key not in self.cache:self.cache[key]=self.instrument(*key).astype(np.float32)
        self.put(self.cache[key],at+self.rng.normal(0,.006),v*self.rng.uniform(.94,1.05),pan,send)
    def drum(self,at,kind,v,pan=0):
        t=np.arange(int(SR*(1.6 if kind=='swell' else .61)))/SR
        z=self.rng.normal(size=len(t))
        if kind in ['kick','tom']:
            a=TAU*((55 if kind=='kick' else 92)*t+2.9*(1-np.exp(-t*39)))
            wave=(np.sin(a)+.19*np.sin(1.53*a)+.29*z*np.exp(-t*52))*np.exp(-t*9)
        elif kind=='rim':
            wave=(.86*filt(z,[1300,7800],'bandpass')+.52*np.sin(TAU*t*213))*np.exp(-t*19)
        elif kind=='swell':
            wave=filt(z,5200,'highpass')*np.sin(np.pi*t/1.6)**3
        else:
            wave=filt(z,7100,'highpass')*np.exp(-t*48)
        self.put(wave*np.minimum(1,t/.003),at,v,pan,.08 if kind=='kick' else .34)
    def master(self,beat):
        # Circular convolution and wrapping delays preserve the reverb over the loop seam.
        t=np.arange(round(2.6*SR))/SR
        for side in (0,1):
            h=filt(self.rng.normal(size=len(t)),5500)
            h*=np.minimum(1,np.maximum(0,t-.017)*32)*np.exp(-t*3.2)
            h/=np.linalg.norm(h)
            tail=oaconvolve(self.fx[:,side],h.astype(np.float32))
            self.mix[:,side]+=tail[:self.n]*.74
            self.mix[:len(tail)-self.n,side]+=tail[self.n:]*.74
            for k in (1,2,3):
                self.mix[:,side]+=np.roll(self.fx[:,1-side],round(SR*beat*k*(.76+side*.25)))*.52**k
        a=filt(self.mix,37,'highpass')
        a=np.tanh(a*.149/np.sqrt((a*a).mean()))
        return np.asarray(a*min(.83/abs(a).max(),.138/np.sqrt((a*a).mean())),dtype='<f4')
def render(name):
    bpm,n,tonic,mode,lines=scores[name]
    unit=30/bpm
    mix=Mix(32*n*unit,441+list(scores).index(name))
    offsets=[0,2,4,5,7,9,11] if mode=='major' else [0,2,3,5,7,8,10]
    steps=dict(zip('1234567abcdefg',[tonic+x+octave for octave in (0,12) for x in offsets]))
    tide,sail,orbit,ember=[name==v for v in scores]
    for part,(progression,melody) in enumerate(lines):
        assert len(progression.split())==len(melody.split())==4
        for i,(h,phrase) in enumerate(zip(progression.split(),melody.split())):
            assert len(phrase)==n,(name,part,phrase)
            bar=part*4+i
            start=bar*n*unit
            root,upper=chord(h)
            def note(b,voice,m,d,v,pan=0,send=.3):
                mix.note(start+b*unit,voice,m,d*unit,v,pan,send)
            def drum(b,kind,v,pan=0):
                mix.drum(start+b*unit,kind,v,pan)
            high=part in (2,4,5,6)
            # Upper voices enter in pairs, then split into a broad stereo chord.
            for j,m in enumerate(upper[:3]):
                if part==0 and j==1 and not ember:continue
                note(0,'pad' if orbit or tide else 'viola',m,n-.35,
                     .078 if high or ember else .052,[-.68,.58,.26][j],.42)
            if high:
                note(0,'viola',upper[0]+12,n-.65,.046,-.38,.4)
            note(0,'bass',root,4 if n==6 else 3,.28 if n==8 else .21,0,.08)
            if sail or ember or part in (2,4,6):
                note(n/2,'bass',root+7 if h!='G6' else 38,2.65,.18,0,.12)
            if ember:
                for k in (0,1.5,3,4,5.5,7):
                    note(k,'viola',root+12 if k in (0,4,7) else root+7,.72,.18,-.27,.11)
            # Broken chords, with sparse first and last phrases.
            pattern=([0,1,2,3,2,1] if not orbit else [0,2,1,3,2,1]) if n==6 else [0,1,2,1,3,2,0,1]
            for k,j in enumerate(pattern):
                if (part in (0,7) and k in (1,4)) or (ember and k%2==0):continue
                lift=12 if (orbit and k%3==2) or (sail and part==5) else 0
                note(k,'harp' if sail or tide else 'keys',upper[j]+lift,2.95,
                     .116 if k in (0,3,4) else .089,.38 if k%2 else -.48,.48 if orbit else .23)
            if bar%4==3 and part not in (0,7):
                drum(n-.82/unit,'swell',.046,.33)
            if sail or ember:
                for b in ([0,3,4,6.5] if ember else [0,4]):
                    drum(b,'kick',.39 if b==0 else .25)
                if part!=0 or ember:
                    for b in [2,6]:drum(b,'rim',.149,.18)
                    for b in range(1,8,2):drum(b+.03,'hat',.082,-.38)
                if i==3 and high:
                    for b in [6.5,7,7.5]:drum(b,'tom',.148,(b-7)*.96)
            elif orbit and part in (1,2,4,5,6):
                drum(0,'kick',.215)
                drum(3,'rim',.077,.27)
                for b in (1.5,4.5,5.5):drum(b,'hat',.053,.52)
            elif tide and high:
                drum(0,'tom',.095,-.22)
                drum(3,'hat',.056,.46)
            for k,c in enumerate(phrase):
                if c in '.-':continue
                span=1
                while span+k<n and phrase[span+k]=='.':span+=1
                pitch=steps[c]
                lead=('reed' if part in (2,4,5) else 'keys') if tide else (
                    ('keys' if part in (3,7) else 'reed') if sail else (
                    ('reed' if part in (4,5) else 'bell') if orbit else ('horn' if part in (2,3,4,6,7) else 'viola')))
                note(k,lead,pitch,span+.97 if lead in ('keys','bell') else span*.90,
                     .246 if lead in ('horn','bell') else .31,.04,.54 if orbit else .32)
                if span>=2 and high:
                    note(k,'keys' if not sail else 'harp',pitch-12,span+.6,.134,.28,.24)
                if (k==0 or span>=3) and part in (2,4,6) and pitch<77:
                    note(k+.032,'bell',pitch+12,2.86,.063,-.31,.62)
    y=mix.master(unit*2)
    write(name,y)

def write(name,y):
    path=ROOT/'docs'/('cq-'+name+'.mp3')
    subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(),'-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','2',
                    '-i','pipe:0','-codec:a','libmp3lame','-q:a','3','-metadata','artist=Corner Quest',
                    '-metadata','title='+name.title(),str(path)],input=y.tobytes(),check=True)
    print(name,round(len(y)/SR,2),'seconds',path.stat().st_size,'bytes',flush=True)

if __name__=='__main__':
    for title in sys.argv[1:] or scores:render(title)
