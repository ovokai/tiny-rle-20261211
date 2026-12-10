f=require('fs');p=f.globSync('/input/*')[0]
f.writeFileSync(p.replace(/in/g,'out'),(f.readFileSync(p)+'').replace(/([A-Z])\1*|\d+\n/g,(m,c)=>c?m.length+c:''))