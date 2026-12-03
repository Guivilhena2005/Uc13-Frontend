.container tinha largura fixa de 1200px, fazendo o conteúdo ultrapassar a tela do celular. Corrigimos usando width: 90% e max-width: 1200px.



.pratos usava Flexbox sem permitir quebra de linha. A solução é utilizar flex-wrap: wrap.



.prato tinha largura, borda e espaçamento que poderiam ultrapassar o espaço disponível. Corrigimos isso com box-sizing: border-box.



A imagem tinha largura fixa de 500px, podendo causar rolagem horizontal. Corrigimos com max-width: 100% e height: auto.