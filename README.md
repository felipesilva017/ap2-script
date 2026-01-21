# 📘 AP2 – Linguagem de Programação Script

## 📌 Descrição do Projeto

Este projeto foi desenvolvido como parte da **Avaliação Parcial 2 (AP2)** da disciplina **Linguagem de Programação Script**.  
O objetivo é implementar um **sistema web simples**, utilizando uma **linguagem de script**, capaz de receber dados do usuário, processá-los no servidor e exibir os resultados dinamicamente na interface.

O sistema permite que o usuário envie valores para o servidor, que mantém uma contagem de **quantas vezes cada valor foi recebido desde que o servidor foi iniciado**.

---

## 🛠️ Tecnologias Utilizadas

- **JavaScript** (linguagem de programação script)
- **Node.js**
- **Express.js**
- **HTML5**
- **Fetch API**

---

## ⚙️ Funcionamento do Sistema

### 🔹 Frontend
- Campo de texto para inserção de valores.
- Botão que envia o valor ao servidor via requisição HTTP **POST**.
- Exibição dinâmica de todos os valores já enviados e suas respectivas contagens.

### 🔹 Backend
- Implementado em **Node.js com Express**.
- Recebe dados do frontend.
- Mantém uma estrutura de dados em memória para contabilizar os valores.
- Retorna a lista completa de valores e quantidades atualizadas.

> ⚠️ Observação:  
> Os dados são armazenados apenas em memória. Ao reiniciar o servidor, as contagens são reiniciadas.

---

## 📁 Estrutura do Projeto

ap2-script/
│
├── server.js
├── package.json
├── .gitignore
└── public/
└── index.html


---

## ▶️ Como Executar o Projeto

### 1️⃣ Pré-requisitos

- **Node.js** instalado (versão LTS recomendada)

Verifique no terminal:

node -v
npm -v


---

### 2️⃣ Instalar as dependências

Na pasta do projeto:

npm install


---

### 3️⃣ Executar o servidor

node server.js


O servidor será iniciado em:

http://localhost:3000


---

### 4️⃣ Acessar o sistema

Abra o navegador e acesse:

http://localhost:3000


---

## 🧪 Exemplo de Uso

Envios realizados:

10
5
10
abc


Resultado exibido:

10 → 2 vez(es)
5 → 1 vez(es)
abc → 1 vez(es)


---

## 🎯 Objetivos Acadêmicos Atendidos

- Uso de **linguagem de programação script**
- Comunicação **cliente-servidor** via HTTP
- Processamento de dados no backend
- Atualização dinâmica da interface
- Implementação de sistema web funcional

---

## 👤 Autor

Felipe Silva  
Disciplina: Linguagem de Programação Script  
Avaliação: AP2