#!/usr/bin/env python3
"""python3 tools/shot.py out/name 'js to run after load' [wait_ms] -> name.png"""
import sys,subprocess,os
name,js=sys.argv[1],sys.argv[2];wait=sys.argv[3] if len(sys.argv)>3 else '3000'
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
html=open(os.path.join(ROOT,'index.html')).read()
html=html.replace('</script>\n</body>','\n;setTimeout(()=>{'+js+'},300);\n</script>\n</body>')
p=os.path.join(ROOT,'shot_tmp.html');open(p,'w').write(html)
subprocess.run(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','--headless=new','--disable-gpu','--hide-scrollbars','--autoplay-policy=no-user-gesture-required',
 '--window-size=1100,760',f'--virtual-time-budget={wait}',f'--screenshot={os.path.abspath(name)}.png','file://'+p],capture_output=True)
os.unlink(p);print('saved',name+'.png')
