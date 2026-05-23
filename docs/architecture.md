# Architecture

A aplicação deve seguir arquitetura feature-based.

Estrutura:

src/
  features/
    transactions/
      components/
      hooks/
      services/
      store/
      schemas/
      types/
      utils/
      constants/

Regras:
- Features devem ser desacopladas
- Services isolam persistência
- Components não acessam storage
- Hooks encapsulam regras reutilizáveis
- Context apenas orquestra estado
- Pages não possuem lógica complexa