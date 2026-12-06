Poniższy materiał został opracowany jako kompletny podręcznik terminologii i architektury sztucznej inteligencji. Zachowuje pierwotny układ ośmiu rozdziałów, kolejność zagadnień i wszystkie 32 pojęcia. Język został ujednolicony, definicje doprecyzowane, a przykłady osadzone w realiach przedsiębiorstw, telekomunikacji i zarządzania produktami AI.

# **PODRĘCZNIK AI**

## **Od fundamentów modeli językowych do projektowania i wdrażania rozwiązań AI w biznesie**

Kompendium wiedzy • Poziom podstawowy – zaawansowany biznesowy • 8 rozdziałów • 32 kluczowe pojęcia

# **Wprowadzenie**

Rozwój kompetencji w obszarze sztucznej inteligencji wymaga zrozumienia kilku wzajemnie powiązanych warstw technologicznych i biznesowych.

Podstawowa znajomość terminologii AI nie wymaga umiejętności trenowania sieci neuronowych ani programowania modeli. Wymaga natomiast rozumienia:

- Co dzieje się pomiędzy przesłaniem promptu a otrzymaniem odpowiedzi?
- Jak zbudowane są współczesne modele językowe?
- W jaki sposób modele są trenowane i optymalizowane?
- Jak AI współpracuje z zewnętrznymi systemami i bazami danych?
- Jak projektuje się agentów AI i automatyzuje procesy biznesowe?
- Jak mierzy się jakość, wydajność, bezpieczeństwo i opłacalność rozwiązań AI?

Podręcznik prowadzi od fundamentalnych zagadnień technicznych do projektowania rozwiązań AI w przedsiębiorstwach.

# **1. Fundamenty – jak właściwie działa model AI?**

Pierwszy poziom wiedzy obejmuje sposób reprezentowania i przetwarzania informacji przez modele językowe.

To właśnie na tym poziomie pojawiają się pojęcia takie jak tokeny, parametry, aktywne parametry czy okno kontekstowe.

## **1.1. Token**

Fundament

Token to podstawowa jednostka informacji, na którą model językowy dzieli tekst przed jego przetworzeniem.

Token nie jest tym samym co słowo ani pojedynczy znak.

Przykładowe zdanie:

„Automatyzacja procesów biznesowych wykorzystuje sztuczną inteligencję”.

Może zostać podzielone na kilkanaście tokenów. Niektóre tokeny będą odpowiadały całym słowom, inne fragmentom wyrazów, a jeszcze inne znakom interpunkcyjnym.

**Przykładowa tokenizacja:**

TEKST WEJŚCIOWY

Automatyzacja procesów biznesowych wykorzystuje sztuczną inteligencję.

PRZYKŁADOWY PODZIAŁ

Automaty

zacja

procesów

biznes

owych

wykorzystuje

sztuczną

inteligencję

.

Ilustracja poglądowa. Rzeczywisty podział zależy od tokenizera konkretnego modelu.

**Dlaczego tokeny są ważne?**

- Modele językowe przetwarzają tekst jako sekwencje tokenów.
- Koszty korzystania z API często naliczane są na podstawie liczby tokenów wejściowych i wyjściowych.
- Limity kontekstu określa się w tokenach.
- Szybkość generowania odpowiedzi mierzy się w tokenach na sekundę.

**Najważniejsze pojęcia:**

| Termin                  | Znaczenie                               |
| ----------------------- | --------------------------------------- |
| Input tokens            | Tokeny przesłane do modelu              |
| Output tokens           | Tokeny wygenerowane przez model         |
| Tokens per second (TPS) | Liczba generowanych tokenów na sekundę  |
| Tokenization            | Proces dzielenia tekstu na tokeny       |
| Tokenizer               | Mechanizm odpowiedzialny za tokenizację |

## **1.2. Parameters – parametry modelu**

Bardzo ważne

Parametry to wartości liczbowe, przede wszystkim wagi i biasy, których model uczy się podczas treningu.

Określają one sposób przetwarzania informacji przez sieć neuronową.

Model można wyobrazić sobie jako ogromną sieć połączonych ze sobą jednostek obliczeniowych. Poszczególne połączenia mają przypisane wartości liczbowe, które wpływają na wynik przetwarzania informacji.

Kiedy pojawiają się oznaczenia:

- **7B** – 7 miliardów parametrów.
- **70B** – 70 miliardów parametrów.
- **400B** – 400 miliardów parametrów.
- **1.1T** – 1,1 biliona parametrów.

Oznaczają one skalę wyuczonych parametrów modelu.

**Porównanie wielkości:**

**7B**

7 mld.

**70B**

70 mld.

**400B**

400 mld.

**1.1T**

1100 mld.

Porównanie liczby parametrów. Wizualizacja nie przedstawia jakości ani szybkości modeli.

**Czy więcej parametrów oznacza lepszy model?**

Nie.

Większa liczba parametrów może zwiększać potencjalną pojemność modelu, ale nie gwarantuje lepszych wyników.

Na jakość wpływają również:

- jakość i różnorodność danych treningowych;
- architektura modelu;
- metody treningu;
- dostrajanie modelu;
- dostępna moc obliczeniowa;
- sposób wykorzystania modelu.

Duży model może być droższy i wolniejszy od mniejszego, który został lepiej zoptymalizowany pod konkretne zadanie.

