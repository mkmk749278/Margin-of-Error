#!/usr/bin/env python3
"""Zero ping-pong check for 3D cameras (r04, owner 29 NOV 2026): every camAt() key list must move each axis of
position, aim and lens one way only. Prints each key list that turns back; exit 1 if any.

  python3 scripts/cam_monotone.py films/lpt-goes-steel

Constants (CORE_X, WOUND_X, COIL, W920, W932) are read from the film's coil3d.tsx and scene files."""
import glob
import os
import re
import sys

os.chdir(os.path.join(sys.argv[1], 'remotion'))
src3 = open('coil3d.tsx').read()
def num(name,txt):
    m=re.search(r'\b'+name+r'\s*=\s*([^;]+);',txt); return m.group(1) if m else None
fails = []
env={}
env['CORE_X']=eval(num('CORE_X',src3)); env['WOUND_X']=eval(num('WOUND_X',src3),{},env) if num('WOUND_X',src3) else 0
m=re.search(r'COIL\s*=\s*\{([^}]*)\}',src3); 
class O: pass
C=O()
for k,v in re.findall(r'(\w+):\s*([\d.]+)',m.group(1)): setattr(C,k,float(v))
env['COIL']=C
for fn in sorted(glob.glob('scenes/*.tsx')):
    s=open(fn).read()
    for k in ['W920','W932']:
        v=num(k,s)
        if v: env[k]=eval(v.replace('COIL.','COIL.'),{},env)
    for m in re.finditer(r'camAt\(f, \[(.*?)\]\)',s,re.S):
        line=s[:m.start()].count('\n')+1
        ks=re.findall(r'pos: \[([^\]]+)\], look: \[([^\]]+)\], fov: ([\d.]+)',m.group(1))
        rows=[[eval(x,{},env) for x in (p+','+l).split(',')]+[float(fv)] for p,l,fv in ks]
        bad=[]
        for d in range(7):
            col=[r[d] for r in rows]; diffs=[b-a for a,b in zip(col,col[1:]) if abs(b-a)>1e-9]
            if diffs and not (all(x>0 for x in diffs) or all(x<0 for x in diffs)): bad.append(['px','py','pz','lx','ly','lz','fov'][d]+':'+','.join('%.2f'%c for c in col))
        if bad:
            print(fn, line, bad)
            fails.append(fn)

print(f'{len(fails)} camera key list(s) turn back')
sys.exit(1 if fails else 0)
