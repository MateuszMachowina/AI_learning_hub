# INSTRUKCJA.MD – SZCZEGÓŁOWA SPECYFIKACJA WIZUALNA I FUNKCJONALNA INTERAKTYWNEGO PODRĘCZNIKA AI

## 1. ZADANIE

Na podstawie pliku `podrecznik.md` stwórz kompletną stronę internetową HTML, która przedstawi całą zawartą w nim wiedzę w postaci nowoczesnego, interaktywnego podręcznika technologicznego.

Nie chodzi o zwykłe przeniesienie tekstu Markdown do HTML.

Każde zagadnienie musi zostać zaprojektowane wizualnie. Należy dokładnie określić strukturę elementów, ich rozmieszczenie, kolory, kształty, proporcje, zachowanie oraz interakcje.

Wykonaj cały podręcznik, od pierwszego do ostatniego zagadnienia.

`podrecznik.md` jest źródłem treści. Nie wolno pomijać, skracać ani zastępować jego zagadnień.

## 2. OGÓLNY WYGLĄD STRONY

### 2.1. Layout

Zaprojektuj stronę z trzema obszarami:

**Lewy sidebar – 250 px**
- Logo i nazwa AI Knowledge Base.
- Lista wszystkich ośmiu rozdziałów.
- Pod każdym rozdziałem rozwijana lista podrozdziałów.
- Aktualnie wybrane zagadnienie podświetlone jasnoniebieskim tłem.
- Na dole pasek postępu nauki.

**Centralny obszar – główna treść**
- Maksymalna szerokość około 1050 px.
- Duży nagłówek rozdziału.
- Krótki opis rozdziału.
- Kolejne zagadnienia oddzielone wyraźnymi odstępami.
- Wizualizacje bezpośrednio pod odpowiednimi fragmentami tekstu.

**Prawy sidebar – około 220 px**
- Spis treści bieżącego rozdziału.
- Najważniejsze pojęcia.
- Powiązane zagadnienia.
- Opcjonalny pasek postępu.

Na mniejszych ekranach boczne panele powinny zostać odpowiednio zwinięte.

### 2.2. Styl wizualny

- Tło strony: bardzo jasny szary `#F7F8FA`.
- Karty: białe `#FFFFFF`.
- Tekst główny: `#172033`.
- Tekst pomocniczy: `#667085`.
- Obramowania: `#E5E7EB`.
- Niebieski: `#3984D6`.
- Zielony: `#16A36A`.
- Pomarańczowy: `#D99024`.
- Czerwony: `#DC4444`.
- Ciemne powierzchnie techniczne: `#111827`.

Używaj ramek o promieniu 8–12 px, cienkich obramowań i subtelnych cieni.

Nie umieszczaj każdego akapitu w osobnej karcie. Ramki mają wyróżniać definicje, przykłady, porównania, schematy i ważne informacje.

---

# 3. SZCZEGÓŁOWA SPECYFIKACJA POSZCZEGÓLNYCH ZAGADNIEŃ

## ROZDZIAŁ 1. FUNDAMENTY – JAK WŁAŚCIWIE DZIAŁA MODEL AI?

### 1.1. Token

**Główny komponent: wizualizacja tokenizacji.**

Dokładny wygląd:

1. Na górze umieść nagłówek `1.1 Token`.
2. Pod nim umieść definicję z podręcznika jako zwykły tekst.
3. Następnie utwórz dużą białą kartę z cienkim szarym obramowaniem.
4. W górnej części karty umieść mały szary podpis `ORIGINAL TEXT`.
5. Pod podpisem umieść przykładowe zdanie w jasnoszarym prostokącie z paddingiem 16 px.
6. Pod tym blokiem umieść drugi podpis `TOKENIZED TEXT`.
7. Poniżej przedstaw to samo zdanie podzielone na tokeny.
8. Każdy token umieść w osobnym małym prostokącie.

**Wygląd pojedynczego tokenu:**
- jasnoniebieskie tło `#EFF6FF`;
- obramowanie `1px solid #BFDBFE`;
- zaokrąglenie 6 px;
- padding 8 px w poziomie i 10 px w pionie;
- tekst ciemnoniebieski;
- mały podpis pod tekstem: `Token 1`, `Token 2` itd.

