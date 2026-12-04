import{test,expect}from'vitest';import{cltINSS,cltIRRF,cltLiquido,cltBrutoEquivalente}from'../src/lib/clt.js';
const near=(a,b,d=0.05)=>expect(Math.abs(a-b)).toBeLessThan(d);
test('INSS por faixas e teto',()=>{
  near(cltINSS(1500),112.5);
  near(cltINSS(3000),1621*0.075+(2902.84-1621)*0.09+(3000-2902.84)*0.12);
  near(cltINSS(8475.55),988.09,0.05);near(cltINSS(20000),cltINSS(8475.55));
});
test('IRRF: 5.500 bruto → INSS 571,51; dedução simplificada 607,20 (maior que o INSS); base 4.892,80 (27,5%); redução 246,32 → IR 190,47',()=>{
  near(cltINSS(5500),571.51);near(cltIRRF(5500,cltINSS(5500)),190.47);
});
test('IRRF zero até a faixa isenta; sem redução acima de 7.350',()=>{
  expect(cltIRRF(3000,cltINSS(3000))).toBe(0);
  const b=7400;const i=cltINSS(b);near(cltIRRF(b,i),(b-Math.max(i,607.20))*0.275-908.73,0.05);
});
test('ida e volta: líquido do bruto equivalente bate com o alvo',()=>{
  for(const net of[1500,3000,5000,8000,12000,20000]){const b=cltBrutoEquivalente(net);near(cltLiquido(b),net,0.02);}
  expect(cltBrutoEquivalente(0)).toBe(0);
});
test('monotônico: quanto maior o líquido, maior o bruto',()=>{
  let prev=0;for(let n=500;n<=30000;n+=500){const b=cltBrutoEquivalente(n);expect(b).toBeGreaterThan(prev);prev=b;}
});
