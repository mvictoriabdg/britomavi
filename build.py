import base64,json,re,os
ROOT=os.path.dirname(os.path.abspath(__file__))
S=os.path.join(ROOT,'src')
html=open(os.path.join(S,'portfolio-tunel.html')).read()
def uri(path,mime):return 'data:%s;base64,%s'%(mime,base64.b64encode(open(path,'rb').read()).decode())
screens={}
for f in sorted(os.listdir(S+'/immus/screens')):
    if f.endswith('.html'):
        t=open(S+'/immus/screens/'+f).read()
        for g in os.listdir(S+'/liveops/scr'):t=t.replace('liveops/scr/'+g,uri(S+'/liveops/scr/'+g,'image/png' if g.endswith('png') else 'image/jpeg'))
        screens[f[:-5]]=t
imgs={n:uri(S+'/immus/%s.png'%n,'image/png') for n in ['sun','star','sparkle']}
src='window.DC_SRC='+json.dumps(screens).replace('</','<\\/')+';window.IMMUS_IMG='+json.dumps(imgs)+';'
dc=open(S+'/immus/dc.js').read();case=open(S+'/immus/case.js').read()
html=html.replace('<script src="immus/dc.js"></script>','<script>'+src+'</script>\n<script>'+dc+'</script>')
html=html.replace('<script src="immus/case.js"></script>','<script>'+case+'</script>')
lo=open(S+'/liveops/case.js').read()
for f in sorted(os.listdir(S+'/liveops')):
    if f.endswith('.jpg') or f.endswith('.mp4'):lo=lo.replace('liveops/'+f,uri(S+'/liveops/'+f,'video/mp4' if f.endswith('mp4') else 'image/jpeg'))
html=html.replace('<script src="liveops/case.js"></script>','<script>'+lo+'</script>')
# Domi e Marketplace estão sob NDA: o código e as imagens vão criptografados (AES-GCM, chave
# derivada da senha com PBKDF2) para public/locked/*.bin. No HTML fica só um "stub" com capa e chip.
# A senha vem de MAVI_LOCK_PW ou do arquivo lock.pw (só no repositório privado). Sem as fontes
# (repositório público), os .bin já gerados são mantidos.
import hashlib,hmac
LOCK=os.path.join(ROOT,'public','locked');os.makedirs(LOCK,exist_ok=True)
pw=os.environ.get('MAVI_LOCK_PW') or (open(os.path.join(ROOT,'lock.pw')).read().strip() if os.path.exists(os.path.join(ROOT,'lock.pw')) else None)
def seal(name,code):
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
    from cryptography.hazmat.primitives import hashes
    data=code.encode()
    d=hmac.new(pw.encode(),data,hashlib.sha256).digest()  # determinístico: mesmo conteúdo, mesmo arquivo
    salt,iv=d[:16],d[16:28]
    key=PBKDF2HMAC(algorithm=hashes.SHA256(),length=32,salt=salt,iterations=200000).derive(pw.encode())
    open(os.path.join(LOCK,name+'.bin'),'wb').write(salt+iv+AESGCM(key).encrypt(iv,data,None))
if os.path.exists(S+'/domi/case.js') and os.path.exists(S+'/marketplace/case.js'):
    assert pw, 'defina MAVI_LOCK_PW ou crie lock.pw'
    mk=open(S+'/marketplace/case.js').read()
    dm=open(S+'/domi/case.js').read();M=S+'/domi/media'
    A={f:uri(M+'/'+f,'video/mp4' if f.endswith('mp4') else 'image/jpeg') for f in sorted(os.listdir(M)) if not f.startswith('.')}
    assert "SRC.v[k].replace('.mp4','.jpg')" in dm and 'const T={' in dm
    dm=dm.replace("SRC.v[k].replace('.mp4','.jpg')","SRC.vp[k]")
    dm=dm.replace('const T={','const __A='+json.dumps(A)+';(function(){const f=s=>__A[s.slice(D.length)]||s;for(const k in SRC)if(typeof SRC[k]==="string")SRC[k]=f(SRC[k]);SRC.evo=SRC.evo.map(f);SRC.vp={};for(const k in SRC.v){SRC.vp[k]=__A[SRC.v[k].slice(D.length).replace(".mp4",".jpg")];SRC.v[k]=f(SRC.v[k])}})();\nconst T={',1)
    assert "'domi/" not in dm.replace("const D='domi/'","")
    seal('marketplace',mk);seal('domi',dm)
    logo=re.search(r'"logo": "(data:image/[^"]+)"',mk).group(1)
    def tv(code,k):
        m=re.search(k+r":\{pt:'([^']*)',en:'([^']*)'\}",code);return {'pt':m.group(1),'en':m.group(2)}
    stub=('window.MARKETPLACE={locked:true,SRC:{logo:%s,cover:""},T:{cover:%s,chip:%s}};'
          'window.DOMI={locked:true,SRC:{},T:{cover:%s,chip:%s}};')%(json.dumps(logo),json.dumps(tv(mk,'cover')),json.dumps(tv(mk,'chip')),json.dumps(tv(dm,'cover')),json.dumps(tv(dm,'chip')))
    open(S+'/locked-stubs.js','w').write('/* gerado pelo build.py: capas dos cases sob NDA */\n'+stub+'\n')
for n in ['marketplace','domi']:assert os.path.exists(os.path.join(LOCK,n+'.bin')),n
stub=open(S+'/locked-stubs.js').read()
html=html.replace('<script src="domi/case.js"></script>','')
html=html.replace('<script src="marketplace/case.js"></script>','<script>'+stub+'</script>')
assert 'liveops/' not in html.replace('/* case LiveOps','')
assert 'immus/dc.js' not in html and 'immus/case.js' not in html
html=html.replace("'immus/cover-phones.jpg'",json.dumps(uri(S+'/immus/cover-phones.jpg','image/jpeg')))
html=html.replace("{sun:'immus/sun.png',star:'immus/star.png',sparkle:'immus/sparkle.png'}",'window.IMMUS_IMG')
import sys
assert html.count('window.IMMUS_IMG')>=3, html.count('window.IMMUS_IMG')
for n in ['travel','design','walks','me']:html=html.replace('imgs/%s.jpg'%n,uri(S+'/imgs/%s.jpg'%n,'image/jpeg'))
html=html.replace('imgs/bunny.webp',uri(S+'/imgs/bunny.webp','image/webp'))
for f in os.listdir(S+'/tools'):html=html.replace('tools/'+f,uri(S+'/tools/'+f,'image/png'))
TN=['figma','cursor','chatgpt','ae','wildlife','claude','unbounce','hubspot','northwestern']
html=html.replace("'tools/'+k.slice(2)+'.png'",'('+json.dumps({n:uri(S+'/tools/%s.png'%n,'image/png') for n in TN})+')[k.slice(2)]')
html=html.replace("getBuf('sound/tv.wav')","getBuf(%s)"%json.dumps(uri(S+'/sound/tv.wav','audio/wav')))
html=html.replace("getBuf('sound/keys.wav')","getBuf(%s)"%json.dumps(uri(S+'/sound/keys.wav','audio/wav')))
left=re.findall(r'(?:src|href)="(?!data:|https?:|#)[^"]+"',html)
print('relative refs left:',left[:5]);print('size KB',len(html)//1024)
open(os.path.join(ROOT,'public','index.html'),'w').write(html)