Przykład:

`Automaty` | `zacja` | `procesów` | `biznes` | `owych` | `wykorzystuje` | `sztuczną` | `inteligencję` | `.`

Każdy z tych elementów musi być oddzielną ramką, a nie tekstem rozdzielonym spacjami.

Zastosuj `display:flex`, `flex-wrap:wrap` i `gap:8px`, aby ramki automatycznie przechodziły do kolejnego wiersza.

**Interakcja:**
- Po najechaniu na ramkę zmienia się obramowanie na mocniejszy niebieski.
- Po kliknięciu token otrzymuje niebieskie wypełnienie.
- Pod tokenami pojawia się panel z informacją o numerze i pozycji tokenu.
- Przycisk `Show token IDs` przełącza widok tokenów na identyfikatory liczbowe, jeśli są dostępne.
- Przycisk `Reset` przywraca widok początkowy.

Pod wizualizacją umieść osobny jasnoszary blok z nagłówkiem `What does it mean?`, zawierający wyjaśnienie, że model przetwarza tokeny jako jednostki numeryczne.

Wizualizacja ma zajmować szerokość całej głównej kolumny.

Ważne: jeżeli podział nie pochodzi z rzeczywistego tokenizera, oznacz go jako przykład ilustracyjny.

### 1.2. Parameters

**Główny komponent: porównanie liczby parametrów na paskach.**

Na górze umieść definicję.

Pod nią utwórz dużą kartę z nagłówkiem `MODEL SIZE COMPARISON`.

W karcie przedstaw cztery poziome wiersze:

- 7B;
- 70B;
- 400B;
- 1.1T.

Każdy wiersz ma mieć:
- nazwę modelu po lewej;
- poziomy pasek na środku;
- wartość liczbową po prawej.

**Wygląd pasków:**
- tło paska: `#E9EEF5`;
- wysokość: 14 px;
- zaokrąglone końce;
- wypełnienie: niebieskie `#3984D6`;
- długość wyliczana proporcjonalnie do wartości.

Maksymalna wartość 1.1T wypełnia 100% szerokości.

Pod paskami umieść przełącznik:
- `Linear scale`;
- `Logarithmic scale`.

Po kliknięciu przełącznika paski mają zmieniać proporcje zgodnie z wybraną skalą.

Dodaj poniżej mały szary blok `Important`, który wyjaśnia, że większa liczba parametrów nie oznacza automatycznie lepszej jakości modelu.

### 1.3. Active Parameters

**Główny komponent: dwie duże karty metryczne.**

Utwórz dwa prostokąty ustawione obok siebie.

Pierwsza karta:
- ciemnogranatowe tło `#17243A`;
- mały podpis `TOTAL PARAMETERS`;
- duża biała liczba `1.1T`;
- mały opis `Całkowita liczba parametrów`.

Druga karta:
- ciemnozielone tło `#153A2D`;
- mały podpis `ACTIVE PARAMETERS`;
- duża biała liczba `55B`;
- mały opis `Parametry aktywowane podczas przetwarzania tokenu`.

Pod kartami umieść pasek procentowy.

Po lewej stronie podpis `Active parameters`, po prawej `5%`.

Wypełnienie paska powinno stanowić 5% całej szerokości i być zielone.

Pod spodem umieść objaśnienie różnicy między parametrami całkowitymi i aktywnymi.

Wartości oznacz jako przykładowe, jeżeli nie pochodzą z konkretnego modelu.

### 1.4. Pozostałe zagadnienia z rozdziału

Dla każdego kolejnego podrozdziału zastosuj poniższe rozwiązania, jeżeli odpowiadają treści w `podrecznik.md`.

**Context Window**

- Utwórz cztery osobne karty: 8K, 32K, 128K, 1M.
- Karty mają mieć białe tło i szare obramowanie.
- Liczba powinna być duża i pogrubiona.
- Pod liczbą umieść podpis `Tokens`.
- Pod kartami dodaj wizualizację kontekstu jako długi poziomy kontener podzielony na małe segmenty.
- Zastosuj różne długości segmentów, aby pokazać wzrost pojemności.
- Dodaj przykładowy prompt jako element wypełniający część kontenera.

**Embeddings**

