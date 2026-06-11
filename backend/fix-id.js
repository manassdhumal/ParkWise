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
  
  content = content.replace(/INSERT INTO "PointOfInterest" \(id, name,/g, 'INSERT INTO "PointOfInterest" (name,');
  content = content.replace(/VALUES \(\s*gen_random_uuid\(\),/g, 'VALUES (');
  
  fs.writeFileSync(path, content); 
});
console.log('Fixed PointOfInterest id insertion');
