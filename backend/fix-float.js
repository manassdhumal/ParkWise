const fs = require('fs'); 
const files = [
  '08-import-roads.ts', 
  '09-import-transport.ts', 
  '10-import-healthcare.ts', 
  '11-import-commercial.ts', 
  '12-import-tourism.ts', 
  '13-import-education.ts'
]; 
files.forEach(f => { 
  const path = 'prisma/seeders/' + f; 
  let content = fs.readFileSync(path, 'utf8'); 
  
  content = content.replace(/ST_MakePoint\(\$4, \$3\)/g, 'ST_MakePoint($4::float, $3::float)');
  
  fs.writeFileSync(path, content); 
});
console.log('Fixed ST_MakePoint casts');
