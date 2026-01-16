# 💭 Gerenciador de Sonhos Absurdos  

## 👤 **Responsáveis**
- Haydée Murara  
- Isabella Corrêa  
- Isadora Eidt  

---

## 📝 **Descrição da Aplicação**

O **Gerenciador de Sonhos Absurdos** é uma aplicação React + TypeScript que permite ao usuário registrar, organizar e analisar sonhos incomuns.  
O sistema oferece classificação por nível de absurdo, categorias, impacto emocional e qualidade (“Bom Sonho” ou “Pesadelo”).  
A seção Sonhos Públicos expande o projeto além de um simples diário, criando a sensação de uma comunidade surreal imaginária. Aqui, o usuário pode visualizar sonhos que não pertencem a ele, mas sim a uma galeria de sonhos compartilhados de forma anônima ou fictícia.

---

## 🗂️ **Estrutura do Projeto**

```plaintext
A3-AS-GURIAS/
├── .github/workflows/  
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── tests/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## 🛠️ **Tecnologias Utilizadas**

- **React.js**
- **TypeScript**
- **Vite**
- **Bootstrap 5**
- **React Router DOM**
- **Axios**
- **Vitest**
- **LocalStorage**
- **Random User Generator API (https://randomuser.me/)**

---

## 🔧 **Funcionalidades Implementadas**

### ✔ CRUD Completo
- Criar, listar, visualizar, editar e excluir sonhos.

### ✔ Listagem Avançada
- Busca por texto (título/descrição)
- Filtro por nível de absurdo  
- Filtro por qualidade 
- Ordenação por data (mais recente/mais antiga) e por nível de absurdo (maior/menor)  

### ✔ Favoritos
- Marcar e desmarcar como favorito  
- Persistência em LocalStorage 

### ✔ Arquivados
- Marcar e desmarcar como arquivado  
- Persistência em LocalStorage  

### ✔ Classificação
- Definir se o sonho é “Bom Sonho” ou “Pesadelo”  

### ✔ Sonhos Públicos
- Lista fictícia de sonhos  
- Autores gerados pela **Random User API**  
- Simula integração externa