## **1.3. Active Parameters – aktywne parametry**

Ważne przy MoE

Aktywne parametry to parametry wykorzystywane podczas przetwarzania konkretnego tokenu.

Pojęcie to jest szczególnie istotne w architekturze Mixture of Experts (MoE).

W przypadku modelu o architekturze MoE:

- Total parameters – całkowita liczba parametrów.
- Active parameters – parametry aktywowane podczas przetwarzania tokenu.

Przykładowo model może posiadać 1,1 biliona parametrów łącznie, ale aktywować około 55 miliardów parametrów dla pojedynczego tokenu.

Oznacza to, że nie wszystkie części sieci muszą uczestniczyć w każdym obliczeniu.

**Analogia biznesowa**

Wyobraźmy sobie przedsiębiorstwo zatrudniające 1100 specjalistów.

Przy realizacji konkretnego zadania angażowanych jest jedynie 55 osób posiadających odpowiednie kompetencje.

Pozostałe zasoby istnieją w organizacji, ale nie muszą uczestniczyć w każdej operacji.

Podobnie działa mechanizm aktywowania wybranych ekspertów w architekturze MoE.

**Najważniejsze różnice:**

| Pojęcie           | Znaczenie                                         |
| ----------------- | ------------------------------------------------- |
| Total parameters  | Całkowita liczba parametrów modelu                |
| Active parameters | Parametry aktywowane dla danego tokenu            |
| Model size        | Rozmiar modelu w pamięci, np. GB                  |
| Compute           | Zasoby obliczeniowe potrzebne do działania modelu |

Warto pamiętać, że liczba aktywnych parametrów nie określa całkowitego zapotrzebowania modelu na pamięć. Parametry nieaktywne również muszą być przechowywane lub odpowiednio udostępniane.

# **2. Architektura – z czego zbudowany jest model?**

Na tym poziomie pojawiają się pojęcia szczególnie istotne w rozmowach z AI Engineers i AI Architects.

Zrozumienie architektury pozwala wyjaśnić, dlaczego poszczególne modele różnią się sposobem przetwarzania informacji, szybkością i zapotrzebowaniem na zasoby.

## **2.1. Transformer**

Fundamentalne pojęcie

Transformer to architektura sieci neuronowej stanowiąca podstawę większości współczesnych dużych modeli językowych.

Została przedstawiona w publikacji naukowej *Attention Is All You Need* z 2017 roku.

Najważniejszym elementem architektury jest mechanizm Attention.

Wcześniejsze architektury sekwencyjne miały większe ograniczenia w efektywnym przetwarzaniu zależności między odległymi fragmentami tekstu.

Transformer umożliwił bardziej efektywne analizowanie relacji pomiędzy różnymi elementami wejściowych danych.

**Przykład:**

„Jan powiedział Markowi, że jego samochód jest uszkodzony”.

Do kogo należy samochód?

Model musi przeanalizować relacje pomiędzy poszczególnymi słowami oraz wykorzystać kontekst wypowiedzi.

Mechanizm Transformer umożliwia modelowanie takich zależności.

**Dlaczego to ważne?**

Architektura Transformer pozwoliła rozwijać modele, które mogą przetwarzać duże ilości tekstu i rozpoznawać złożone zależności semantyczne.

## **2.2. Attention Mechanism**

Attention to mechanizm pozwalający modelowi określać, które elementy kontekstu są istotne podczas przetwarzania danego tokenu.

Przykład:

„Nie podoba mi się nowy system CRM, ponieważ jest bardzo wolny”.

Podczas interpretowania słowa „wolny” model powinien uwzględnić wcześniejsze fragmenty zdania, aby rozpoznać, że chodzi o wydajność systemu, a nie tempo poruszania się.

To właśnie podstawowa idea mechanizmu Attention.

**Najważniejsze odmiany i powiązane pojęcia:**

- **Self-Attention** – mechanizm analizowania zależności pomiędzy elementami tej samej sekwencji.
- **Multi-Head Attention** – równoległe analizowanie różnych typów zależności za pomocą wielu głów Attention.
- **Cross-Attention** – mechanizm umożliwiający uwzględnianie informacji z innej sekwencji lub źródła.
- **KV Cache** – przechowywanie wcześniej obliczonych reprezentacji Key i Value, aby ograniczyć powtarzanie obliczeń podczas generowania kolejnych tokenów.

KV Cache jest szczególnie ważny podczas generowania długich odpowiedzi, ponieważ może znacząco ograniczyć czas potrzebny na kolejne obliczenia.

## **2.3. MoE – Mixture of Experts**

Ważne przy porównywaniu modeli

Mixture of Experts to architektura, w której model składa się z wielu wyspecjalizowanych części, nazywanych ekspertami.

Mechanizm Router decyduje, którzy eksperci zostaną wykorzystani podczas przetwarzania danego tokenu.

**Jak działa MoE?**

**Input token**

Token wejściowy

**Router**

Wybór odpowiednich ekspertów

**Expert 1**

Nieaktywny

**Expert 2**

Aktywny

**Expert 3**

Nieaktywny

**Output**

Wynik przetwarzania

Uproszczony schemat działania. Rzeczywiste modele mogą aktywować wielu ekspertów w różnych warstwach sieci.

