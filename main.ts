import f from'fs'
let n=f.readdirSync('/input')[0],r=(f.readFileSync('/input/'+n)+'').split('\n')
r.pop()
f.writeFileSync('/output/'+n.slice(0,-2)+'out',r.map(s=>[s.split('\t')[1].replace(/\d+/g,m=>m.padStart(99,0)),s]).sort(([a],[b])=>(a>b)-(a<b)).map(x=>x[1]).join('\n')+'\n')