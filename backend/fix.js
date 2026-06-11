const fs = require('fs'); 
const files = [
  '07-import-boundaries.ts', 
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
  
  if (f === '07-import-boundaries.ts') {
    content = content.replace(/geom, boundary\)/, 'geom, boundary, "updatedAt")');
  } else {
    content = content.replace(/geom\)/, 'geom, "updatedAt")');
  }
  
  content = content.replace(/geography\n\s*\)/, 'geography,\n          NOW()\n        )'); 
  fs.writeFileSync(path, content); 
});
console.log('Fixed updatedAt');