**Najważniejsze pojęcia:**

| Termin        | Znaczenie                                                     |
| ------------- | ------------------------------------------------------------- |
| Expert        | Wyspecjalizowana część sieci neuronowej                       |
| Router        | Wybiera ekspertów do przetwarzania danych                     |
| Gating        | Mechanizm określający udział poszczególnych ekspertów         |
| Top-k routing | Wybór określonej liczby ekspertów                             |
| Dense model   | Model wykorzystujący zasadniczo całą sieć przy każdym tokenie |
| Sparse model  | Model aktywujący tylko część dostępnych parametrów            |

**Dlaczego MoE jest istotne?**

MoE pozwala zwiększać całkowitą pojemność modelu bez proporcjonalnego zwiększania liczby parametrów aktywnych przy każdym tokenie.

Może to poprawić efektywność obliczeniową w porównaniu z modelem Dense o podobnej całkowitej liczbie parametrów.

Nie oznacza jednak, że każdy model MoE automatycznie będzie szybszy lub tańszy.

## **2.4. Context Window – okno kontekstowe**

Context Window to maksymalna liczba tokenów, które model może uwzględnić w ramach pojedynczego kontekstu.

Przykładowe wartości:

- 8K – około 8 tysięcy tokenów.
- 32K – około 32 tysięcy tokenów.
- 128K – około 128 tysięcy tokenów.
- 1M – około miliona tokenów.

**Przykład biznesowy**

Model otrzymuje do analizy:

- 200 stron dokumentacji;
- 30 umów;
- 15 raportów;
- historię rozmów z klientem.

Im większe okno kontekstowe, tym więcej materiału może potencjalnie zostać uwzględnione w jednym przebiegu.

**Ograniczenia:**

Duży Context Window nie gwarantuje równie dobrej analizy każdej informacji.

Istotne znaczenie mają również:

- jakość modelu;
- sposób organizacji kontekstu;
- pozycja informacji w kontekście;
- mechanizmy wyszukiwania;
- długość i złożoność materiału.

W praktyce zwiększenie okna kontekstowego może również zwiększyć koszty i zapotrzebowanie na pamięć.

## **2.5. Embeddings – reprezentacje wektorowe**

Kluczowe w AI biznesowym

Embedding to numeryczna reprezentacja danych w postaci wektora, która koduje cechy semantyczne tekstu lub innych danych.

Przykład:

- „Reklamacja faktury”.
- „Problem z rozliczeniem dokumentu”.
- „Nieprawidłowa kwota na fakturze”.

Wszystkie trzy wypowiedzi mają różną formę językową, ale zbliżone znaczenie.

Embeddingi umożliwiają przekształcenie ich w wektory liczbowe, które można porównywać pod kątem podobieństwa.

**Przykładowe zastosowania:**

- wyszukiwanie dokumentów;
- wyszukiwanie podobnych reklamacji;
- chatboty korzystające z firmowej wiedzy;
- systemy rekomendacyjne;
- RAG;
- semantyczna klasyfikacja zgłoszeń.

**Embedding a tradycyjne wyszukiwanie**

Tradycyjne wyszukiwanie może koncentrować się na dopasowaniu konkretnych słów.

Wyszukiwanie semantyczne pozwala odnajdywać treści na podstawie podobieństwa znaczeniowego, nawet gdy użyto innych sformułowań.

# **3. Trening – jak model staje się inteligentny?**

Trening to proces, w którym model uczy się rozpoznawać wzorce i zależności na podstawie danych.

W tej sekcji znajdują się cztery pojęcia wyjaśniające najważniejsze etapy i metody rozwijania modeli AI.

## **3.1. Pre-training**

Pre-training to początkowy, bardzo kosztowny etap treningu modelu.

Model otrzymuje ogromne ilości danych i uczy się statystycznych zależności w języku, kodzie oraz innych materiałach.

W typowym modelu językowym podstawowym zadaniem jest przewidywanie kolejnego tokenu.

**Przykład:**

„Warszawa jest stolicą…”

Model uczy się, że prawdopodobnym kolejnym tokenem jest „Polski”.

W rzeczywistości trening obejmuje znacznie bardziej skomplikowane zależności niż proste uzupełnianie zdań.

Podczas Pre-training model rozwija ogólne zdolności językowe, wiedzę o świecie i umiejętność rozpoznawania wzorców.

## **3.2. Fine-tuning**

Fine-tuning to dalsze dostrajanie wcześniej wytrenowanego modelu do określonych zadań lub zastosowań.

Przykładowo przedsiębiorstwo może potrzebować modelu, który:

- rozumie terminologię telekomunikacyjną;
- klasyfikuje reklamacje według określonego schematu;
- stosuje określony styl komunikacji;
- generuje odpowiedzi zgodne z procedurami;
- wykonuje specjalistyczne zadania branżowe.

Fine-tuning może poprawić wykonywanie konkretnych zadań.

**Fine-tuning a dostęp do danych**

Dostrajanie modelu nie jest tym samym co podłączenie go do firmowej bazy danych.

Jeżeli model ma odpowiadać na podstawie aktualnych informacji o kliencie, rachunku lub ofercie, potrzebny jest odpowiedni mechanizm dostępu do tych informacji, np. API lub RAG.

## **3.3. RLHF – Reinforcement Learning from Human Feedback**

