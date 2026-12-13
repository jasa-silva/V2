# MetalAxis — Website institucional

Website institucional one-page da **MetalAxis**, desenvolvido em React com TanStack Start e Vite, com gestão de código no GitHub.

## Estado do projeto

- **Registo de versão:** Proposta Visual 01
- **Estado:** em revisão; aprovação do cliente ainda não registada.
- **Data deste registo:** 10/12/2026
- **Branch de referência:** `main`
- **Último commit incluído nesta referência:** `bcfa147209a6cadac4f5dfaf5e46eb59371f1957`
- **URL pública conhecida:** https://metal-xis-corporate.vercel.app
- **Publicação:** a existência de uma implementação/deployment ativo deve ser confirmada no painel Vercel antes de apresentar o endereço como versão oficialmente publicada.

> Não foi produzido nem aprovado um esboço formal anterior. O desenvolvimento começou diretamente numa versão funcional. Este registo documenta o estado real do projeto, sem criar fases retroativas.

## Objetivo e conteúdo

Apresentar a empresa, as suas áreas de atuação, especialidades profissionais, recrutamento e contactos, mantendo uma identidade visual industrial baseada em preto e azul.

Áreas apresentadas:
- Construção naval
- Reparação naval
- Construção civil
- Metalomecânica e estruturas

Especialidades apresentadas: soldadura, caldeiraria, tubagem, serralharia, eletricidade, decapagem e pintura industrial.

## Tecnologias

- React 19
- TanStack Start / TanStack Router
- Vite
- TypeScript
- Tailwind CSS 4
- Radix UI e Lucide React

As versões e dependências completas encontram-se em `package.json` e no lockfile do projeto.

## Estrutura útil

- `src/routes/index.tsx` — página principal e secções do website.
- `src/components/site/` — componentes da interface.
- `src/lib/site.ts` — conteúdos, contactos, áreas e especialidades centralizados.
- `src/styles.css` — estilos globais e identidade visual.
- `public/images/` — imagens utilizadas no website.
- `server/api/candidatura.post.ts` — endpoint de receção de candidaturas.
- `docs/` — registos de versão e documentação técnica.

## Desenvolvimento local

Requer Node.js compatível com as versões atuais de Vite/TanStack e npm.

```bash
npm install
npm run dev
```

Verificações disponíveis:

```bash
npm run lint
npm test
npm run build
```

## Documentação

- [Histórico de alterações](CHANGELOG.md)
- [Registo da Proposta Visual 01](docs/versions/2026-12-10-proposta-visual-01.md)
- [Notas para entrega técnica](docs/technical-handover.md)
- [Configuração do envio de candidaturas](docs/recruitment-email-setup.md)
- [Variáveis de ambiente de exemplo](.env.example)

## Entrega ao cliente

A entrega final deverá incluir o código-fonte, documentação, dependências/serviços externos, configuração de ambiente sem segredos, transferência de propriedade e acessos, e confirmação da versão aprovada. Consultar `docs/technical-handover.md`.

**Segurança:** nunca colocar chaves privadas, tokens, palavras-passe ou ficheiros de ambiente reais no GitHub.
