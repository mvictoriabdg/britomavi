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
html=html.replace('<script src="domi/case.js"></script>','<script>'+open(S+'/domi/case.js').read().replace('</script','<\\/script')+'</script>')
html=html.replace('<script src="marketplace/case.js"></script>','<script>'+open(S+'/marketplace/case.js').read().replace('</script','<\\/script')+'</script>')
assert 'liveops/' not in html.replace('/* case LiveOps','')
assert 'immus/dc.js' not in html and 'immus/case.js' not in html
html=html.replace("'immus/cover-phones.jpg'",json.dumps(uri(S+'/immus/cover-phones.jpg','image/jpeg')))
html=html.replace("{sun:'immus/sun.png',star:'immus/star.png',sparkle:'immus/sparkle.png'}",'window.IMMUS_IMG')
import sys
assert html.count('window.IMMUS_IMG')>=3, html.count('window.IMMUS_IMG')
for n in ['travel','design','walks','me']:html=html.replace('imgs/%s.jpg'%n,uri(S+'/imgs/%s.jpg'%n,'image/jpeg'))
for f in os.listdir(S+'/tools'):html=html.replace('tools/'+f,uri(S+'/tools/'+f,'image/png'))
TN=['figma','cursor','chatgpt','ae','wildlife','claude','unbounce','hubspot','northwestern']
html=html.replace("'tools/'+k.slice(2)+'.png'",'('+json.dumps({n:uri(S+'/tools/%s.png'%n,'image/png') for n in TN})+')[k.slice(2)]')
html=html.replace("getBuf('sound/tv.wav')","getBuf(%s)"%json.dumps(uri(S+'/sound/tv.wav','audio/wav')))
html=html.replace("getBuf('sound/keys.wav')","getBuf(%s)"%json.dumps(uri(S+'/sound/keys.wav','audio/wav')))
left=re.findall(r'(?:src|href)="(?!data:|https?:|#)[^"]+"',html)
print('relative refs left:',left[:5]);print('size KB',len(html)//1024)
open(os.path.join(ROOT,'public','index.html'),'w').write(html)
