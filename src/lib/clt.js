/* Equivalente CLT: salário bruto mensal que deixa um líquido igual à renda mensal (sem 13º, férias, FGTS, PLR).
   Tabelas 2026 (INSS progressivo por faixas; IRRF mensal com a redução da Lei 15.270/2025). */
const INSS_FAIXAS=[[1621.00,0.075],[2902.84,0.09],[4354.27,0.12],[8475.55,0.14]];   // limite superior de cada faixa, alíquota
const IRRF_FAIXAS=[[2428.80,0,0],[2826.65,0.075,182.16],[3751.05,0.15,394.16],[4664.68,0.225,675.49],[Infinity,0.275,908.73]];
const DED_SIMPLIFICADA=607.20;

/* INSS do empregado: cada faixa é aplicada só à parte do salário que cai nela; teto = contribuição máxima */
export const cltINSS=bruto=>{let total=0,ant=0;for(const[lim,aliq]of INSS_FAIXAS){if(bruto<=ant)break;total+=(Math.min(bruto,lim)-ant)*aliq;ant=lim;}
  const teto=INSS_FAIXAS.reduce((a,[lim,al],i)=>a+(lim-(i?INSS_FAIXAS[i-1][0]:0))*al,0);return Math.min(total,teto);};

/* IRRF mensal: base = bruto − maior entre INSS e dedução simplificada; depois a redução da Lei 15.270/2025 */
export const cltIRRF=(bruto,inss)=>{
  const base=Math.max(0,bruto-Math.max(inss,DED_SIMPLIFICADA));
  let faixa=IRRF_FAIXAS[IRRF_FAIXAS.length-1];for(const f of IRRF_FAIXAS){if(base<=f[0]){faixa=f;break;}}
  const tabela=Math.max(0,base*faixa[1]-faixa[2]);
  const redutor=bruto<=7350?Math.max(0,978.62-0.133145*bruto):0;
  return Math.max(0,tabela-redutor);
};

export const cltLiquido=bruto=>{const inss=cltINSS(bruto);return bruto-inss-cltIRRF(bruto,inss);};

/* Bruto que resulta no líquido alvo (bisseção; o líquido cresce com o bruto) */
export const cltBrutoEquivalente=liquido=>{if(!(liquido>0))return 0;let lo=liquido,hi=liquido*2+10000;
  for(let i=0;i<80;i++){const mid=(lo+hi)/2;if(cltLiquido(mid)<liquido)lo=mid;else hi=mid;}return(lo+hi)/2;};