- Utwórz kartę z wykresem punktowym.
- Na wykresie pokaż kilka punktów reprezentujących zdania.
- Podobne znaczeniowo zdania umieść blisko siebie.
- Każdy punkt ma mieć podpis.
- Przy kliknięciu punktu wyświetl pełne zdanie.
- Obok wykresu pokaż przykład wektora numerycznego w ciemnym bloku przypominającym terminal.
- Podpisz wizualizację `Semantic Vector Space`.
- Wyraźnie zaznacz, że dwuwymiarowy wykres jest uproszczoną ilustracją embeddingów.

---

## ROZDZIAŁ 2. ARCHITEKTURA

### 2.1. Transformer

**Główny komponent: pionowy diagram architektury.**

W białej karcie umieść pięć prostokątów jeden pod drugim:

1. Input Embedding.
2. Positional Encoding, jeśli dotyczy opisywanej architektury.
3. Multi-Head Attention.
4. Feed Forward Network.
5. Output.

Każdy prostokąt:
- szerokość około 80% dostępnej przestrzeni;
- wyśrodkowany;
- jasnoszare tło;
- cienkie szare obramowanie;
- nazwa pogrubiona;
- opis mniejszą czcionką.

Pomiędzy prostokątami umieść pionowe strzałki w dół.

Element `Multi-Head Attention` wyróżnij niebieskim tłem i niebieskim obramowaniem.

**Interakcja:**
- kliknięcie komponentu rozwija opis poniżej diagramu;
- rozwinięcie powinno zawierać funkcję danego komponentu;
- aktywny komponent ma niebieskie obramowanie.

### 2.2. Attention Mechanism

**Główny komponent: wizualizacja zależności między słowami.**

Utwórz kartę z przykładowym zdaniem.

Słowa powinny być wyświetlone jako osobne elementy tekstowe.

Wyróżnij wybrane słowa niebieskim tłem.

Poniżej zdania umieść macierz uwagi.

Macierz ma mieć wiersze i kolumny odpowiadające słowom.

Poszczególne komórki powinny mieć różną intensywność niebieskiego koloru.

Pod macierzą dodaj legendę:
- jasny kolor – słabsza zależność;
- ciemny kolor – silniejsza zależność.

Po najechaniu na komórkę wyświetl informację o odpowiadających jej słowach.

Wartości macierzy muszą być oznaczone jako demonstracyjne, a nie rzeczywiste wagi modelu.

### 2.3. Mixture of Experts (MoE)

**Główny komponent: diagram Router i Experts.**

Na górze karty umieść prostokąt:
`INPUT TOKEN`.

Pod nim strzałka w dół.

Następnie duży niebieski prostokąt:
`ROUTER`.

Pod Routerem umieść trzy osobne karty obok siebie:
- Expert 1;
- Expert 2;
- Expert 3.

Każda karta powinna zawierać ikonę małej sieci neuronowej lub symbol procesora.

Domyślnie:
- Expert 1 – szary;
- Expert 2 – zielony;
- Expert 3 – szary.

Z Expert 2 poprowadź wyraźne zielone połączenie.

Pod ekspertami umieść strzałki prowadzące do prostokąta `OUTPUT`.

Dodaj przycisk `Simulate Routing`.

Po kliknięciu:
- podświetl wybranych ekspertów;
- zmień aktywne połączenia na zielone;
- wykonaj subtelną animację przepływu;
- pokaż informację, którzy eksperci zostali aktywowani.

Dodaj przycisk `Reset`.

Nie przypisuj ekspertom arbitralnych specjalizacji.

### 2.4. Pozostałe pojęcia architektury

**Context Window**, jeśli występuje w tym rozdziale:
- zastosuj karty pojemności;
- pod nimi pasek zapełnienia;
- na pasku umieść segmenty reprezentujące tekst wejściowy, historię rozmowy i pozostały kontekst.

**Embeddings**:
- zastosuj wykres punktowy;
- pokaż wektory w osobnym ciemnym bloku;
- umożliwiaj wybór punktu i wyświetlanie jego opisu.

---

## ROZDZIAŁ 3. TRENING

### 3.1. Pre-training

**Główny komponent: pionowa oś czasu.**

Umieść w białej karcie sześć kolejnych etapów:

