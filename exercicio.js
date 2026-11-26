/* ==========================================================================
   EXERCÍCIO 1: FECHAMENTO DE VENDAS
   
   Uma cafeteria precisa apurar os números do dia.
   
   Dados:
   - Preço do café: 8.50 | Quantidade vendida: 42
   - Preço do bolo: 12.00 | Quantidade vendida: 18
   - Taxa operacional: 15.00
   - Clientes atendidos: 30
   - Total de cookies produzidos: 125 | Capacidade da caixa: 6 unidades

   Fórmulas para os cálculos:
   1. Faturamento Bruto = (preço café * quantidade) + (preço bolo * quantidade)
   2. Faturamento Líquido = faturamento bruto - taxa operacional
   3. Ticket Médio = faturamento bruto / total de clientes atendidos
   4. Sobra de Cookies = resto da divisão entre total de cookies e a capacidade da caixa

   Calcule e exiba os 4 resultados no console.
   ========================================================================== */
   const precoCafe = 8.50;
   const quantidadeCafe = 42;
   const precoBolo = 12.00;
   const quantidadeBolo = 18;
   const taxaOperacional = 15.00;
   const totalClientes = 30;
   const totalCookies = 125;
   const capacidadecaixa = 6;


   const faturamentoBruto = (precoCafe * quantidadeCafe) + (precoBolo * quantidadeBolo);
   const faturamentoLiquido = faturamentoBruto - taxaOperacional;
   const ticketMedio = faturamentoBruto / totalClientes;
   const sobraCookies = totalCookies % capacidadeCaixa;

   console.log("Faturamento Bruto:", faturamentoBruto);
   console.log("Faturamento Líquido:", faturamentoLiquido);
   console.log("Ticket Médio:", ticketMedio);
   console.log("Sobra de Cookies:", sobraCookies);

/* ==========================================================================
   EXERCÍCIO 2: VALIDAÇÃO DE CADASTRO E COMPRA
   
   Um sistema precisa validar os dados de um pedido gerando apenas true ou false.
   (Não utilize if/else).

   Dados:
   - Idade informada: 17
   - Código digitado no formulário: "100" (texto)
   - Código registrado no banco: 100 (número)
   - Saldo disponível: 250.00
   - Valor da compra: 250.00

   Regras a verificar e exibir no console:
   1. O cliente atingiu a maioridade civil (18 anos)?
   2. O código digitado confere com o banco considerando apenas o valor?
   3. O código digitado confere com o banco considerando valor e tipo de dado?
   4. O tipo do dado digitado difere do tipo esperado no banco?
   5. O saldo do cliente cobre o valor da compra?
   ========================================================================== */

   const idadeInformada = 17;
   const codigoFormulario = "100";
   const codigoBanco = 100;
   const saldoDisponivel = 250.00;
   const valorConpra = 250.00;

   console.log("Maioridade civil:", idadeInformada >= 18);
   console.log("Código confere apenas pelo valor:", codigoFormulario == codigoBanco);
   console.log("Código confere por valor e tipo:", codigoFormulario === codigoBanco);
   console.log("Tipo do código digitado difere do banco:", codigoFormulario !== codigoBanco);
   console.log("Saldo cobre a compra:", saldoDisponivel >= valorCompra);



/* ==========================================================================
   EXERCÍCIO 3: CONCESSÃO DE BENEFÍCIOS
   
   Avalie a liberação de benefícios para o cliente gerando apenas true ou false.
   (Não utilize if/else).

   Dados:
   - Valor da compra: 220
   - Cliente é assinante premium: falso
   - Possui cupom promocional: verdadeiro
   - Endereço possui restrição de entrega: falso
   - Cliente é estudante: verdadeiro
   - Idade: 22

   Regras a verificar e exibir no console:
   1. Frete grátis: concedido para compras a partir de 200 reais ou para
      assinantes premium, desde que o endereço não tenha restrição de entrega.
   2. Desconto universitário: concedido para estudantes com até 29 anos de idade.
   3. Acesso à área VIP: liberado para assinantes premium, ou para compras a
      partir de 300 reais que possuam cupom promocional.
   ========================================================================== */

// EXERCÍCIO 1: FECHAMENTO DE VENDAS
const precoCafe = 8.50;
const quantidadeCafe = 42;
const precoBolo = 12.00;
const quantidadeBolo = 18;
const taxaOperacional = 15.00;
const totalClientes = 30;
const totalCookies = 125;
const capacidadeCaixa = 6;

const faturamentoBruto = (precoCafe * quantidadeCafe) + (precoBolo * quantidadeBolo);
const faturamentoLiquido = faturamentoBruto - taxaOperacional;
const ticketMedio = faturamentoBruto / totalClientes;
const sobraCookies = totalCookies % capacidadeCaixa;

console.log("Faturamento Bruto:", faturamentoBruto);
console.log("Faturamento Líquido:", faturamentoLiquido);
console.log("Ticket Médio:", ticketMedio);
console.log("Sobra de Cookies:", sobraCookies);

// EXERCÍCIO 2: VALIDAÇÃO DE CADASTRO E COMPRA
const idadeInformada = 17;
const codigoFormulario = "100";
const codigoBanco = 100;
const saldoDisponivel = 250.00;
const valorCompra = 250.00;

console.log("Maioridade civil:", idadeInformada >= 18);
console.log("Código confere apenas pelo valor:", codigoFormulario == codigoBanco);
console.log("Código confere por valor e tipo:", codigoFormulario === codigoBanco);
console.log("Tipo do código digitado difere do banco:", codigoFormulario !== codigoBanco);
console.log("Saldo cobre a compra:", saldoDisponivel >= valorCompra);

// EXERCÍCIO 3: CONCESSÃO DE BENEFÍCIOS
const valorCompraBeneficios = 220;
const clientePremium = false;
const possuiCupom = true;
const enderecoRestrito = false;
const clienteEstudante = true;
const idadeCliente = 22;

const freteGratis = (valorCompraBeneficios >= 200 || clientePremium) && !enderecoRestrito;
const descontoUniversitario = clienteEstudante && idadeCliente <= 29;
const acessoVip = clientePremium || (valorCompraBeneficios >= 300 && possuiCupom);

console.log("Frete grátis:", freteGratis);
console.log("Desconto universitário:", descontoUniversitario);
console.log("Acesso à área VIP:", acessoVip);