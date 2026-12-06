# AI Knowledge Base — Interaktywny Podręcznik AI

Interaktywny kurs online o sztucznej inteligencji, modele językowe (LLM) i ich zastosowaniach w biznesie.

## Co to jest?

To samouczek w przeglądarce, który przeprowadza przez kluczowe pojęcia AI — od fundamentów (tokeny, parametry, okno kontekstowe), przez architekturę (Transformer, Attention, MoE), trening (Pre-training, Fine-tuning, RLHF, Distillation), inference (Temperature, Hallucination, Quantization), aż po integrację z procesami biznesowymi (RAG, Tool Calling, AI Agents, MCP, Guardrails) i pomiar jakości (Accuracy, Precision, Recall, F1, Evals).

## Cel edukacyjny

- **Dla nietechnicznych menedżerów i Product Ownerów** — zrozumienie, jak działa AI "pod maską", bez konieczności pisania kodu
- **Dla deweloperów** — szybkie przypomnienie pojęć i wizualizacja mechanizmów (attention, tokenizacja, MoE routing, RAG flow)
- **Dla wszystkich** — budowanie intuicji poprzez interaktywne demo: suwaki temperature, symulacja tokenizacji, wizualizacja attention, kalkulatory F1 i kosztów

## Funkcje

- 8 rozdziałów, 32 tematy
- Postęp nauki zapisywany w `localStorage` (przestrzega prywatności)
- Tryb ciemny/jasny
- Wyszukiwanie pojęć
- Checklista opanowanych tematów z możliwością resetu
- Mapa kompetencji z podsumowaniem postępu

## Uruchomienie

**Wersja online:** https://mateuszmachowina.github.io/AI_learning_hub/#t1-1

**Lokalnie:**
```bash
# Wystarczy otworzyć index.html w przeglądarce
# Lub uruchomić prosty serwer:
npx serve .
# lub
python -m http.server 8000
```

## Technologie

- Vanilla HTML / CSS / JavaScript (bez frameworków)
- Działa offline po pierwszym załadowaniu