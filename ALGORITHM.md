## Visão Geral

## Fluxo do Algoritmo

### 1. Preparação
```java
// Busca todos os produtos
List<Product> products = Product.listAll();

// Ordena por preço (maior para menor)
products.sort((p1, p2) -> p2.price.compareTo(p1.price));

// Cria mapa de estoque disponível
Map<Long, BigDecimal> availableStock = new HashMap<>();
```

### 2. Iteração pelos Produtos

Para cada produto (do maior para o menor valor):

#### a) Validação Inicial
- Verifica se o produto tem matérias-primas associadas
- Produtos sem matérias-primas são ignorados

#### b) Cálculo de Quantidade Máxima
```java
int maxQuantity = calculateMaxProductionQuantity(product, availableStock);
```

Este método:
1. Para cada matéria-prima necessária:
   - Verifica quantidade disponível em estoque
   - Calcula quantas unidades podem ser produzidas
   - Retorna o mínimo (gargalo)

Exemplo:
- Produto requer: 10kg Steel, 5kg Plastic
- Estoque: 100kg Steel, 20kg Plastic
- Possível: min(100/10, 20/5) = min(10, 4) = **4 unidades**

#### c) Dedução do Estoque
```java
for (ProductRawMaterial prm : product.rawMaterials) {
    BigDecimal required = prm.quantityRequired.multiply(new BigDecimal(maxQuantity));
    BigDecimal current = availableStock.get(prm.rawMaterial.id);
    availableStock.put(prm.rawMaterial.id, current.subtract(required));
}
```

O estoque é atualizado virtualmente (não no banco) para os próximos produtos.

#### d) Cálculo do Valor
```java
BigDecimal productTotal = product.price.multiply(new BigDecimal(maxQuantity));
totalValue = totalValue.add(productTotal);
```

### 3. Resultado Final

Retorna:
- Lista de sugestões (produto, quantidade, valor)
- Valor total da produção

### Cenário
**Matérias-Primas:**
- Steel: 1000kg
- Plastic: 750kg
- Aluminum: 500kg

**Produtos:**
1. Car Door ($450) - requer 50kg Steel, 10kg Plastic
2. Dashboard ($320) - requer 40kg Plastic, 15kg Aluminum
3. Bumper ($290) - requer 35kg Plastic, 10kg Steel
4. Window Frame ($250) - requer 30kg Aluminum, 5kg Plastic
5. Tire ($180) - requer 20kg Rubber, 5kg Steel

### Execução

**Rodada 1: Car Door ($450)**
- Steel: 1000/50 = 20 unidades
- Plastic: 750/10 = 75 unidades
- Máximo: min(20, 75) = 20 unidades
- Produz: 20 unidades × $450 = $9,000
- Estoque após: Steel=0, Plastic=550, Aluminum=500

**Rodada 2: Dashboard ($320)**
- Plastic: 550/40 = 13.75 → 13 unidades
- Aluminum: 500/15 = 33.33 → 33 unidades
- Máximo: min(13, 33) = 13 unidades
- Produz: 13 unidades × $320 = $4,160
- Estoque após: Steel=0, Plastic=30, Aluminum=305

**Rodada 3: Bumper ($290)**
- Plastic: 30/35 = 0.85 → 0 unidades
- Steel: 0/10 = 0 unidades
- Máximo: 0
- **Não produz** (estoque insuficiente)

**Rodada 4: Window Frame ($250)**
- Aluminum: 305/30 = 10.16 → 10 unidades
- Plastic: 30/5 = 6 unidades
- Máximo: min(10, 6) = 6 unidades
- Produz: 6 unidades × $250 = $1,500
- Estoque após: Steel=0, Plastic=0, Aluminum=125

**Rodada 5: Tire ($180)**
- Rubber: 0/20 = 0 (não há Rubber no estoque inicial)
- **Não produz**

### Resultado Final
```
Sugestões:
1. Car Door: 20 unidades = $9,000
2. Dashboard: 13 unidades = $4,160
3. Window Frame: 6 unidades = $1,500

Valor Total: $14,660
```

## Características do Algoritmo

### Vantagens
1. **Maximiza Valor**: Prioriza produtos mais caros
2. **Eficiente**: Complexidade O(n×m) onde n=produtos, m=matérias-primas
3. **Sem Desperdício**: Usa estoque até o limite
4. **Determinístico**: Mesmo estoque = mesma sugestão

### Limitações
1. **Greedy**: Não é otimização global (pode não ser a melhor combinação)
2. **Ordem Importa**: Produtos caros consomem recursos primeiro
3. **Sem Frações**: Produz apenas unidades inteiras

### Possíveis Melhorias Futuras
1. **Programação Linear**: Otimização matemática global
2. **Múltiplos Objetivos**: Balancear valor com quantidade
3. **Restrições Extras**: Capacidade produtiva, tempo, mão de obra
4. **Previsão de Demanda**: Considerar vendas históricas
5. **Custo de Setup**: Considerar custo de trocar produção

## Complexidade

- **Tempo**: O(n × m) onde:
  - n = número de produtos
  - m = número médio de matérias-primas por produto
  
- **Espaço**: O(k) onde:
  - k = número total de matérias-primas no sistema

## Código Simplificado

```java
public ProductionReportDTO calculateProductionSuggestions() {
    // 1. Buscar e ordenar produtos por valor
    List<Product> products = Product.listAll();
    products.sort((p1, p2) -> p2.price.compareTo(p1.price));
    
    // 2. Criar mapa de estoque disponível
    Map<Long, BigDecimal> stock = createStockMap();
    
    // 3. Para cada produto (maior valor primeiro)
    List<ProductionSuggestionDTO> suggestions = new ArrayList<>();
    BigDecimal totalValue = BigDecimal.ZERO;
    
    for (Product product : products) {
        // Calcular quantidade máxima possível
        int quantity = calculateMaxQuantity(product, stock);
        
        if (quantity > 0) {
            // Deduzir do estoque
            deductStock(product, quantity, stock);
            
            // Adicionar à lista de sugestões
            BigDecimal value = product.price.multiply(new BigDecimal(quantity));
            suggestions.add(new ProductionSuggestionDTO(
                product.id, product.name, quantity, product.price, value
            ));
            totalValue = totalValue.add(value);
        }
    }
    
    return new ProductionReportDTO(suggestions, totalValue);
}
```

## Testes Unitários

```java
@Test
void testProductionWithSufficientStock() {
    // Given: produtos e estoque suficiente
    // When: calcular sugestões
    // Then: todos produtos devem ser sugeridos
}

@Test
void testProductionWithInsufficientStock() {
    // Given: produtos e estoque insuficiente
    // When: calcular sugestões
    // Then: apenas produtos possíveis são sugeridos
}

@Test
void testProductionPrioritizesHigherValue() {
    // Given: produtos de valores diferentes
    // When: calcular sugestões com estoque limitado
    // Then: produto mais caro deve ser priorizado
}

@Test
void testProductionWithNoRawMaterials() {
    // Given: produto sem matérias-primas
    // When: calcular sugestões
    // Then: produto deve ser ignorado
}

@Test
void testProductionWithZeroStock() {
    // Given: estoque zerado
    // When: calcular sugestões
    // Then: nenhuma sugestão deve ser retornada
}
```
