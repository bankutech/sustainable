import fs from 'fs';
import path from 'path';

const files = ['unit3', 'unit4', 'unit5'];

files.forEach(file => {
  const filePath = path.join('C:\\Users\\Administrator\\sustainable\\portal\\public\\notes', `${file}.md`);
  const content = fs.readFileSync(filePath, 'utf-8');
  const splitToken = '## APPENDIX: ORIGINAL PDF TEXT TRANSCRIBED';
  const parts = content.split(splitToken);
  
  if (parts.length === 2) {
    // Remove the horizontal rule and the introductory sentence as well
    let mainContent = parts[0].trim();
    // Use regex to remove the last horizontal rule and the sentence
    mainContent = mainContent.replace(/---\s*\*Below is the full.*$/, '').trim();
    
    const rawContent = `# Original PDF Text: ${file.toUpperCase()}\n\n` + parts[1].trim();
    
    fs.writeFileSync(filePath, mainContent, 'utf-8');
    fs.writeFileSync(path.join('C:\\Users\\Administrator\\sustainable\\portal\\public\\notes', `${file}-raw.md`), rawContent, 'utf-8');
    console.log(`Sliced ${file}`);
  } else {
    console.log(`Could not find split token in ${file}`);
  }
});
