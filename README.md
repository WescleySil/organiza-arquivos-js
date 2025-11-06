# Organizador de Arquivos

Este projeto é um script em Node.js que organiza automaticamente arquivos em diretórios baseados em suas extensões. O programa oferece uma interface interativa via linha de comando para organizar arquivos tanto no diretório atual quanto em um diretório específico.

## Descrição
O aplicativo cria automaticamente pastas para cada tipo de extensão encontrada (por exemplo, PDF, JPG, TXT) e move os arquivos correspondentes para essas pastas. É uma ferramenta útil para manter diretórios organizados e classificar arquivos por tipo.

## Tecnologias utilizadas
- Node.js (v24+)
- ES Modules
- Node.js File System API (fs/promises)
- Node.js Readline API (readline/promises)

## Funcionalidades
- Organiza arquivos por extensão no diretório atual
- Permite especificar um diretório personalizado para organização
- Cria automaticamente pastas para cada tipo de arquivo
- Ignora diretórios `.git` e o próprio script durante a organização
- Interface interativa via linha de comando
- Tratamento assíncrono de operações de arquivo

## Como rodar localmente
1. Clone o repositório ou baixe os arquivos
2. Certifique-se de ter Node.js v24+ instalado
3. Execute o script:

```powershell
node index.js
```

## Como rodar com Docker
O projeto inclui um Dockerfile para criar uma imagem que executa o script organizador.

1. Build da imagem:

```powershell
docker build -t file-organizer .
```

2. Execute o container (substituindo /caminho/para/arquivos pelo diretório que deseja organizar):

```powershell
docker run -it --rm -v "/caminho/para/arquivos:/data" file-organizer
```

Exemplo no Windows (PowerShell):
```powershell
docker run -it --rm -v "${PWD}:/data" file-organizer
```

Exemplo no Linux/WSL:
```bash
docker run -it --rm -v "$(pwd):/data" file-organizer
```

Notas sobre Docker:
- A flag `-it` é necessária para interação com o menu
- A flag `--rm` remove o container após a execução
- O diretório montado em `/data` é onde seus arquivos serão organizados
- O script está isolado e não será afetado pela organização

## Menu de Opções
O programa apresenta um menu interativo com as seguintes opções:
1. Organizar arquivos da pasta atual
2. Organizar arquivos de outra pasta
3. Sair do programa

## Estrutura do projeto
- `index.js` - código principal do script
- `Dockerfile` - configuração para criar uma imagem Docker
- Diretórios criados automaticamente com base nas extensões dos arquivos

## Comportamento do Script
- Cria diretórios com nomes em maiúsculas baseados nas extensões (ex: "PDF", "JPG", "TXT")
- Move arquivos para seus respectivos diretórios
- Ignora o próprio script durante a organização para evitar erros
- Mantém a estrutura original dos arquivos
- Exibe mensagens de feedback após cada operação

## Notas importantes
- O script deve ter permissão de escrita no diretório que será organizado
- Arquivos sem extensão são ignorados
- Diretórios não são movidos, apenas arquivos
- O script não organiza recursivamente dentro de subdiretórios

## Autor
Desenvolvido por WescleySil.