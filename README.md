# 📱 Whats-Bot

Uma simples implementação criada para demonstrar o uso de **jQuery, AJAX e JSON** em uma aplicação prática.

---

O projeto roda localmente a partir do comando:
```
python -m http.server 8000
```

## 🚀 Tecnologias usadas
- **HTML + CSS** → Estrutura e estilização (tema inspirado no WhatsApp).
- **JavaScript (jQuery)** → Manipulação do DOM, eventos e animações.
- **AJAX** → Simulação de requisição assíncrona para carregar respostas automáticas.
- **JSON** → Estrutura para armazenar e manipular mensagens.
- **LocalStorage** → Persistência de dados mesmo após atualização da página.

---

## 📖 Como funciona
1. O chat inicia com **mensagens pré-carregadas** (`mensagensIniciais`).
2. Quando o usuário envia uma mensagem:
   - A mensagem é adicionada ao histórico e salva em **LocalStorage**.
   - Após 1 segundo, é feita uma requisição **AJAX** fictícia (`resposta.json`) que retorna uma resposta automática aleatória do array `respostasAutom`.
3. Ao atualizar a página, o histórico é carregado do **LocalStorage**.
4. Se clicar em **"Apagar Conversa"**, o chat é resetado para o estado inicial.

---

## 🔍 Destaque das ferramentas

### jQuery
- Facilita manipulação do DOM (`append`, `empty`, eventos de click).
- Reduz código repetitivo em comparação ao JavaScript puro.

### AJAX
- Utilizado para simular chamadas assíncronas que buscam respostas do bot.
- Mesmo sem back-end, a ideia demonstra como o chat poderia se conectar a um servidor real.

### JSON
- Estrutura leve para representar mensagens (`mensagem`, `hora`, `sent`).
- É usado para salvar e recuperar mensagens no **LocalStorage**.

---

## 📷 Layout
- Fundo com imagem personalizada.
- Foto de um robozinho no cabeçalho.
- Estilo baseado no WhatsApp (mensagens verdes à direita e brancas à esquerda).

---

## 🎯 Objetivo do Projeto
Este projeto foi pensado como **estudo de caso prático** para demonstrar:
- Persistência de dados no navegador.
- Comunicação assíncrona simulada.
- Estruturação de dados em JSON.
- Interatividade e experiência de usuário com jQuery.

---
