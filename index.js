import * as fs from 'node:fs/promises';
import path from 'node:path';
import { dirname } from 'node:path';
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const rl = readline.createInterface(
    {
        input,
        output,
        prompt: 'Organizador> '
    });
let isRunning = true;


async function readdir(rootDir) {
    rootDir = rootDir || path.resolve(dirname('./'));
    const files = await fs.readdir(rootDir);
    await walk(files, rootDir);
}

async function walk(files, rootDir) {
    for (const file of files) {
        const fileFullPath = path.resolve(rootDir, file);
        const stats = await fs.stat(fileFullPath);
        if (/\.git/g.test(fileFullPath)) continue;
        if (stats.isDirectory()) {
            await readdir(fileFullPath);
            continue;
        }
        console.log(fileFullPath);
    }
}

async function order(dir) {
    dir = dir || path.resolve(dirname('./'));
    const files = await fs.readdir(dir);
    const scriptPath = path.resolve(process.argv[1]); 
    for (const file of files) {
        const fileFullPath = path.resolve(dir, file);
        
        if (fileFullPath === scriptPath) {
            continue;
        }
        
        const stats = await fs.stat(fileFullPath);
        if (stats.isDirectory()) {
            continue;
        }
        
        const extension = path.extname(file).slice(1);
        if (extension) {
            mkdir(extension, dir);
            await fs.copyFile(fileFullPath, path.resolve(`${dir}/${extension.toUpperCase()}`, file));
            await fs.rm(fileFullPath, {maxRetries: 2, recursive: true, retryDelay: 1500})
        }
    }
}

async function mkdir(extension, path) { 
    extension = String(extension).toUpperCase();
    if (!path) {
        await fs.mkdir(extension, { recursive: true });
    }
    await fs.mkdir(`${path}/${extension}`, {recursive: true});
}

async function menu() {
    while (isRunning) {
        printMenuOptions();
        rl.prompt();
        const line = await new Promise(resolve => rl.once('line', resolve));
        const input = line.trim();
        
        switch (Number(input)) {
            case 1:
                await order();
                console.log('\nArquivos organizados na pasta atual!');
                await new Promise(resolve => setTimeout(resolve, 1500));
                break;
            case 2:
                console.clear();
                const dir = await rl.question('Qual diretório você quer organizar?\n');
                await order(path.resolve(dir));
                console.log(`\nArquivos organizados na pasta ${dir}!`)
                await new Promise(resolve => setTimeout(resolve, 1500));
                break;
            case 3:
                console.log('Até logo!');
                isRunning = false;
                rl.close();
                break;
            default:
                console.log('Escolha uma opção válida(somente números)');
                await new Promise(resolve => setTimeout(resolve, 1500));
        }
    }
}

function printMenuOptions() {
    console.clear();
    console.log(
        "1 - Organizar arquivos da pasta atual\n" +
        "2 - Organizar arquivos de outra pasta\n" +
        "3 - Sair do programa\n"
    )
}

await menu();