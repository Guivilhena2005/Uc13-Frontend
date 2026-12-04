# Restaurante Sabor Caseiro — O script do sobrinho

## Objetivo

Identificar e corrigir cinco erros no primeiro script JavaScript do Restaurante Sabor Caseiro.

## Os cinco erros encontrados

### 1. String sem fechamento

**Código com erro:**
`const nomeRestaurante = "Sabor Caseiro;`

**Mensagem do Console:**
`SyntaxError: Invalid or unexpected token`

**Explicação:** A string foi iniciada com aspas, mas não foi fechada.

**Correção:** Adicionar as aspas no final do texto.

### 2. Constante sem valor inicial

**Código com erro:**
`const pratoDoDia;`

**Mensagem do Console:**
`SyntaxError: Missing initializer in const declaration`

**Explicação:** Uma variável declarada com `const` precisa receber um valor no momento da declaração.

**Correção:** Atribuir um valor à variável `pratoDoDia`.

### 3. Variável declarada duas vezes

**Código com erro:**
`let clientesHoje = 5;`

**Mensagem do Console:**
`SyntaxError: Identifier 'clientesHoje' has already been declared`

**Explicação:** A variável `clientesHoje` já havia sido declarada anteriormente com `let`.

**Correção:** Retirar o `let` da segunda linha e apenas atualizar o valor.

### 4. Tentativa de alterar uma constante

**Código com erro:**
`precoMarmita = 24;`

**Mensagem do Console:**
`TypeError: Assignment to constant variable`

**Explicação:** Uma variável declarada com `const` não pode receber outro valor.

**Correção:** Utilizar `let` na declaração de `precoMarmita`, pois seu valor será alterado.

### 5. Nome de variável escrito incorretamente

**Código com erro:**
`console.log(\`Hoje: ${pratodoDia}\`);`

**Mensagem do Console:**
`ReferenceError: pratodoDia is not defined`

**Explicação:** O nome utilizado não corresponde à variável `pratoDoDia`. JavaScript diferencia letras maiúsculas e minúsculas.

**Correção:** Escrever `pratoDoDia` corretamente.

## Resultado esperado

Depois das correções, o Console deve apresentar:

```text
Hoje: Frango com quiabo
Restaurante: Sabor Caseiro
Clientes hoje: 5
Preço da marmita: R$ 24
```

## Conclusão

Os cinco erros foram corrigidos. O script utiliza `const` para valores que não precisam ser reatribuídos e `let` para valores que podem mudar.

A execução final deve acontecer sem erros JavaScript no Console.