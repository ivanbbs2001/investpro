# InvestPro — Gerenciador de Investimentos

Painel pessoal de patrimônio: renda fixa, ações, ETFs, FIIs, cripto, INCO, Tesouro Direto, imóveis, aportes, orçamento e IRPF/PRF.

## Pré-requisito

Node.js 18 ou superior:
- https://nodejs.org (versão LTS), ou
- Homebrew: `brew install node`

## Como rodar

```bash
cd investpro
npm install      # só na primeira vez
npm run dev      # abre em http://localhost:3000
```

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm test` | Testes de cálculo e sincronização (vitest) |
| `npm run test:e2e` | Teste de fumaça num navegador real (ver abaixo). Rode `npm run build` antes |

## Abas

- **Dashboard**: patrimônio por classe, renda mensal, despesas por categoria, cobertura de gastos fixos
- **Comparação** e **Evolução**: patrimônio ao longo do tempo
- **Análise**: patrimônio mensal, retorno da carteira × CDI e IPCA, alocação-alvo com sugestão do próximo aporte, reserva de emergência (média de 6 meses de despesas)
- **Projeções**: cenários futuros de patrimônio
- **Renda Fixa**: CDB, LCI, LCA, Tesouro etc. Valor atual **estimado** pela curva (CDI e IPCA mensais do Banco Central, IR regressivo); aceita valor informado manualmente. Títulos resgatados saem do patrimônio e entram como saída na Análise
- **INCO**, **Tesouro Direto**, **Ações** (cotação via brapi), **ETFs** (US$/R$ com câmbio histórico), **FIIs** (cotação via brapi), **Cripto** (custo médio, vendas e IR), **Aportes**
- **Simulação**
- **Orçamento**: lançamentos por mês, importação de fatura do cartão e extrato, relatório, **Gastos Fixos** (simulação de reajustes, cortes e novas despesas sem alterar os lançamentos)
- **IRPF** e **PRF** (cálculos de imposto e de prazo)
- **Imóveis**
- **Índices**: SELIC, IPCA, CDI, dólar, IGPM, INCC (Banco Central e outras fontes)
- **Config**: aparência, login, sincronização e backups

## Aparência

Em Config → Aparência: Noturno, Diurno, Industrial, Industrial Claro, Planner e **Liquid Glass** (estilo vidro, inspirado no macOS). Também é possível escolher a fonte e arrastar a borda do menu lateral para ajustar a largura.

## Dados, login e sincronização

- Sem login, os dados ficam no `localStorage` do navegador deste computador.
- Com login Google (Config → Entrar), os dados sincronizam com o Firestore. Cada conta tem um documento próprio (`investpro/{uid}`).
- Conflitos entre dispositivos são mostrados para você escolher a versão.
- Backups diários da nuvem ficam em `investpro/{uid}/backups/` (últimos 14).
- Um aviso aparece quando faz mais de 7 dias desde o último backup em arquivo. Use **⬇ Baixar agora** ou **Exportar Local** em Config.
- Se a sua conta usa o documento legado (`investpro/ivan-nod`), ele é somente leitura para o próprio usuário.

## Integrações externas

- **Banco Central (SGS)**: CDI, IPCA e índices. Sem internet, as taxas anteriores são mantidas e um aviso aparece.
- **AwesomeAPI**: câmbio do dólar.
- **CoinGecko**: cotações de cripto.
- **brapi.dev**: cotações de FIIs e ações. Precisa de token gratuito, colado na própria aba.
- **Twelve Data**: preço mensal de ETFs em dólar. Precisa de chave gratuita.

## Testes

- `npm test`: cálculos (cripto, ETFs, FIIs, análise, renda fixa, orçamento) e sincronização. 36 testes.
- `npm run test:e2e`: abre o app num Chromium real e visita as 20 abas, com app vazio e com dados de exemplo. Falha em erro de JavaScript, tela em branco ou aba ausente. Também testa as barreiras de erro (um dado inválido deve mostrar a tela de erro, não página em branco). A rede externa é simulada. A primeira execução precisa de `npx playwright install chromium`.
- O CI (`.github/workflows/ci.yml`) roda os testes e o build a cada push.

## Limitações conhecidas

- Os valores de renda fixa e de cripto são estimativas; conferir com o extrato do banco ou da corretora.
- Vendas de ações e resgates parciais de renda fixa não são rastreados.
- Dividendos de FIIs são lançados à mão; não há fonte automática.
