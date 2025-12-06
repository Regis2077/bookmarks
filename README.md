# 📚 Bookmarks Generator

Adicione bookmarks rapidamente a um arquivo JSON com commit/push automático para o Git.

## ⚙️ Configuração

1. Instale as dependências:
```bash
yarn install
```

2. Crie um arquivo `.env` na raiz:
```bash
BOOKMARKS_TARGET_DIR=C:/caminho/para/seu/projeto/destino
```

## 📖 Como Usar

Adicione bookmarks usando o formato `[Nome](Link)`:

```bash
# Um bookmark
yarn note "[Google](https://google.com)"

# Múltiplos bookmarks
yarn note "[GitHub](https://github.com)" "[Stack Overflow](https://stackoverflow.com)"
```

O script irá:
- Adicionar os bookmarks ao `bookmarks.json` com a data atual
- Fazer commit e push automático para o Git

## 📝 Formato do JSON

```json
[
  {
    "nome": "Google",
    "link": "https://google.com",
    "data": "2025-12-05"
  }
]
```
gi