RLHF oznacza uczenie przez wzmacnianie na podstawie informacji zwrotnej od ludzi.

Jest to jedna z metod dostrajania modeli, której celem jest poprawienie jakości i użyteczności generowanych odpowiedzi.

**Uproszczony przykład:**

1. Model generuje dwie odpowiedzi.
2. Człowiek ocenia, która odpowiedź jest lepsza.
3. System wykorzystuje zebrane preferencje do uczenia modelu.
4. Model jest dostrajany w kierunku odpowiedzi lepiej odpowiadających oczekiwaniom.

Celem może być zwiększenie:

- pomocności;
- zgodności z instrukcjami;
- czytelności;
- bezpieczeństwa;
- zgodności z preferencjami użytkowników.

RLHF jest jedną z metod post-training, a nie jedynym sposobem dostrajania modeli.

## **3.4. Distillation – destylacja modelu**

Ważne z perspektywy kosztów

Distillation to technika przenoszenia wiedzy lub zachowania większego modelu do mniejszego modelu.

Występują dwa podstawowe pojęcia:

- **Teacher Model** – większy model pełniący rolę nauczyciela.
- **Student Model** – mniejszy model uczący się na podstawie sygnałów pochodzących od nauczyciela.

**Jak działa destylacja?**

**Teacher Model**

Większy model o szerokich możliwościach

Sygnały treningowe, przykłady, rozkłady odpowiedzi

**Student Model**

Mniejszy model uczący się zachowania nauczyciela

**Niższy koszt i mniejsze wymagania obliczeniowe**

Przy zachowaniu odpowiedniej jakości w wybranych zadaniach

Efektem może być mniejszy i tańszy model, który dobrze radzi sobie z określonym zakresem zadań.

**Znaczenie biznesowe**

Nie każde zadanie wymaga korzystania z największego dostępnego modelu.

Przykładowo klasyfikacja prostych zgłoszeń klientów może być wykonywana przez mniejszy model, podczas gdy analiza skomplikowanej reklamacji może wymagać bardziej zaawansowanego modelu.

# **4. Inference – co dzieje się, gdy korzysta się z AI?**

Inference to etap, w którym wytrenowany model jest uruchamiany w celu wygenerowania odpowiedzi lub uzyskania określonego wyniku.

W odróżnieniu od treningu model nie uczy się tutaj standardowo nowych parametrów. Wykorzystuje wcześniej zdobytą wiedzę do realizacji zadania.

## **4.1. Inference**

Podstawowa różnica:

| Training                   | Inference                           |
| -------------------------- | ----------------------------------- |
| Proces uczenia modelu      | Proces korzystania z modelu         |
| Aktualizacja parametrów    | Wykorzystanie wyuczonych parametrów |
| Wysokie nakłady treningowe | Koszt wykonywania zapytań           |
| Przygotowanie modelu       | Generowanie wyników                 |

**Przykład:**

- Training: model uczy się na ogromnych zbiorach danych.
- Inference: użytkownik przesyła pytanie i otrzymuje odpowiedź.

Inference jest podstawowym procesem wykonywanym za każdym razem, gdy system korzysta z wytrenowanego modelu.

## **4.2. Temperature**

Temperature to parametr wpływający na rozkład prawdopodobieństwa wyboru kolejnych tokenów podczas generowania odpowiedzi.

W uproszczeniu:

- Niska temperatura – bardziej przewidywalne odpowiedzi.
- Wysoka temperatura – większa różnorodność generowania.

**Przykład 1 – zadanie precyzyjne**

Polecenie: „Podaj numer faktury z dokumentu”.

Wskazana jest większa przewidywalność i ograniczenie swobody generowania.

**Przykład 2 – zadanie kreatywne**

Polecenie: „Wymyśl 20 kreatywnych kampanii marketingowych”.

Można dopuścić większą różnorodność odpowiedzi.

Temperature nie jest bezpośrednim miernikiem inteligencji modelu ani jego dokładności.

## **4.3. Hallucination – halucynacje AI**

Istotne ryzyko biznesowe

Halucynacja AI to sytuacja, w której model generuje informację brzmiącą wiarygodnie, ale niezgodną z rzeczywistością lub niepopartą dostępnymi danymi.

**Przykład:**

Pytanie dotyczy konkretnego paragrafu ustawy.

Model przedstawia numer artykułu i treść przepisu, które w rzeczywistości nie istnieją.

Odpowiedź może być napisana profesjonalnym językiem i przedstawiona z dużą pewnością, mimo że jest błędna.

**Dlaczego to problem?**

W przedsiębiorstwach halucynacje mogą prowadzić do:

- nieprawidłowych decyzji finansowych;
- błędnych informacji przekazywanych klientom;
- niezgodności z regulacjami;
- nieprawidłowej interpretacji umów;
- nieautoryzowanych działań systemów AI.

Szczególne znaczenie ma to w finansach, prawie, billingach i obsłudze klienta.

Ograniczanie halucynacji wymaga m.in. odpowiedniego dostarczania danych, walidacji wyników, testowania i mechanizmów kontroli.

## **4.4. Quantization – kwantyzacja**

Quantization to proces zmniejszania precyzji numerycznej reprezentacji parametrów modelu.

Parametry mogą być przechowywane w różnych formatach liczbowych.

