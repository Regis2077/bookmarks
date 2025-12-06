require('dotenv').config();
const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

const TARGET_DIR = process.env.BOOKMARKS_TARGET_DIR;

if (!TARGET_DIR) {
    console.error('❌ Erro: A variável BOOKMARKS_TARGET_DIR não está definida.');
    console.log('👉 Crie um arquivo .env na raiz com: BOOKMARKS_TARGET_DIR=SeuCaminhoAqui');
    process.exit(1);
}

const TARGET_FILE = 'bookmarks.json';
const FULL_PATH = path.join(TARGET_DIR, TARGET_FILE);

let args = process.argv.slice(2);

if (args.length === 0) {
    console.error('❌ Erro: Forneça pelo menos um bookmark no formato "[Nome](Link)".');
    process.exit(1);
}

const dataAutomatica = new Date().toISOString().split('T')[0];

const textoBookmarks = args.join(' ');

const regex = /\[(.*?)\]\((.*?)\)/g;

const matches = [...textoBookmarks.matchAll(regex)];

if (matches.length === 0) {
    console.error('❌ Erro: Nenhum formato [Nome](Link) encontrado nos argumentos.');
    process.exit(1);
}

try {
    if (!fs.existsSync(TARGET_DIR)) {
        console.error(`❌ Erro: O diretório de destino não existe:\n${TARGET_DIR}`);
        process.exit(1);
    }

    let bookmarks = [];
    if (fs.existsSync(FULL_PATH)) {
        try {
            bookmarks = JSON.parse(fs.readFileSync(FULL_PATH, 'utf-8'));
        } catch (e) {
            bookmarks = [];
        }
    }

    const novosNomes = [];

    matches.forEach(match => {
        const nome = match[1];
        const link = match[2];

        bookmarks.push({
            nome: nome,
            link: link,
            data: dataAutomatica
        });
        novosNomes.push(nome);
    });

    fs.writeFileSync(FULL_PATH, JSON.stringify(bookmarks, null, 2));
    console.log(`✅ Salvo em: ${FULL_PATH}`);
    console.log(`📅 Data atribuída: ${dataAutomatica}`);
    console.log(`📝 Itens adicionados: ${novosNomes.join(', ')}`);

    console.log('🔄 Executando Git no diretório de destino...');

    process.chdir(TARGET_DIR);

    try {
        execSync('git add .');

        const msgCommit = `feat: add new bookmark`;

        execSync(`git commit -m "${msgCommit}"`);
        console.log(`🚀 Commit realizado: "${msgCommit}"`);

        execSync('git push');
        console.log('✅ Push realizado com sucesso!');

    } catch (gitError) {
        console.warn('⚠️  Aviso do Git:', gitError.message);
    }

} catch (erro) {
    console.error('❌ Erro fatal:', erro.message);
}