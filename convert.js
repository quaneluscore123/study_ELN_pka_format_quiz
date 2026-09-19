const fs = require('fs');

try {
    const data = JSON.parse(fs.readFileSync('ung-dung-phan-tan-70-cau.json', 'utf8'));
    let out = `# ${data.title || 'Ứng Dụng Phân Tán'}\n`;
    
    data.questions.forEach(q => {
        out += `${q.question}\n`;
        if (q.options) {
            for (let key in q.options) {
                out += `${key}. ${q.options[key]}\n`;
            }
        }
        if (q.answer) {
            out += `${q.answer}.\n`;
        }
        out += '\n';
    });
    
    fs.writeFileSync('ung-dung-phan-tan-70-cau.txt', out.trim(), 'utf8');
    console.log('Conversion successful!');
} catch (e) {
    console.error('Error:', e);
}