Przykładowo:

| Format | Liczba bitów |
| ------ | ------------ |
| FP32   | 32           |
| FP16   | 16           |
| INT8   | 8            |
| INT4   | 4            |

**Dlaczego stosuje się Quantization?**

- ograniczenie zużycia pamięci;
- zmniejszenie zapotrzebowania na zasoby sprzętowe;
- potencjalne przyspieszenie inference;
- obniżenie kosztów infrastruktury;
- możliwość uruchamiania modeli na mniej wydajnym sprzęcie.

**Kompromis**

Zmniejszenie precyzji może prowadzić do pogorszenia jakości wyników.

Dlatego dobór poziomu kwantyzacji powinien uwzględniać wymagania konkretnego zastosowania.

# **5. AI w procesach biznesowych – od modelu do rozwiązania**

Kluczowy rozdział biznesowy

Znajomość architektury Transformer jest przydatna, ale nie wystarczy do projektowania i wdrażania AI w przedsiębiorstwie.

W praktycznych projektach szczególnie ważne są zagadnienia takie jak RAG, orchestration, tool calling, AI agents i Human-in-the-loop.

To właśnie one odpowiadają za połączenie możliwości modeli językowych z rzeczywistymi procesami biznesowymi.

## **5.1. LLM – Large Language Model**

LLM to duży model językowy, który został wytrenowany na ogromnych zbiorach danych i potrafi analizować oraz generować tekst.

Przykłady rodzin modeli:

- GPT.
- Claude.
- Gemini.

LLM stanowi silnik przetwarzania języka, ale sam w sobie nie musi posiadać dostępu do systemów przedsiębiorstwa.

Przykładowo model nie musi automatycznie znać danych z:

- CRM;
- systemów billingowych;
- SAP;
- firmowych dokumentów;
- systemów operacyjnych.

Do korzystania z takich danych potrzebne są dodatkowe mechanizmy integracyjne.

## **5.2. RAG – Retrieval-Augmented Generation**

Bardzo ważne w przedsiębiorstwach

RAG to technika łącząca model językowy z zewnętrznym źródłem wiedzy.

Pozwala generować odpowiedzi na podstawie informacji wyszukanych poza samym modelem.

**Przykład biznesowy**

Klient pyta:

„Dlaczego naliczono mi dodatkową opłatę?”

Model sam z siebie nie zna historii rachunku konkretnego klienta ani aktualnych zasad jego oferty.

RAG umożliwia:

1. Wyszukanie odpowiednich informacji w zewnętrznej bazie wiedzy.
2. Pobranie dokumentów lub fragmentów zawierających potrzebne informacje.
3. Przekazanie znalezionego kontekstu do modelu.
4. Wygenerowanie odpowiedzi na podstawie dostarczonych danych.

**Schemat działania RAG:**

**User Query**

Pytanie użytkownika

**Retrieval**

Wyszukiwanie informacji w bazie wiedzy

**Retrieved Context**

Odpowiednie dokumenty i informacje

**LLM**

Analiza pytania i znalezionych informacji

**Generated Answer**

Odpowiedź dla użytkownika

**RAG a wykonywanie operacji**

RAG przede wszystkim dostarcza modelowi informacje.

Nie oznacza automatycznie, że model potrafi wykonać operację w CRM, zmienić dane klienta czy zlecić zwrot pieniędzy.

Do tego potrzebne są mechanizmy integracji, np. Tool Calling.

## **5.3. Tool Calling / Function Calling**

Tool Calling to mechanizm umożliwiający modelowi wywoływanie zewnętrznych funkcji, narzędzi i systemów.

Model może rozpoznać, że do wykonania zadania potrzebna jest operacja, której nie może przeprowadzić samodzielnie.

**Przykład biznesowy**

Klient chce zmienić adres korespondencyjny.

System może przeprowadzić następujący proces:

1. Model rozpoznaje intencję klienta.
2. Wywołuje funkcję `get_customer_data`.
3. Otrzymuje dane klienta.
4. Sprawdza wymagane informacje i uprawnienia.
5. Wywołuje funkcję `update_customer_address`.
6. Otrzymuje wynik operacji.
7. Informuje klienta o rezultacie.

**Przykładowy przepływ:**

**LLM**

Rozpoznaje potrzebę wykonania operacji

**Tool Call**

Wywołanie funkcji systemowej

**External System / API**

CRM, billing lub inny system

**Tool Result**

Wynik wykonanej operacji

**LLM Response**

Informacja zwrotna dla klienta

Model nie musi samodzielnie znać technicznego sposobu aktualizacji danych. Potrzebuje odpowiednio udostępnionej funkcji, właściwych uprawnień i mechanizmów walidacji.

## **5.4. AI Agent**

AI Agent to system wykorzystujący model AI do realizowania określonych celów, często poprzez wielokrotne wywoływanie narzędzi, analizowanie rezultatów i podejmowanie kolejnych kroków.

W przeciwieństwie do prostego chatbota agent może realizować wieloetapowe zadania.

**Podstawowe rozróżnienie:**

| Typ                | Charakterystyka                                                      |
| ------------------ | -------------------------------------------------------------------- |
| Chatbot            | Odpowiada na pytania                                                 |
| AI Agent           | Realizuje zadania, korzystając z narzędzi i podejmując kolejne kroki |
| Multi-agent system | Kilka agentów współpracuje przy realizacji zadania                   |

