# Maia Dropshipping — servidor inicial

Este diretório contém a primeira base do servidor da Maia Dropshipping.

## O que já está preparado
- API Node.js com Express.
- Cabeçalhos básicos de segurança (Helmet).
- Limite básico de requisições.
- Rotas de saúde do servidor.
- Rotas de status para Mercado Livre e Shopee.
- Rota inicial para pedidos, sem inventar vendas ou dados reais.
- Dockerfile para publicação no Render.

## O que ainda NÃO está conectado
- OAuth do Mercado Livre.
- Importação real de anúncios e pedidos.
- Webhooks.
- Banco de dados e armazenamento durável de tokens.
- Shopee e fornecedores.

As rotas retornam explicitamente que as integrações ainda não estão conectadas. Não representam uma integração concluída.

## Publicação no Render
Depois de enviar esta pasta `server` para a raiz do repositório GitHub:
- Runtime: Docker
- Branch: main
- Root Directory: `server`
- Dockerfile Path: `./Dockerfile`
- Plano: Free para testes iniciais

Não publique credenciais no GitHub. Quando a integração OAuth for implementada, os segredos serão adicionados em Environment Variables no Render.

## Teste após publicação
Abra:
- `/`
- `/api/health`
- `/api/marketplaces`
- `/api/pedidos`

O servidor deve responder com JSON.
