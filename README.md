# 🚀 Space Tourism Website

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)

> Esta é uma solução para o desafio [Space tourism multi-page website do Frontend Mentor](https://www.frontendmentor.io/challenges/space-tourism-multipage-website-gRWj1URZ3).

## 📸 Preview

<div align="center">
  <h3>Desktop Version</h3>
  <img src="[https://res.cloudinary.com/dz209s6jk/image/upload/v1641394625/Screenshots/Space-Tourism-Desktop_rsydhy.jpg](https://res.cloudinary.com/dz209s6jk/image/upload/v1641394625/Screenshots/Space-Tourism-Desktop_rsydhy.jpg)" alt="Space Tourism Desktop" width="800" style="border-radius: 10px;"/>
  <br/><br/>
  <h3>Mobile Version</h3>
  <img src="[https://res.cloudinary.com/dz209s6jk/image/upload/v1641394624/Screenshots/Space-Tourism-Mobile_yq9mko.jpg](https://res.cloudinary.com/dz209s6jk/image/upload/v1641394624/Screenshots/Space-Tourism-Mobile_yq9mko.jpg)" alt="Space Tourism Mobile" width="300" style="border-radius: 10px;"/>
</div>

<br/>

## 📄 Sobre o Projeto

Este projeto é um site multi-páginas de turismo espacial, construído para ser **totalmente responsivo** e proporcionar uma experiência de usuário imersiva. O desafio foi focado em criar layouts complexos que se adaptam perfeitamente de dispositivos móveis a desktops ultrawide, mantendo a fidelidade ao design original.

### ✨ Funcionalidades

- ✅ **Navegação SPA (Single Page Application):** Transições instantâneas entre páginas sem recarregar.
- ✅ **Layout Responsivo Avançado:**
  - **Mobile:** Menu lateral animado (hambúrguer) e layout em coluna.
  - **Desktop:** Layout fixo (`overflow-hidden`) que simula uma aplicação nativa sem barra de rolagem.
- ✅ **Componentes Interativos:**
  - **Destination:** Sistema de abas (Tabs) para alternar entre planetas.
  - **Crew:** Slider de navegação (Dots) para conhecer a tripulação.
  - **Technology:** Botões numéricos com estados ativos/inativos estilizados.
- ✅ **Design Fiel:** Atenção aos mínimos detalhes de espaçamento, tipografia e efeitos de hover (Glassmorphism).

## 🛠️ Tecnologias Utilizadas

- **[React](https://reactjs.org/)** - Biblioteca JavaScript para construção da interface.
- **[Tailwind CSS](https://tailwindcss.com/)** - Framework de utilitários CSS.
- **[Vite](https://vitejs.dev/)** - Ferramenta de build extremamente rápida.
- **[React Router Dom](https://reactrouter.com/)** - Gerenciamento de rotas dinâmicas.

## 🚀 Como Rodar o Projeto

Siga os passos abaixo para rodar o projeto em sua máquina local:

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/PauloVicttor/SpaceTourism.git
   ```

2. **Entre na pasta do projeto:**
   ```bash
   cd SpaceTourism
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Rode o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

5. **Acesse no navegador:**
   O terminal mostrará o link local (geralmente `http://localhost:5173`).

## 💡 Aprendizados do Projeto

Durante o desenvolvimento, enfrentei desafios interessantes de CSS e React:

- **Estratégia de Scroll Híbrida:** Utilizei `min-h-screen` no mobile para permitir rolagem natural, mas forcei `fixed inset-0` no desktop para criar aquele visual elegante e "travado" do design original.
  
- **Flexbox Order:** Na página da tripulação (*Crew*), usei a propriedade `order-1` e `order-2` do Tailwind para alterar a posição visual da imagem e do texto no celular sem precisar duplicar código HTML.

- **Estilização Geométrica:** Criei os botões da página *Technology* usando bordas transparentes e `box-content` para simular círculos vazados que mostram o fundo do site.

## 👤 Autor

- GitHub - [PauloVicttor](https://github.com/PauloVicttor)

---

Feito com 💜