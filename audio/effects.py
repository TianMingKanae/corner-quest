"""Original stereo sound effects, spaced at 1.25 seconds for Web Audio."""
from score import np, SR, TAU, freq, filt, oaconvolve

names = ('sword bow spear axe crossbow wand dart ring hammer fire arbalest longbow '
         'flip flip2 flip3 move move2 weapon pickup shield heal scan rock jump teleport trap bomb fog drop start').split()
slot=1.25
rng=np.random.default_rng(451)
def render(key):
    y=np.zeros((round(SR*slot),2))
    def paint(at,d,amp,pan,attack,decay,f,end=None,noise=None):
        n=round(d*SR)
        t=np.arange(n)/SR
        phase=TAU*(f*t+((end or f)-f)*t**2/(2*d))
        if noise:
            a=filt(rng.normal(size=n),noise,'bandpass')
            a=a/(a.std()+1e-9)
        else:a=np.sin(phase)
        env=(np.minimum(1,t/attack)**1.25)*np.exp(-np.maximum(t-attack,0)*decay/d)
        env*=np.minimum(1,(d-t)*60)
        pos=round((.02+at)*SR)
        p=np.linspace(*(pan if isinstance(pan,tuple) else (pan,pan)),n)
        a=(a*amp*env)[:,None]*np.sqrt(np.array([1-p,1+p]).T/2)
        end=min(pos+n,len(y))
        y[pos:end]+=a[:end-pos]
    def note(at,hz,d,v,pan=0,to=None,rise=.002,dec=5):
        paint(at,d,v,pan,rise,dec,hz,to)
    def rush(at,lo,hi,d,v,pan=0,rise=.003,dec=5):
        paint(at,d,v,pan,rise,dec,0,noise=[lo,hi])
    def ping(at,f,v,pan=0):
        for i,(ratio,level) in enumerate([(1,1),(1.001,.55),(1.51,.3),(2.43,.25),(3.71,.17),(6.17,.073)]):
            note(at,f*ratio,.73/(1+.24*i),v*level,pan,dec=6)
    def strike(at,f=175,scale=1):
        note(at,f,.24,.83*scale,0,39,dec=7)
        note(at+.025,72,.32,.64*scale,0,48)
        rush(at,700,5000,.094,.31*scale)
        rush(at+.026,160,1500,.2,.4*scale)
    def run(notes,at,gap,v):
        for i,n in enumerate(notes):
            ping(at+i*gap,freq(n),v*(1-.07*i),(-1)**i*.37)
    if key in ('sword','spear','axe','hammer'):
        f,at={'sword':(1370,.127),'spear':(930,.088),'axe':(510,.176),'hammer':(348,.21)}[key]
        rush(0,f/2,f*3,at*1.73,.35,(-.75,.68),at*.81)
        note(0,f*.43,at,.28,(-.45,.56),f*.19,rise=.044,dec=3)
        strike(at,f*.114+52)
        ping(at+.01,f,.36)
        if key=='hammer':
            strike(.35,105,.57)
            ping(.35,695,.2,-.26)
        if key=='spear':rush(at,3800,7800,.26,.12,(.6,-.28))
    elif key in ('bow','crossbow','arbalest','longbow'):
        f,at={'bow':(365,.22),'crossbow':(286,.146),'arbalest':(185,.252),'longbow':(485,.31)}[key]
        for i in range(1,6):note(0,i*f,.19,.39/i,-.27,i*f*.56)
        rush(.01,1300,5800,.079,.32,-.27)
        if key in ('crossbow','arbalest'):
            ping(.043,1672,.19)
            strike(.04,240,.49)
        rush(.04,700,2600,at,.25,(-.84,.8),at*.58)
        note(.036,f*3.3,at,.157,(-.8,.8),f*1.4,.045)
        strike(at,185 if key!='arbalest' else 107)
    elif key in ('dart','ring'):
        for i in range(3 if key=='dart' else 5):
            at=.064*i
            rush(at,1350,5600,.097,.22,(-.59,.48),.028)
            note(at,2050-i*165,.118,.16,(-.56,.55),850)
        hit=.21 if key=='dart' else .356
        ping(hit,1883 if key=='dart' else 680,.12)
        strike(hit)
    elif key=='wand':
        run([69,76,81,85,88,93],0,.03,.32)
        note(0,312,.28,.5,(.74,-.38),1602,.045)
        strike(.195,308,.65)
    elif key in ('bomb','fire'):
        fire=key=='fire'
        hit=.22 if fire else .069
        rush(0,250,3000,hit+.09,.39,(-.67,.52),hit*.81)
        strike(hit,132,1.35)
        note(hit,84,.77,.91,0,32)
        rush(hit,64,620,.83,.67,dec=6)
        for i in range(27):
            t=rng.uniform(.01,.66)
            rush(hit+t,1800,7300,.045,(.36 if fire else .21)*np.exp(-t*3),rng.uniform(-.8,.8))
    elif key.startswith('flip'):
        rush(0,1300,7100,.11,.16,(-.35,.5),.043)
        rush(.068,550,3200,.102,.189,(.2,-.36),.029)
        n=rng.uniform(302,459)
        note(.083,n,.125,.36,0,130)
        rush(.086,400,900,.09,.2)
    elif key.startswith('move'):
        strike(0,102 if key=='move' else 136,.36)
        rush(.02,380,1290,.161,.125,(-.3,.22))
        rush(.126,240,740,.13,.12,.34)
    elif key=='rock':
        strike(.01,136)
        for i in range(9):
            at=rng.uniform(.09,.43)
            rush(at,107,1539,.096,.24,rng.uniform(-.64,.66))
            note(at,248,.09,.24,0,174)
    elif key=='trap':
        for i in range(3):
            rush(i*.04,2048,5900,.11,.26,-.48+i*.48)
            ping(i*.04,1410-217*i,.168)
        strike(.115,175)
    elif key=='fog':
        rush(0,250,1900,1.15,.26,(-.77,.75),.41,6)
        for i in [110,164.81,220.7,329.6]:
            note(0,i,1.13,.25,(-.4,.41),i*.706,.264,4)
    elif key=='jump':
        rush(0,630,2450,.34,.19,(-.5,.43),.089)
        note(0,199,.28,.38,(-.3,.38),805,.016,2.7)
        strike(.32,118,.45)
    elif key=='heal':
        for i in range(8):
            f=rng.uniform(270,950)
            note(.036*i,f,.099,.18,rng.uniform(-.54,.54),f*1.82,.011)
        run([69,73,76,83,85],.10,.075,.26)
    elif key=='teleport':
        rush(0,320,4650,.49,.24,(-.81,.9),.246)
        for i in range(6):
            note(0,66*2**(i*.65),.476,.15,(-.8,.77),281*2**(i*.65),.129,3)
        run([90,85,78,73],.237,.046,.207)
    elif key=='scan':
        for i in range(3):
            note(i*.19,922,.34,.32,(-1)**i*.4,963)
            rush(i*.19,1000,4000,.154,.072)
    elif key=='shield':
        ping(.0,542,.224)
        note(0,143,.46,.44,0,429,.049)
        run([74,81,86,90],.02,.056,.19)
    elif key=='weapon':
        rush(0,3200,7300,.212,.146,(-.44,.48),.058)
        ping(.091,1526,.213)
        run([62,69,78],.052,.054,.227)
    elif key=='pickup':
        run([76,83,88],0,.061,.25)
    elif key=='drop':
        run([83,78,76,71,64],0,.054,.223)
        for i in range(6):rush(i*.059,880,5100,.077,.14,rng.uniform(-.82,.82))
    elif key=='start':
        for i,n in enumerate([50,57,62,69,74,78,81]):
            note(.081*i,freq(n),.61,.33,(-1)**i*.26,dec=3.1)
        run([69,74,78,81],.24,.081,.17)
        strike(0,106,.57)
    else:raise KeyError(key)
    t=np.arange(round(.32*SR))/SR
    for ch in [0,1]:
        ir=filt(rng.normal(size=len(t)),5600)*np.exp(-t*21)*np.minimum(1,t/.039)
        y[:,ch]+=.27*oaconvolve(y[:,ch],ir/np.linalg.norm(ir))[:len(y)]
    y[-2500:]*=np.linspace(1,0,2500)[:,None]
    y=np.tanh(y/(abs(y).max()+1e-8)*1.48)
    target=.061 if key.startswith(('move','flip')) else .107 if key in ('start','bomb') else .09
    return (y*min(.84/abs(y).max(),target/np.sqrt((y*y).mean()))).astype('<f4')

if __name__=='__main__':
    # Build the complete bank, never replace it with the old 30-cue layer.
    import runpy
    runpy.run_module("mix",run_name="__main__")