1. Training Data.
2. Tokenization.
3. Model Training.
4. Loss Calculation.
5. Optimization.
6. Trained Model.

Każdy etap powinien składać się z:
- numeru w małym niebieskim kwadracie;
- nazwy etapu;
- krótkiego opisu;
- ikony po prawej stronie.

Etapy połącz pionową linią.

Ostatni etap wyróżnij zielonym tłem.

Dodaj przycisk `Play Training Process`.

Po kliknięciu kolejne etapy powinny podświetlać się jeden po drugim.

### 3.2. Fine-tuning

**Główny komponent: porównanie Before / After.**

Dwie karty obok siebie.

Lewa:
- nazwa `BASE MODEL`;
- szare tło;
- ikona modelu AI;
- opis ogólnych możliwości.

Prawa:
- nazwa `FINE-TUNED MODEL`;
- delikatne niebieskie tło;
- ikona modelu AI;
- opis specjalizacji.

Pomiędzy kartami umieść strzałkę z podpisem `FINE-TUNING`.

Pod kartami pokaż przykład:

General LLM → Fine-tuning → Telecom-specific Model.

### 3.3. RLHF

**Główny komponent: pętla informacji zwrotnej.**

Na górze umieść kartę `MODEL OUTPUT`.

Pod nią dwie karty:

- Answer A – zielona ramka, podpis `Preferred`.
- Answer B – czerwona ramka, podpis `Rejected`.

Następnie strzałka prowadząca do karty `HUMAN FEEDBACK`.

Pod nią umieść `MODEL OPTIMIZATION`.

Z tego elementu poprowadź zakrzywioną strzałkę powrotną do modelu.

Wizualizacja ma jasno przedstawiać pętlę uczenia na podstawie preferencji.

Kliknięcie odpowiedzi powinno wyświetlać jej przykładową ocenę i uzasadnienie.

### 3.4. Distillation

**Główny komponent: Teacher vs Student.**

Dwie karty obok siebie.

Teacher:
- większa karta;
- ciemnogranatowe tło;
- biały tekst;
- duży symbol modelu;
- podpis `LARGE MODEL`.

Student:
- mniejsza wizualnie karta;
- ciemnozielone tło;
- biały tekst;
- symbol modelu;
- podpis `SMALLER MODEL`.

Między kartami umieść strzałkę z podpisem `KNOWLEDGE DISTILLATION`.

Pod nimi trzy paski porównujące:
- Model Size;
- Computational Requirements;
- Task Performance.

Wizualizacja ma wyjaśniać kompromis pomiędzy wielkością i wydajnością, a nie sugerować identyczną jakość obu modeli.

---

## ROZDZIAŁ 4. INFERENCE

### 4.1. Inference

**Główny komponent: Training vs Inference.**

Dwie karty obok siebie.

Pierwsza karta:
- nagłówek TRAINING;
- ikona graduation-cap;
- ciemnogranatowe tło;
- schemat Data → Training → Parameter Updates.

Druga karta:
- nagłówek INFERENCE;
- ikona play-circle;
- ciemnozielone tło;
- schemat Prompt → Processing → Response.

### 4.2. Temperature

**Główny komponent: interaktywny suwak.**

Utwórz białą kartę.

Na górze:
- napis `TEMPERATURE`;
- po prawej aktualna wartość, np. `0.7`.

Pod spodem poziomy suwak od 0 do 2.

Pod suwakiem trzy opisy:
- 0.0 – Low;
- 1.0 – Medium;
- 2.0 – High.

Po zmianie suwaka aktualizuj:
- wyświetlaną wartość;
- opis zachowania;
- przykładowe zastosowanie.

Przykład:
- niska wartość – ekstrakcja danych;
- średnia – podsumowania;
- wysoka – kreatywne propozycje.

Panel pod suwakiem powinien zmieniać opis dynamicznie.

Dodaj informację, że jest to symulacja, jeżeli nie jest połączona z rzeczywistym modelem.

### 4.3. Hallucination

**Główny komponent: dwie karty porównawcze.**

Lewa karta:
- zielona ramka;
- ikona check-circle;
- nagłówek `GROUNDED ANSWER`;
- przykład poprawnej odpowiedzi;
- podpis źródła.