**Przykład – obsługa reklamacji**

**Orchestrator Agent**

Zarządzanie całym zadaniem

**Agent 1**

Analiza klienta

**Agent 2**

Analiza billing

**Agent 3**

Polityka reklamacji

**Agent 4**

Przygotowanie rozwiązania

**Final Result**

Propozycja rozwiązania sprawy klienta

**Ważne ograniczenie**

Większa liczba agentów nie oznacza automatycznie lepszego rezultatu.

Wieloagentowa architektura może zwiększyć:

- koszty;
- opóźnienia;
- złożoność integracji;
- ryzyko błędów;
- trudność monitorowania całego procesu.

Dlatego wybór architektury powinien wynikać z rzeczywistej złożoności zadania.

## **5.5. Orchestration – orkiestracja**

Orchestration oznacza zarządzanie współpracą modeli, agentów, narzędzi i systemów w ramach jednego procesu.

Odpowiada na pytanie:

**Kto decyduje, co powinno wydarzyć się jako następne?**

Orchestrator może:

- rozdzielać zadania pomiędzy agentów;
- kontrolować kolejność operacji;
- zarządzać przepływem danych;
- obsługiwać błędy;
- ponawiać nieudane operacje;
- kontrolować warunki zakończenia procesu;
- decydować o przekazaniu sprawy człowiekowi.

Orchestration jest szczególnie istotne w rozwiązaniach, w których kilka narzędzi lub agentów musi współpracować w ramach jednego procesu biznesowego.

## **5.6. Human-in-the-loop (HITL)**

Human-in-the-loop oznacza, że człowiek pozostaje częścią procesu realizowanego przez AI.

Jego zadaniem może być zatwierdzanie decyzji, weryfikowanie wyników lub przejmowanie spraw wymagających ludzkiej oceny.

**Przykład:**

Agent analizuje reklamację i proponuje zwrot 500 zł.

Zamiast automatycznie realizować zwrot, przekazuje rekomendację pracownikowi do zatwierdzenia.

**Zastosowanie:**

- decyzje finansowe;
- przyznawanie rekompensat;
- obsługa nietypowych reklamacji;
- procesy regulowane;
- operacje wysokiego ryzyka.

HITL pozwala połączyć automatyzację z kontrolą człowieka.

## **5.7. Guardrails – mechanizmy zabezpieczające**

Guardrails to mechanizmy ograniczające niepożądane zachowania modeli i agentów AI.

Ich celem jest zapewnienie, że system działa zgodnie z określonymi zasadami, ograniczeniami i wymaganiami bezpieczeństwa.

**Przykłady:**

- agent nie może przyznać rabatu powyżej określonego limitu;
- model nie może ujawniać danych innych klientów;
- agent nie może wykonać zwrotu bez autoryzacji;
- odpowiedzi muszą być zgodne z określonymi procedurami;
- model nie może wykonywać niedozwolonych operacji;
- dane wrażliwe muszą podlegać odpowiedniej ochronie.

Guardrails mogą obejmować kontrolę wejścia, wyjścia, uprawnień, narzędzi oraz całego przepływu procesu.

# **6. Jak specjaliści mierzą jakość AI?**

Kiedy pojawia się stwierdzenie, że jeden model jest lepszy od drugiego, konieczne jest określenie kryterium porównania.

Model może być lepszy pod względem dokładności, ale jednocześnie wolniejszy i znacznie droższy.

Dlatego ocena AI powinna uwzględniać zarówno parametry techniczne, jak i biznesowe.

## **6.1. Najważniejsze metryki**

| Pojęcie            | Co mierzy?                                                     |
| ------------------ | -------------------------------------------------------------- |
| Benchmark          | Test porównujący modele według określonych kryteriów           |
| Accuracy           | Odsetek poprawnych klasyfikacji lub odpowiedzi w danym zadaniu |
| Precision          | Jaki odsetek wskazanych pozytywów jest poprawny                |
| Recall             | Jaki odsetek wszystkich rzeczywistych pozytywów został wykryty |
| F1-score           | Średnia harmoniczna Precision i Recall                         |
| Latency            | Czas oczekiwania na odpowiedź                                  |
| Throughput         | Liczba operacji obsłużonych w jednostce czasu                  |
| Cost per task      | Koszt wykonania pojedynczego zadania                           |
| Reliability        | Niezawodność działania systemu                                 |
| Evaluation (Evals) | Systematyczne testowanie jakości AI                            |

## **6.2. Benchmark**

Benchmark to zestaw testów wykorzystywanych do porównywania modeli.

Może sprawdzać m.in.:

- rozumowanie;
- wiedzę ogólną;
- matematykę;
- programowanie;
- rozumienie języka;
- analizę dokumentów.

**Istotne ograniczenie:**

Wysoki wynik w benchmarku nie gwarantuje, że model będzie najlepszy w konkretnym procesie przedsiębiorstwa.

Dlatego benchmarki powinny być uzupełniane testami na rzeczywistych przypadkach użycia.

## **6.3. Accuracy**

Accuracy to odsetek poprawnych wyników w stosunku do wszystkich przypadków.

Wzór:

\\[ Accuracy=\frac{TP+TN}{TP+TN+FP+FN} \\]

