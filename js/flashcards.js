const Flashcards = (function() {
    let structure = null;
    let currentCards = [];
    let currentIndex = 0;
    let currentMode = 'new';
    let currentFilter = null;
    let isFlipped = false;
    let onStatsUpdateCallback = null;
    let onCardChangeCallback = null;
    
    function init(data, callbacks) {
        structure = data;
        onStatsUpdateCallback = callbacks.onStatsUpdate;
        onCardChangeCallback = callbacks.onCardChange;
        
        setupEventListeners();
        buildFilterTree();
        updateStats();
    }
    
    function setupEventListeners() {
        const flashcard = document.getElementById('flashcard');
        if (flashcard) {
            flashcard.addEventListener('click', flipCard);
            flashcard.addEventListener('keydown', handleKeydown);
        }
        
        const prevBtn = document.getElementById('prevCard');
        const nextBtn = document.getElementById('nextCard');
        if (prevBtn) prevBtn.addEventListener('click', () => navigateCard(-1));
        if (nextBtn) nextBtn.addEventListener('click', () => navigateCard(1));
        
        document.querySelectorAll('.rating-btn').forEach(btn => {
            btn.addEventListener('click', handleRating);
        });
        
        const modeSelect = document.getElementById('studyMode');
        if (modeSelect) {
            modeSelect.addEventListener('change', (e) => setMode(e.target.value));
        }
        
        const closeBtn = document.getElementById('closeFlashcards');
        if (closeBtn) {
            closeBtn.addEventListener('click', close);
        }
    }
    
    function handleKeydown(e) {
        if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            flipCard();
        } else if (e.key === 'ArrowLeft') {
            navigateCard(-1);
        } else if (e.key === 'ArrowRight') {
            navigateCard(1);
        } else if (e.key === '1') {
            rateCard('unknown');
        } else if (e.key === '2') {
            rateCard('difficult');
        } else if (e.key === '3') {
            rateCard('known');
        }
    }
    
    function buildFilterTree() {
        const container = document.getElementById('filterTree');
        if (!container || !structure) return;
        
        container.innerHTML = structure.chapters.map(renderFilterChapter).join('');
        
        container.querySelectorAll('.filter-chapter-header').forEach(header => {
            header.addEventListener('click', () => toggleFilterExpand('chapter', header.dataset.id));
        });
        
        container.querySelectorAll('.filter-topic-header').forEach(header => {
            header.addEventListener('click', () => toggleFilterExpand('topic', header.dataset.id));
        });
        
        container.querySelectorAll('.filter-item input[type="checkbox"]').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const itemId = e.target.dataset.itemId;
                if (e.target.checked) {
                    addFilter(itemId);
                } else {
                    removeFilter(itemId);
                }
            });
        });
    }
    
    function renderFilterChapter(chapter) {
        return `
            <div class="filter-chapter" data-id="${chapter.id}">
                <div class="filter-chapter-header" data-id="${chapter.id}">
                    <span class="filter-expand">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    </span>
                    <span>${escapeHtml(chapter.title)}</span>
                </div>
                <div class="filter-chapter-content">
                    ${chapter.topics.map(renderFilterTopic).join('')}
                </div>
            </div>
        `;
    }
    
    function renderFilterTopic(topic) {
        return `
            <div class="filter-topic" data-id="${topic.id}">
                <div class="filter-topic-header" data-id="${topic.id}">
                    <span class="filter-expand">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    </span>
                    <span>${escapeHtml(topic.title)}</span>
                </div>
                <div class="filter-topic-content">
                    ${getFilterItems(topic).map(renderFilterItem).join('')}
                </div>
            </div>
        `;
    }
    
    function getFilterItems(node) {
        const items = [];
        function collect(n) {
            if (n.type === 'item' || n.flashcards?.length > 0) {
                items.push(n);
            }
            if (n.sections) n.sections.forEach(collect);
            if (n.items) n.items.forEach(collect);
        }
        collect(node);
        return items;
    }
    
    function renderFilterItem(item) {
        const hasCards = item.flashcards && item.flashcards.length > 0;
        return `
            <label class="filter-item" data-id="${item.id}">
                <input type="checkbox" data-item-id="${item.id}" ${currentFilter === item.id ? 'checked' : ''} ${!hasCards ? 'disabled' : ''}>
                <span>${escapeHtml(item.title)}</span>
            </label>
        `;
    }
    
    function toggleFilterExpand(type, id) {
        const container = document.getElementById('filterTree');
        const element = container.querySelector(`.filter-${type}[data-id="${id}"]`);
        if (element) {
            const content = element.querySelector(`.filter-${type}-content`);
            const expand = element.querySelector('.filter-expand');
            const isExpanded = content.classList.toggle('expanded');
            if (expand) expand.classList.toggle('expanded', isExpanded);
        }
    }
    
    function addFilter(itemId) {
        currentFilter = itemId;
        loadCards();
    }
    
    function removeFilter(itemId) {
        if (currentFilter === itemId) {
            currentFilter = null;
            loadCards();
        }
    }
    
    function setMode(mode) {
        currentMode = mode;
        currentIndex = 0;
        loadCards();
    }
    
    function loadCards() {
        let allCards = [];
        
        function collectCards(node) {
            if (node.flashcards && node.flashcards.length > 0) {
                node.flashcards.forEach(card => {
                    allCards.push({
                        ...card,
                        chapterId: findChapterId(node),
                        topicId: findTopicId(node),
                        sectionId: findSectionId(node),
                        itemId: node.id,
                        itemTitle: node.title
                    });
                });
            }
            if (node.topics) node.topics.forEach(collectCards);
            if (node.sections) node.sections.forEach(collectCards);
            if (node.items) node.items.forEach(collectCards);
        }
        
        if (currentFilter) {
            const item = Navigation.findItemById(currentFilter);
            if (item) collectCards(item);
        } else {
            structure.chapters.forEach(collectCards);
        }
        
        const ratings = Storage.getFlashcardRatings();
        
        switch (currentMode) {
            case 'new':
                currentCards = allCards.filter(card => !ratings[card.id]);
                break;
            case 'review':
                currentCards = allCards.filter(card => {
                    const rating = ratings[card.id];
                    return rating && (rating.rating === 'difficult' || rating.rating === 'unknown');
                });
                break;
            case 'all':
            default:
                currentCards = [...allCards];
                break;
        }
        
        currentCards.sort((a, b) => {
            const ratingA = ratings[a.id];
            const ratingB = ratings[b.id];
            
            if (currentMode === 'review') {
                const order = { unknown: 0, difficult: 1, known: 2 };
                return (order[ratingA?.rating] || 3) - (order[ratingB?.rating] || 3);
            }
            
            return 0;
        });
        
        currentIndex = 0;
        isFlipped = false;
        renderCurrentCard();
        updateNavigation();
        updateCounter();
        updateStats();
    }
    
    function findChapterId(node) {
        for (const chapter of structure.chapters) {
            if (findInTree(chapter, node.id)) return chapter.id;
        }
        return null;
    }
    
    function findTopicId(node) {
        for (const chapter of structure.chapters) {
            if (chapter.topics) {
                for (const topic of chapter.topics) {
                    if (findInTree(topic, node.id)) return topic.id;
                }
            }
        }
        return null;
    }
    
    function findSectionId(node) {
        for (const chapter of structure.chapters) {
            if (chapter.topics) {
                for (const topic of chapter.topics) {
                    if (topic.sections) {
                        for (const section of topic.sections) {
                            if (findInTree(section, node.id)) return section.id;
                        }
                    }
                }
            }
        }
        return null;
    }
    
    function findInTree(node, targetId) {
        if (node.id === targetId) return true;
        if (node.topics) return node.topics.some(t => findInTree(t, targetId));
        if (node.sections) return node.sections.some(s => findInTree(s, targetId));
        if (node.items) return node.items.some(i => findInTree(i, targetId));
        return false;
    }
    
    function renderCurrentCard() {
        const flashcard = document.getElementById('flashcard');
        if (!flashcard) return;
        
        flashcard.classList.remove('flipped');
        isFlipped = false;
        
        if (currentCards.length === 0) {
            renderEmptyState();
            return;
        }
        
        const card = currentCards[currentIndex];
        if (!card) return;
        
        const chapter = structure.chapters.find(c => c.id === card.chapterId);
        const topic = chapter?.topics?.find(t => t.id === card.topicId);
        
        document.getElementById('fcChapter').textContent = chapter?.title || '';
        document.getElementById('fcTopic').textContent = topic?.title || '';
        document.getElementById('fcChapterBack').textContent = chapter?.title || '';
        document.getElementById('fcTopicBack').textContent = topic?.title || '';
        document.getElementById('fcQuestion').textContent = card.question;
        document.getElementById('fcAnswer').textContent = card.answer;
        
        const exampleEl = document.getElementById('fcExample');
        const businessEl = document.getElementById('fcBusiness');
        
        if (card.example) {
            exampleEl.style.display = 'block';
            exampleEl.querySelector('p').textContent = card.example;
        } else {
            exampleEl.style.display = 'none';
        }
        
        if (card.businessApplication) {
            businessEl.style.display = 'block';
            businessEl.querySelector('p').textContent = card.businessApplication;
        } else {
            businessEl.style.display = 'none';
        }
        
        const rating = Storage.getFlashcardRating(card.id);
        const ratingButtons = document.getElementById('ratingButtons');
        if (ratingButtons) {
            ratingButtons.style.display = isFlipped ? 'flex' : 'none';
        }
        
        if (onCardChangeCallback) {
            onCardChangeCallback(card, currentIndex, currentCards.length);
        }
    }
    
    function renderEmptyState() {
        const container = document.getElementById('flashcardContainer');
        if (!container) return;
        
        container.innerHTML = `
            <div class="flashcard-empty">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                    <line x1="6" y1="8" x2="18" y2="8"></line>
                    <line x1="6" y1="12" x2="14" y2="12"></line>
                </svg>
                <h3>Brak fiszek</h3>
                <p>${getEmptyMessage()}</p>
            </div>
        `;
        
        document.getElementById('ratingButtons').style.display = 'none';
        updateNavigation();
        updateCounter();
    }
    
    function getEmptyMessage() {
        switch (currentMode) {
            case 'new':
                return 'Gratulacje! Opanowałeś wszystkie fiszki w tym zakresie.';
            case 'review':
                return 'Nie masz fiszek do powtórki. Świetna robota!';
            case 'all':
                return 'Brak fiszek w wybranym zakresie.';
            default:
                return 'Brak fiszek do nauki.';
        }
    }
    
    function flipCard() {
        const flashcard = document.getElementById('flashcard');
        if (!flashcard || currentCards.length === 0) return;
        
        isFlipped = !isFlipped;
        flashcard.classList.toggle('flipped', isFlipped);
        
        const ratingButtons = document.getElementById('ratingButtons');
        if (ratingButtons) {
            ratingButtons.style.display = isFlipped ? 'flex' : 'none';
        }
    }
    
    function navigateCard(direction) {
        if (currentCards.length === 0) return;
        
        currentIndex = Math.max(0, Math.min(currentCards.length - 1, currentIndex + direction));
        isFlipped = false;
        renderCurrentCard();
        updateNavigation();
        updateCounter();
    }
    
    function handleRating(e) {
        const rating = e.currentTarget.dataset.rating;
        rateCard(rating);
    }
    
    function rateCard(rating) {
        if (currentCards.length === 0) return;
        
        const card = currentCards[currentIndex];
        Storage.setFlashcardRating(card.id, rating);
        
        if (currentMode === 'review' || currentMode === 'new') {
            currentCards.splice(currentIndex, 1);
            if (currentIndex >= currentCards.length) {
                currentIndex = Math.max(0, currentCards.length - 1);
            }
        }
        
        isFlipped = false;
        renderCurrentCard();
        updateNavigation();
        updateCounter();
        updateStats();
    }
    
    function updateNavigation() {
        const prevBtn = document.getElementById('prevCard');
        const nextBtn = document.getElementById('nextCard');
        
        if (prevBtn) prevBtn.disabled = currentIndex === 0 || currentCards.length === 0;
        if (nextBtn) nextBtn.disabled = currentIndex >= currentCards.length - 1 || currentCards.length === 0;
    }
    
    function updateCounter() {
        const counter = document.getElementById('flashcardsCounter');
        if (counter) {
            if (currentCards.length === 0) {
                counter.textContent = '0 / 0';
            } else {
                counter.textContent = `${currentIndex + 1} / ${currentCards.length}`;
            }
        }
    }
    
    function updateStats() {
        const stats = Storage.getFlashcardStats();
        
        document.getElementById('fcTotal').textContent = stats.total;
        document.getElementById('fcMastered').textContent = stats.known;
        document.getElementById('fcDifficult').textContent = stats.difficult;
        document.getElementById('fcUnknown').textContent = stats.unknown;
        
        const percent = stats.total > 0 ? Math.round((stats.known / stats.total) * 100) : 0;
        document.getElementById('fcProgressFill').style.width = percent + '%';
        document.getElementById('fcProgressPercent').textContent = percent + '%';
        
        if (onStatsUpdateCallback) {
            onStatsUpdateCallback(stats);
        }
    }
    
    function open(mode = 'new', filter = null) {
        currentMode = mode;
        currentFilter = filter;
        
        const modeSelect = document.getElementById('studyMode');
        if (modeSelect) modeSelect.value = mode;
        
        const view = document.getElementById('flashcardsView');
        if (view) view.classList.remove('hidden');
        
        loadCards();
        updateFilterCheckboxes();
    }
    
    function close() {
        const view = document.getElementById('flashcardsView');
        if (view) view.classList.add('hidden');
        currentFilter = null;
        updateFilterCheckboxes();
    }
    
    function updateFilterCheckboxes() {
        document.querySelectorAll('.filter-item input[type="checkbox"]').forEach(checkbox => {
            checkbox.checked = checkbox.dataset.itemId === currentFilter;
        });
    }
    
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    function getCurrentCard() {
        return currentCards[currentIndex] || null;
    }
    
    return {
        init,
        open,
        close,
        setMode,
        loadCards,
        updateStats,
        getCurrentCard
    };
})();

if (typeof module !== 'undefined' && module.exports) {
    module.exports = Flashcards;
}