Prawa karta:
- czerwona ramka;
- ikona alert-triangle;
- nagłówek `HALLUCINATED ANSWER`;
- przykład błędnej odpowiedzi;
- podpis `Source not verified`.

Pod kartami umieść krótkie wyjaśnienie różnicy.

### 4.4. Quantization

**Główny komponent: cztery karty porównawcze.**

Karty:
- FP32;
- FP16;
- INT8;
- INT4.

Każda karta zawiera:
- dużą nazwę formatu;
- liczbę bitów;
- pasek reprezentujący rozmiar;
- opis konsekwencji dla pamięci i precyzji.

Paski mają mieć wspólną skalę bitową.

Niższa liczba bitów oznacza krótszy pasek.

Pod kartami dodaj blok `Trade-off`, wyjaśniający zależność pomiędzy precyzją i wymaganiami pamięciowymi.

---

## ROZDZIAŁ 5. AI W PROCESACH BIZNESOWYCH

### 5.1. LLM

**Główny komponent: diagram centralnego węzła.**

Na środku umieść duży ciemnogranatowy prostokąt:
`LLM`.

Wokół niego cztery mniejsze białe karty:
- CRM;
- Billing;
- SAP;
- Knowledge Base.

Połącz je liniami z centralnym LLM.

Linie powinny być przerywane, aby symbolizować konieczność integracji.

Kliknięcie karty systemu wyświetla objaśnienie sposobu połączenia.

Pod diagramem dodaj wyróżniony komunikat:

`LLM does not automatically have access to enterprise systems.`

### 5.2. RAG

**Główny komponent: szczegółowy diagram przepływu.**

Utwórz dużą białą kartę.

W jej wnętrzu umieść sześć poziomych etapów jeden pod drugim:

1. User Query.
2. Embedding.
3. Retrieval.
4. Context Assembly.
5. LLM Generation.
6. Final Answer.

Każdy etap:
- mały niebieski kwadrat z numerem;
- pogrubiona nazwa;
- opis poniżej;
- ikona po prawej stronie.

Etapy połącz strzałkami.

Z lewej strony diagramu umieść dodatkową kartę:
`KNOWLEDGE BASE`.

Połącz ją linią z etapem Retrieval.

Dodaj przyciski:
- Play Process;
- Next Step;
- Reset.

Po kliknięciu Play:
- podświetlaj kolejno etapy;
- animuj przepływ niebieskiego punktu wzdłuż strzałek;
- po zakończeniu pokaż zielony blok Final Answer.

Kliknięcie konkretnego etapu ma rozwijać dodatkowe wyjaśnienie.

### 5.3. Tool Calling

**Główny komponent: diagram integracji systemowej.**

Na górze:
ciemnogranatowa karta `LLM`.

Pod nią:
strzałka z podpisem `Function Call`.

Następnie:
niebieska karta `API / TOOL LAYER`.

Pod nią trzy mniejsze karty:
- get_customer_data;
- check_invoice;
- update_address.

Na dole:
zielona karta `CRM SYSTEM`.

Pomiędzy Tool Layer i CRM pokaż dwukierunkowe strzałki.

Pod diagramem umieść przykładowy przebieg:
1. Model rozpoznaje potrzebę pobrania danych.
2. Wybiera odpowiednią funkcję.
3. System wykonuje operację.
4. Wynik wraca do modelu.
5. Model przygotowuje odpowiedź.

### 5.4. AI Agent

**Główny komponent: porównanie trzech modeli działania.**

Utwórz trzy karty w jednym rzędzie:

CHATBOT:
- ikona message-square;
- podpis `Responds`;
- opis odpowiadania na pytania.

AI AGENT:
- ikona bot;
- niebieskie obramowanie;
- podpis `Acts`;
- opis wykonywania zadań.

MULTI-AGENT:
- ikona network;
- podpis `Collaborates`;
- opis współpracy wielu agentów.

Pod kartami umieść większy diagram agenta.

W środku:
`AI AGENT`.

Wokół:
- LLM;
- Memory;
- Tools;
- Planning;
- Execution;
- Feedback.

Każdy element połącz z centralnym agentem.

Kliknięcie elementu pokazuje jego funkcję.

### 5.5. Orchestration

**Główny komponent: flowchart.**

Przedstaw proces w następującej kolejności:

Receive Task → Analyze Request → Select Agent → Execute Tool → Validate Result.

Następnie umieść romb decyzyjny:

`Result valid?`

Dwie gałęzie:
- YES – zielona strzałka do Complete Task;
- NO – pomarańczowa strzałka do Retry / Escalate.

Zastosuj prostokąty dla działań i romb dla decyzji.

Każdy element musi być czytelny i oddzielony od pozostałych.

### 5.6. Human-in-the-loop

**Główny komponent: workflow akceptacji.**

Utwórz poziomy proces:

AI Analysis → Recommendation → Human Approval → Execution.

Element Human Approval powinien:
- mieć pomarańczowe tło;
- posiadać ikonę user-check;
- być wizualnie większy od pozostałych etapów.

Pod nim dwie gałęzie:

APPROVED:
- zielona karta;
- przejście do Execution.

REJECTED:
- czerwona lub pomarańczowa karta;
- powrót do analizy lub przekazanie do pracownika.

Dodaj przykład biznesowy dotyczący akceptacji reklamacji.

### 5.7. Guardrails

**Główny komponent: cztery karty bezpieczeństwa.**

Utwórz siatkę 2 × 2.

Karta 1:
- ikona shield-check;
- tytuł Access Control;
- opis ograniczeń uprawnień.

Karta 2:
- ikona lock;
- tytuł Data Protection;
- opis ochrony danych.

Karta 3:
- ikona ban;
- tytuł Action Restrictions;
- opis zakazanych operacji.

Karta 4:
- ikona clipboard-check;
- tytuł Validation;
- opis walidacji odpowiedzi i operacji.

Każda karta ma mieć białe tło, szare obramowanie i ikonę w kolorze zielonym lub niebieskim.

---

## ROZDZIAŁ 6. POMIAR JAKOŚCI AI

### 6.1. Accuracy

**Główny komponent: wzór i wynik w osobnej karcie.**

Na górze karty:
mały podpis `ACCURACY FORMULA`.

W środku:
duży wzór matematyczny.

Pod wzorem:
dwa mniejsze pola:
- Correct Predictions;
- Total Predictions.

Na dole:
duża liczba procentowa, np. `90%`.

Wynik ma być wyśrodkowany i zielony.

### 6.2. Precision i Recall

**Główny komponent: macierz pomyłek 2 × 2.**

Utwórz tabelę z nagłówkami:

- Actual Positive;
- Actual Negative;
- Predicted Positive;
- Predicted Negative.

Macierz:

| | Predicted Positive | Predicted Negative |
|---|---|---|
| Actual Positive | TP | FN |
| Actual Negative | FP | TN |

Każda komórka musi być osobnym prostokątem.

TP i TN:
- jasnozielone tło;
- zielona liczba;
- oznaczenie poprawnego wyniku.

FP i FN:
- jasnoczerwone tło;
- czerwona liczba;
- oznaczenie błędu.

W każdej komórce pokaż skrót i wartość liczbową.

Pod macierzą umieść dwie karty:

PRECISION:
- duża wartość procentowa;
- wzór;
- krótki opis.

RECALL:
- duża wartość procentowa;
- wzór;
- krótki opis.

**Interakcja:**
- możliwość edycji TP, TN, FP i FN;
- automatyczne przeliczanie Precision;
- automatyczne przeliczanie Recall;
- automatyczne odświeżanie wartości w kartach.

### 6.3. F1-score

Utwórz dużą kartę z nagłówkiem `F1-SCORE`.

W środku:
- wzór matematyczny;
- dwa pola wejściowe Precision i Recall;
- duży wynik F1;
- krótki opis znaczenia wyniku.

Wartości mają być edytowalne.

Wynik musi zmieniać się natychmiast po zmianie wartości wejściowych.

### 6.4. Latency i Throughput

Utwórz dwie duże karty obok siebie.

LATENCY:
- ikona zegara;
- duża liczba;
- jednostka ms lub s;
- podpis Response Time.

THROUGHPUT:
- ikona activity;
- duża liczba;
- jednostka requests/second lub inna zgodna z podręcznikiem;
- podpis Processing Capacity.

Pod kartami dodaj wykres porównujący zachowanie systemu przy rosnącym obciążeniu.

### 6.5. Cost per Task