Gdzie:

- TP – True Positive;
- TN – True Negative;
- FP – False Positive;
- FN – False Negative.

**Przykład:**

System analizuje 100 zgłoszeń klientów i poprawnie klasyfikuje 90.

Accuracy wynosi 90%.

Należy jednak pamiętać, że sama Accuracy może być myląca przy niezrównoważonych zbiorach danych.

## **6.4. Precision i Recall**

To szczególnie istotne metryki w klasyfikacji.

**Precision – precyzja**

Odpowiada na pytanie:

Spośród wszystkich przypadków wskazanych przez system jako pozytywne, ile faktycznie było pozytywnych?

\\[ Precision=\frac{TP}{TP+FP} \\]

**Recall – czułość**

Odpowiada na pytanie:

Spośród wszystkich rzeczywistych przypadków pozytywnych, ile system zdołał wykryć?

\\[ Recall=\frac{TP}{TP+FN} \\]

**Przykład telekomunikacyjny**

System ma wykrywać reklamacje wymagające natychmiastowej interwencji.

- Wysoki Precision oznacza, że większość zgłoszeń oznaczonych jako pilne rzeczywiście wymaga interwencji.
- Wysoki Recall oznacza, że system wykrywa dużą część wszystkich rzeczywiście pilnych zgłoszeń.

Wybór priorytetu zależy od konsekwencji błędów.

## **6.5. F1-score**

F1-score to średnia harmoniczna Precision i Recall.

\\[ F1=2\cdot\frac{Precision\cdot Recall}{Precision+Recall} \\]

Metryka pozwala ocenić równowagę pomiędzy precyzją i czułością systemu.

Jest szczególnie przydatna, gdy istotne jest zarówno ograniczenie fałszywych alarmów, jak i wykrywanie rzeczywistych przypadków.

## **6.6. Latency vs Throughput**

Dwa pojęcia do zapamiętania

**Latency – opóźnienie**

Odpowiada na pytanie:

Ile czasu trzeba czekać na pojedynczą odpowiedź?

Przykład: model odpowiada na zapytanie klienta w 2 sekundy.

**Throughput – przepustowość**

Odpowiada na pytanie:

Ile zapytań lub operacji system jest w stanie obsłużyć w określonym czasie?

Przykład: system obsługuje 1000 zapytań na minutę.

**Porównanie:**

| Latency                               | Throughput                        |
| ------------------------------------- | --------------------------------- |
| Czas odpowiedzi                       | Liczba obsłużonych operacji       |
| Sekundy lub milisekundy               | Requests per second/minute        |
| Istotne dla doświadczenia użytkownika | Istotne dla skalowalności systemu |

Model może zapewniać niską latencję przy pojedynczym zapytaniu, ale mieć ograniczony throughput przy dużym obciążeniu.

## **6.7. Cost per task**

Cost per task oznacza całkowity koszt wykonania jednego zadania przez rozwiązanie AI.

Może obejmować:

- koszty tokenów wejściowych i wyjściowych;
- koszt infrastruktury;
- koszt wykorzystania zewnętrznych API;
- koszt integracji;
- koszt monitorowania;
- koszt interwencji człowieka;
- koszt obsługi błędów.

To jedna z najważniejszych metryk z perspektywy biznesowej.

Niski koszt pojedynczego wywołania modelu nie musi oznaczać niskiego kosztu całego procesu.

## **6.8. Evaluation – Evals**

Evals to systematyczne testowanie i ocenianie jakości rozwiązań AI.

Obejmuje przygotowywanie zestawów testowych, definiowanie kryteriów jakości oraz analizowanie wyników.

Przykładowo system obsługi reklamacji może być testowany pod kątem:

- poprawności klasyfikacji;
- zgodności z procedurami;
- poprawności odpowiedzi;
- jakości pobieranych danych;
- skuteczności wywoływania narzędzi;
- bezpieczeństwa;
- kosztu realizacji zadania.

Evals pozwalają monitorować jakość systemu i sprawdzać, czy kolejne zmiany nie pogarszają jego działania.

# **7. Ściąga – 32 pojęcia, które warto opanować**

Poniższa lista stanowi checklistę najważniejszych terminów z całego podręcznika.

**Postęp nauki**

# **0/32**

0% opanowanych pojęć

**1. Fundamenty**

0/6

Token

Tokenization

Parameters

Active parameters

Context window

Inference

**2. Architektura**

0/8

Transformer

Attention

Self-Attention

MoE

Router

KV Cache

Embeddings

Quantization

**3. Trening**

0/4

Pre-training

Fine-tuning

RLHF

Distillation

**4. Procesy AI**

0/8

LLM

RAG

Tool Calling

AI Agent

Multi-agent system

Orchestration

Human-in-the-loop

Guardrails

**5. Ocena jakości**

0/6

Benchmark

Accuracy

Precision / Recall

Latency / Throughput

Hallucination

Evaluation / Evals

&#x20;Zresetuj postęp

# **8. Jak przejść od znajomości terminów do realnej kompetencji?**

Znajomość definicji nie jest równoznaczna z umiejętnością projektowania rozwiązań AI.

Najlepszym sposobem rozwijania kompetencji jest analizowanie konkretnych procesów biznesowych i rozumienie, w jaki sposób można w nich zastosować poszczególne technologie.

