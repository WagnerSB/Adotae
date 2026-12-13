# Adotaê

Plataforma para ONGs publicarem pets disponíveis para adoção.

Site no ar: [adotae.com.br](https://adotae.com.br)

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white) ![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white) ![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

![Vitrine de pets do Adotaê](docs/screenshot.png)

## Sobre

O Adotaê conecta ONGs de proteção animal a pessoas que querem adotar um pet. A ONG se cadastra, passa por aprovação e publica os animais disponíveis com fotos e informações. Quem visita o site navega pela vitrine, filtra por espécie, sexo e porte, busca por nome e abre a página do pet para falar com a ONG.

Projeto de disciplina e de extensão do IFSUL, Câmpus Passo Fundo.

## Funcionalidades

- Vitrine pública de pets com filtros por espécie, sexo e porte, tags e busca por nome
- Página do pet com fotos e informações do animal
- Perfil público da ONG com links de WhatsApp e Instagram
- Cadastro de ONG com aprovação por administrador e e-mail em caso de reprovação
- Área logada da ONG para cadastrar, editar e listar pets e editar o perfil
- Blog das ONGs com editor de texto e upload de imagens
- Recuperação de senha por e-mail
- Páginas Quem Somos e Quero Ajudar

## Arquitetura

O repositório tem duas partes. A pasta `front` guarda a interface web. A pasta `src` guarda a API.

Frontend em React 18 com TypeScript e Vite. Rotas com React Router, cache de dados com TanStack React Query, chamadas HTTP com Axios e estilos com styled-components. O editor do blog usa TinyMCE.

Backend em Python com Flask e flask-cors, rodando na porta 3000. Os dados ficam no MongoDB, acessado com PyMongo. A autenticação usa JWT com senha protegida por bcrypt. O Flask-Mail envia os e-mails de reprovação de ONG e de recuperação de senha. As fotos dos pets vão para o Cloudinary, com limite de 10 fotos por pet e 5 MB por foto. O cadastro valida CPF ou CNPJ e CEP.

Linguagens do projeto: TypeScript no frontend e Python no backend.

## Como rodar

Pré-requisitos: Node.js, Python 3 e uma instância do MongoDB.

Backend:

```bash
cd src
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

No Windows, ative o ambiente virtual com `venv\Scripts\activate`.

As variáveis de ambiente do backend seguem o arquivo `example.env` da raiz: URL do MongoDB, chave secreta, URL do frontend, e-mail e senha do remetente e credenciais do Cloudinary. Copie para um `.env` e preencha com os seus valores.

Frontend:

```bash
cd front
npm install
npm run dev
```

As variáveis do frontend seguem o `front/sample.env`: `VITE_BASE_URL` com o endereço da API e `VITE_ONGS_ADMIN` com os ids das ONGs administradoras. Copie para um `.env` na pasta `front`.

Scripts do frontend: `npm run dev` para desenvolvimento, `npm run build` para gerar a versão de produção, `npm run preview` para testar o build e `npm run lint` para o ESLint.

As coleções do Postman para testar a API ficam em `utils/postman`.

## Estrutura

```text
front/        interface web em React e TypeScript
src/          API em Flask
src/routes/   rotas de pets, blog, login e perfil
utils/postman coleções do Postman
```

## Colaboradores

- [Wagner Schröer Bagatini](https://github.com/WagnerSB)
- [Leopoldo Neto Rodrigues](https://github.com/leo-nrs)
