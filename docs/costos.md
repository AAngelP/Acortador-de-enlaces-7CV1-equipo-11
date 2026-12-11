# Costos estimados

Precios de lista de pago por uso en East US / East US 2 (USD). **Verifíquenlos en la calculadora de Azure** (https://azure.microsoft.com/pricing/calculator/) con su región, y anexen la captura al reporte, como pide la convocatoria.

| Recurso | Cantidad | Precio aprox. | 24/7 al mes |
|---|---|---|---|
| Plano de control AKS (nivel Free) | 1 | $0 | $0 |
| VM de nodo Standard_B2s (2 vCPU, 4 GB) | 2 | $0.0416/h c/u | ~$60.7 |
| Disco del SO de cada nodo (30 GB) | 2 | ~$2–5 c/u | ~$4–10 |
| Standard Load Balancer (≤ 5 reglas) | 1 | ~$0.025/h | ~$18.3 |
| IP pública estándar | 1 | ~$0.005/h | ~$3.7 |
| Discos de MySQL (5 GB) y Redis (1 GB), Standard SSD | 2 | centavos | ~$1 |
| Key Vault (operaciones) | — | $0.03 por 10 000 | < $0.10 |
| Tráfico de salida | < 100 GB | primeros 100 GB gratis | $0 |
| GitHub Container Registry (imágenes públicas) | 4 | gratis | $0 |
| **Total si se deja encendido todo el mes** | | | **≈ $88–96** |

⚠️ Encendido 24/7 se consume casi todo el crédito de $100 de Azure for Students. Por eso:

- **Apaguen el clúster** cuando no lo usen: `./scripts/cluster.sh stop`. Así no se pagan las VMs; el balanceador, la IP y los discos siguen cobrando (~$0.8/día).
- Creen el clúster **cerca de las entregas** y destrúyanlo al terminar (`./scripts/99-destroy.sh`).

**Escenario realista para la entrega** (2 semanas, clúster encendido ~6 h al día):

| Concepto | Cálculo | Costo |
|---|---|---|
| VMs | 2 × $0.0416 × 84 h | ~$7 |
| LB + IP | 14 días × 24 h × $0.03 | ~$10 |
| Discos | 2 semanas | ~$3 |
| **Total** | | **≈ $20** |

## Costos reales vs. estimados (llenar para el reporte)

En el portal: *Cost Management → Cost analysis*, filtrado por el grupo de recursos `rg-acortador-*`.

| Periodo | Estimado | Real | Diferencia y por qué |
|---|---|---|---|
| | | | |

## Comparación con AWS (para justificar F1)

| | Azure AKS (este proyecto) | AWS EKS |
|---|---|---|
| Plano de control | $0 (nivel Free) | ~$0.10/h ≈ $73/mes, no entra en la capa gratuita |
| Nodos gratis | No (se usan créditos) | t2/t3.micro (1 GB) gratis 12 meses, insuficiente para Kubernetes con Prometheus |
| Conclusión | Cabe en los $100 de crédito | Rebasa la capa gratuita desde el primer día |