Utwórz dużą kartę z nagłówkiem `COST PER TASK`.

Po lewej stronie umieść wykres kołowy lub poziome paski kosztowe.

Po prawej stronie listę:
- Input Tokens;
- Output Tokens;
- Infrastructure;
- Human Review;
- Other Costs.

Na dole umieść:
- koszt jednego zadania;
- liczbę zadań miesięcznie;
- całkowity koszt miesięczny.

Dodaj pole do zmiany liczby zadań.

Wszystkie wartości mają przeliczać się dynamicznie.

### 6.6. Evals

Utwórz dashboard z sześcioma kartami metryk.

Karty:
- Accuracy;
- Success Rate;
- Hallucination Rate;
- Average Latency;
- Cost per Task;
- Evaluated Cases.

Każda karta:
- nazwa metryki;
- duża wartość;
- jednostka;
- krótki opis.

Pod kartami dodaj wykres liniowy trendu jakości w czasie.

Dane oznacz jako demonstracyjne, jeśli nie pochodzą z rzeczywistego systemu.

---

## ROZDZIAŁ 7. CHECKLISTA POJĘĆ

**Główny komponent: interaktywny panel postępu.**

Na górze utwórz kartę `LEARNING PROGRESS`.

W karcie:
- duża liczba ukończonych zagadnień;
- liczba wszystkich zagadnień;
- procent postępu;
- poziomy pasek postępu.

Pod nią przedstaw wszystkie pojęcia pogrupowane według rozdziałów.

Każde pojęcie ma być osobnym wierszem zawierającym:
- checkbox po lewej;
- numer;
- nazwę pojęcia;
- link `Open topic` po prawej.

Po zaznaczeniu checkboxa:
- wiersz staje się delikatnie zielony;
- nazwa pojęcia może zostać przekreślona;
- licznik ukończonych zagadnień się aktualizuje;
- pasek postępu się wydłuża.

Zapisuj postęp w localStorage.

Po odświeżeniu strony wszystkie zaznaczenia muszą pozostać.

Dodaj przycisk `Reset Progress`, wymagający potwierdzenia.

Nie wpisuj na sztywno liczby zagadnień. Zbuduj checklistę z rzeczywistych danych podręcznika.

---

## ROZDZIAŁ 8. STUDIUM PRZYPADKU I KOMPETENCJE BIZNESOWE

### 8.1. Studium przypadku

**Główny komponent: duży diagram end-to-end.**

Na górze diagramu:
`CUSTOMER REQUEST`.

Pod nim:
`LLM`.

Następnie dwie karty obok siebie:
- RAG;
- Tool Calling.

Pod nimi:
`ORCHESTRATION / AI AGENT`.

Następnie:
`HUMAN-IN-THE-LOOP`.

Na dole:
`FINAL RESOLUTION`.

Każdy komponent powinien być osobnym prostokątem.

Połącz wszystkie elementy strzałkami.

Kolory:
- Customer Request – szary;
- LLM – granatowy;
- RAG i Tool Calling – niebieski;
- Orchestration – niebieski;
- Human-in-the-loop – pomarańczowy;
- Final Resolution – zielony.

**Interakcja:**

Po kliknięciu elementu otwórz panel szczegółowy z:
- rolą komponentu;
- wejściem;
- wyjściem;
- wykorzystywanymi technologiami;
- ryzykami;
- powiązanymi zagadnieniami z podręcznika.

Dodaj przycisk `Play Full Process`.

Po kliknięciu animuj cały proces od Customer Request do Final Resolution.

### 8.2. Pytania projektowe

Każdą kategorię przedstaw jako osobną rozwijaną kartę.

Karta zawiera:
- ikonę;
- nazwę kategorii;
- krótki opis;
- strzałkę po prawej stronie.

Po kliknięciu rozwija pełną listę pytań z podręcznika.

### 8.3. Technology-to-Business Matrix

Przedstaw dane jako tabelę.

Kolumny:
- Technology;
- Technical Impact;
- Business Impact;
- Risks.

Jeżeli podręcznik nie zawiera wszystkich tych informacji, nie wymyślaj ich. Wykorzystaj wyłącznie informacje uzasadnione treścią.

Dodaj filtrowanie według kategorii, jeżeli ma to sens.

### 8.4. Competency Map