## **8.1. Studium przypadku – obsługa reklamacji w telekomunikacji**

Przykładowy proces:

Klient zgłasza reklamację dotyczącą nieprawidłowo naliczonej opłaty.

System AI ma przeanalizować zgłoszenie, zweryfikować dane, sprawdzić obowiązujące zasady i przygotować propozycję rozwiązania.

**Przykładowa architektura rozwiązania:**

**Customer Request**

Reklamacja klienta

**LLM**

Analiza treści i rozpoznanie intencji

**RAG**

Procedury i regulaminy

**Tool Calling**

CRM i billing

**Orchestration / AI Agent**

Koordynacja analizy i kolejnych działań

**Guardrails + Human-in-the-loop**

Kontrola zgodności i zatwierdzenie decyzji

**Final Resolution**

Rozwiązanie sprawy klienta

## **8.2. Pytania, które należy zadawać podczas projektowania rozwiązania AI**

**1. Wybór modelu**

- Jaki model LLM najlepiej sprawdzi się w analizie reklamacji?
- Czy potrzebny jest największy model, czy wystarczy mniejszy?
- Czy zastosowanie modelu MoE przyniesie korzyści?
- Jakie są różnice w jakości, latency i kosztach poszczególnych modeli?

**2. Architektura rozwiązania**

- Czy potrzebujemy RAG, czy wystarczy dostęp do API?
- Czy system powinien korzystać z embeddings?
- Czy agent powinien korzystać z tool callingu?
- Czy potrzebny jest jeden agent, czy kilku?
- Kto będzie odpowiadał za orchestration?

**3. Bezpieczeństwo i kontrola**

- Kiedy wymagana jest akceptacja człowieka?
- Jak zabezpieczyć dane klienta?
- Jak ograniczyć ryzyko halucynacji?
- Jakie operacje powinny być niedostępne dla agenta?
- Jakie mechanizmy guardrails są wymagane?

**4. Pomiar jakości**

- Jak mierzyć accuracy?
- Kiedy ważniejszy jest precision, a kiedy recall?
- Jak mierzyć success rate całego procesu?
- Jak monitorować latency i throughput?
- Jak przeprowadzać evaluation?

**5. Opłacalność biznesowa**

- Ile kosztuje obsłużenie jednej sprawy?
- Jaki jest koszt infrastruktury i integracji?
- Jakie są konsekwencje błędnej decyzji agenta?
- Czy rozwiązanie jest skalowalne?
- Czy rzeczywiście jest lepsze od obecnego procesu?

## **8.3. Najważniejsza zasada – rozumienie konsekwencji technologicznych**

Kompetencja w obszarze AI nie polega na zapamiętaniu jak największej liczby terminów.

Polega na rozumieniu zależności pomiędzy technologią a rezultatem biznesowym.

Przykładowo:

| Decyzja technologiczna    | Konsekwencja biznesowa                                                |
| ------------------------- | --------------------------------------------------------------------- |
| Wybór większego modelu    | Potencjalnie wyższa jakość, ale również wyższy koszt                  |
| Wybór modelu MoE          | Możliwość zwiększenia pojemności przy ograniczeniu aktywnych obliczeń |
| Zastosowanie RAG          | Dostęp do aktualnej wiedzy przedsiębiorstwa                           |
| Zastosowanie Tool Calling | Możliwość wykonywania operacji w zewnętrznych systemach               |
| Architektura Multi-agent  | Podział złożonych zadań, ale większa złożoność                        |
| Human-in-the-loop         | Większa kontrola nad krytycznymi decyzjami                            |
| Guardrails                | Ograniczenie ryzyka niepożądanych działań                             |
| Quantization              | Potencjalne ograniczenie kosztów infrastruktury                       |
| Distillation              | Możliwość wykorzystania mniejszego modelu do określonych zadań        |

## **8.4. Podsumowanie – docelowy poziom kompetencji**

Osoba odpowiedzialna za produkt lub proces wykorzystujący AI nie musi samodzielnie implementować mechanizmu Attention, trenować architektury MoE ani budować infrastruktury inference.

Powinna natomiast rozumieć:

1. **Fundamenty modeli** – tokeny, parametry, kontekst i inference.
2. **Architekturę** – Transformer, Attention, MoE i embeddings.
3. **Trening** – Pre-training, Fine-tuning, RLHF i Distillation.
4. **Działanie modeli** – Temperature, Hallucination i Quantization.
5. **Integrację z biznesem** – LLM, RAG, Tool Calling i AI Agents.
6. **Projektowanie procesów** – Orchestration, HITL i Guardrails.
7. **Pomiar efektywności** – Benchmark, Accuracy, Precision, Recall, Latency, Throughput i Evals.
8. **Wartość biznesową** – koszt, ryzyko, skalowalność i rzeczywisty wpływ na proces.

**Ostatecznym celem jest umiejętność prowadzenia merytorycznej dyskusji z AI Engineers i AI Architects, rozumienia proponowanych rozwiązań technologicznych oraz podejmowania świadomych decyzji dotyczących ich zastosowania w przedsiębiorstwie.**

Koniec podręcznika • Terminologia i przykłady mają charakter edukacyjny. Konkretne parametry, wyniki benchmarków i specyfikacje modeli należy weryfikować w dokumentacji ich producentów.