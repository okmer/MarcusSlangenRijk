#!/usr/bin/env python3
"""Headless smoke test: python3 tools/run.py tools/tests/<test>.js
Extracts the game script from index.html, adds a fake DOM/canvas/audio and runs it in macOS jsc."""
import re, subprocess, sys, os, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JSC = '/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc'
html = open(os.path.join(ROOT, 'index.html')).read()
js = re.search(r'<script>(.*)</script>', html, re.S).group(1)
shim = r'''
var global=this;var console={log:print};
const mk=()=>new Proxy(function(){},{get:(t,k)=>k==='addColorStop'?()=>{}:k==='measureText'?()=>({width:10}):k==='then'?undefined:k==='currentTime'?__now/1000:k==='state'?'running':mk(),apply:()=>mk(),construct:()=>mk(),set:()=>true});
var __now=0;
const els={};
function mkEl(id){const cl=new Set();return {id,style:{},dataset:{},children:[],classList:{toggle(c,on){if(on===undefined)on=!cl.has(c);on?cl.add(c):cl.delete(c);return on},add(c){cl.add(c)},remove(c){cl.delete(c)},contains(c){return cl.has(c)}},
 getContext:()=>mk(),ev:{},addEventListener(t,f){(this.ev[t]=this.ev[t]||[]).push(f)},fire(t,e){(this.ev[t]||[]).forEach(f=>f(e))},appendChild(c){this.children.push(c);return c},querySelector:()=>mkEl('q'),querySelectorAll:()=>[],setAttribute(){},
 _h:'',get innerHTML(){return this._h},set innerHTML(v){this._h=v;if(v==='')this.children=[]},textContent:'',onclick:null,getBoundingClientRect(){return {left:0,top:0,width:this.width,height:this.height}},width:900,height:480}}
const el=id=>els[id]||(els[id]=mkEl(id));
global.document={getElementById:el,createElement:()=>mkEl('x'),createTextNode:()=>({}),querySelectorAll:q=>q==='.screen'?['menu','result','island','pause','tut','tut2p'].map(el):[],addEventListener(){},body:mkEl('body')};
global.window=global;global.innerWidth=1000;global.innerHeight=700;global.devicePixelRatio=1;
global.navigator={vibrate(){return true}};
var __ls={};global.localStorage={getItem:k=>__ls[k]===undefined?null:__ls[k],setItem(k,v){__ls[k]=String(v)}};
global.addEventListener=()=>{};global.requestAnimationFrame=f=>0;global.cancelAnimationFrame=()=>{};
global.setTimeout=(f,t)=>0;global.clearTimeout=()=>{};global.setInterval=()=>0;global.clearInterval=()=>{};
global.performance={now:()=>__now};
global.AudioContext=function(){return mk()};
function step(n,dt){dt=dt||1/60;for(let i=0;i<n;i++){__now+=dt*1000;update(dt);if(playing())render()}}
function assert(c,m){if(!c)throw new Error('ASSERT: '+m)}
'''
test = open(sys.argv[1]).read()
with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False) as f:
    f.write(shim + js + '\n;\n' + test + '\nprint("ALL OK");\n')
    p = f.name
r = subprocess.run([JSC, p], capture_output=True, text=True)
os.unlink(p)
print(r.stdout + r.stderr)
sys.exit(0 if 'ALL OK' in r.stdout else 1)