Przedstaw wszystkie obszary wiedzy w postaci kart.

Każda karta:
- numer rozdziału;
- ikona;
- tytuł;
- jednozdaniowy opis;
- przycisk przejścia do rozdziału.

---

# 4. ZACHOWANIE WSPÓLNE DLA WSZYSTKICH ROZDZIAŁÓW

Każdy rozdział musi mieć:
- duży nagłówek;
- opis wprowadzający;
- spis zagadnień;
- kompletne definicje;
- odpowiednie wizualizacje;
- przykłady;
- powiązane pojęcia;
- przycisk poprzedniego i następnego zagadnienia.

Każde zagadnienie musi mieć swój unikalny identyfikator HTML.

Wszystkie wizualizacje muszą być dopasowane do konkretnego zagadnienia. Nie kopiuj tego samego układu kart do każdego podrozdziału.

---

# 5. STANDARD INTERAKCJI

Wszystkie przyciski, suwaki, przełączniki, checkboxy, wykresy i rozwijane elementy muszą działać.

Wymagane:
- nawigacja między rozdziałami;
- płynne przewijanie;
- aktywne podświetlanie bieżącego zagadnienia;
- rozwijane definicje;
- interaktywne diagramy;
- animacje przepływu;
- kalkulatory;
- wyszukiwarka;
- checklista;
- zapis postępu;
- przełącznik jasnego i ciemnego motywu;
- responsywne menu mobilne.

Jeżeli jakiś element jest wyłącznie ilustracyjny, oznacz go jako symulację.

Nie twórz pozornie działających kontrolek.

---

# 6. KONTROLA JAKOŚCI I KOMPLETNOŚCI

Po zakończeniu implementacji przeprowadź audyt całego projektu.

### Audyt treści

- Czy wszystkie rozdziały z `podrecznik.md` zostały przedstawione?
- Czy wszystkie podrozdziały mają odpowiednie sekcje?
- Czy żadna definicja nie została pominięta?
- Czy wszystkie wzory są poprawne?
- Czy przykłady zachowują sens oryginalnego materiału?

### Audyt wizualny

- Czy tokeny są oddzielnymi ramkami?
- Czy parametry są przedstawione paskami?
- Czy architektura Transformer ma diagram?
- Czy MoE pokazuje Router i ekspertów?
- Czy RAG ma kompletny przepływ?
- Czy Precision i Recall mają macierz pomyłek?
- Czy studium przypadku ma diagram end-to-end?
- Czy wszystkie wizualizacje są czytelne?
- Czy nie powstała ściana tekstu?

### Audyt funkcjonalny

- Czy każdy przycisk działa?
- Czy wszystkie suwaki aktualizują wyniki?
- Czy kalkulatory prawidłowo liczą?
- Czy checklista zapisuje postęp?
- Czy wyszukiwarka działa?
- Czy nawigacja prowadzi do właściwych miejsc?
- Czy diagramy są responsywne?

### Audyt techniczny

- Czy nie ma błędów JavaScript?
- Czy nie ma błędów konsoli?
- Czy nie ma nieistniejących odnośników?
- Czy strona działa na urządzeniach mobilnych?
- Czy dane przykładowe są odpowiednio oznaczone?

---

# 7. KOŃCOWE POLECENIE

Nie kończ pracy na stworzeniu projektu, makiety ani pierwszego rozdziału.

Nie przygotowuj wyłącznie demonstracyjnego fragmentu strony.

Nie zastępuj rzeczywistej implementacji opisem tego, co należałoby zrobić.

Przeczytaj cały `podrecznik.md`, zaprojektuj i zaimplementuj kompletną stronę ze wszystkimi rozdziałami i zagadnieniami.

Najwyższy priorytet mają:

1. Kompletność merytoryczna.
2. Dokładność wizualizacji.
3. Interaktywność.
4. Czytelność.
5. Profesjonalny design.
6. Responsywność.
7. Poprawność techniczna.

**Oczekiwany rezultat: kompletny, dopracowany wizualnie i funkcjonalnie interaktywny podręcznik AI, w którym każde zagadnienie jest przedstawione w sposób właściwy dla jego natury technicznej – dokładnie, obrazowo i z możliwością samodzielnego eksplorowania mechanizmów działania.**