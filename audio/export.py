"""Create a listening sampler and an offline pack with individual lossless cues."""
import io
import subprocess
import zipfile
from scipy.io import wavfile
from score import ROOT, SR, np, imageio_ffmpeg, scores
from effects import names, render

out = ROOT/'out'
out.mkdir(exist_ok=True)
titles = ['潮汐來信','追風列車','鏡海星軌','燼色終章']
medley=[]
def segment(x):
    ramp = np.linspace(0,1,round(.32*SR))[:,None]
    x[:len(ramp)]*=ramp
    x[-len(ramp):]*=ramp[::-1]
    return x

with zipfile.ZipFile(out/'Corner-Quest-Audio.zip','w',compression=zipfile.ZIP_DEFLATED) as z:
    for i,(name,title) in enumerate(zip(scores,titles),1):
        path=ROOT/'docs'/('cq-'+name+'.mp3')
        z.write(path,f'Music/{i:02d} {title}.mp3')
        data=subprocess.check_output([imageio_ffmpeg.get_ffmpeg_exe(),'-loglevel','error','-i',str(path),
            '-ar',str(SR),'-ac','2','-f','f32le','pipe:1'])
        x=np.frombuffer(data,dtype='<f4').reshape(-1,2)
        assert np.abs(x).max()<1 and np.isfinite(x).all()
        bpm,n,*_=scores[name]
        period=30/bpm*n
        assert abs(len(x)/SR-32*period)<.01
        print(title,round(len(x)/SR,2),'seconds','peak',round(float(np.abs(x).max()),3))
        start=round((8 if i in (1,3) else 16)*period*SR)
        medley.append(segment(x[start:start+round(4*period*SR)].copy()))
    for i,name in enumerate(names,1):
        clip=render(name)
        end=min(len(clip),np.where(np.abs(clip).max(axis=1)>1e-5)[0][-1]+441)
        clip=clip[:end]
        f=io.BytesIO()
        wavfile.write(f,SR,(np.clip(clip,-1,1)*32767).astype('<i2'))
        z.writestr(f'Effects/{i:02d} {name}.wav',f.getvalue())
        if name in ('sword','wand','flip','heal','teleport','start'):
            medley.append(clip*.81)
with zipfile.ZipFile(out/'Corner-Quest-Audio.zip') as z:
    assert len(z.namelist())==34 and z.testzip() is None
subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(),'-loglevel','error','-y','-f','f32le','-ar',str(SR),'-ac','2',
                '-i','pipe:0','-codec:a','libmp3lame','-q:a','2',str(out/'Corner-Quest-Sampler.mp3')],
               input=np.concatenate(medley).astype('<f4').tobytes(),check=True)
print('Sampler',round(sum(map(len,medley))/SR,1),'seconds')
