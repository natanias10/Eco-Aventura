# EcoAventura

Jogo educativo em React + Vite.

## Como executar localmente

Pré-requisitos:

- Node.js instalado

1. Instale as dependências:
   - PowerShell (Windows): `npm.cmd install`
   - Outros terminais (CMD, Git Bash, macOS/Linux): `npm install`
2. Inicie o servidor de desenvolvimento:
   - PowerShell (Windows): `npm.cmd run dev`
   - Outros terminais (CMD, Git Bash, macOS/Linux): `npm run dev`
3. Abra o endereço exibido no terminal (normalmente `http://localhost:3000/`).

## Erro comum no PowerShell

Se aparecer erro de policy como "npm.ps1 não pode ser carregado", você pode:

- Usar `npm.cmd` (recomendado), ou
- Liberar apenas a sessão atual do PowerShell:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force
npm run dev
```
