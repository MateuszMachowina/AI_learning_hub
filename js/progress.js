const Progress = (function() {
    let structure = null;
    let onUpdateCallback = null;
    
    function init(data, callback) {
        structure = data;
        onUpdateCallback = callback;
    }
    
    function updateAll() {
        updateOverallProgress();
        updateDashboardStats();
        updateChapterProgress();
        updateRecentItems();
        updateStreak();
        
        if (onUpdateCallback) {
            onUpdateCallback(getProgressSummary());
        }
    }
    
    function updateOverallProgress() {
        const stats = Storage.getFlashcardStats();
        const readCount = Storage.getReadCount();
        const totalItems = structure.allItems?.length || 0;
        
        const totalProgress = totalItems > 0 ? Math.round((readCount / totalItems) * 100) : 0;
        
        const overallProgressValue = document.getElementById('overallProgressValue');
        const overallProgressFill = document.getElementById('overallProgressFill');
        
        if (overallProgressValue) overallProgressValue.textContent = totalProgress + '%';
        if (overallProgressFill) overallProgressFill.style.width = totalProgress + '%';
        
        const totalProgressEl = document.getElementById('totalProgress');
        if (totalProgressEl) totalProgressEl.textContent = totalProgress + '%';
    }
    
    function updateDashboardStats() {
        const stats = Storage.getFlashcardStats();
        const readCount = Storage.getReadCount();
        
        const readTopicsEl = document.getElementById('readTopics');
        const masteredCardsEl = document.getElementById('masteredCards');
        const dueCardsEl = document.getElementById('dueCards');
        
        if (readTopicsEl) readTopicsEl.textContent = readCount;
        if (masteredCardsEl) masteredCardsEl.textContent = stats.known;
        if (dueCardsEl) dueCardsEl.textContent = stats.difficult + stats.unknown;
    }
    
    function updateChapterProgress() {
        const grid = document.getElementById('chaptersGrid');
        if (!grid || !structure) return;
        
        grid.innerHTML = structure.chapters.map(chapter => {
            const itemIds = Navigation.getAllItemIdsInChapter(chapter.id);
            const progress = Storage.getChapterProgress(chapter.id, itemIds);
            
            const flashcardStats = getChapterFlashcardStats(chapter.id);
            
            return `
                <div class="chapter-progress-card">
                    <div class="chapter-progress-header">
                        <span class="chapter-progress-title">${escapeHtml(chapter.title)}</span>
                        <span class="chapter-progress-percent">${progress.percent}%</span>
                    </div>
                    <div class="chapter-progress-bar">
                        <div class="chapter-progress-fill" style="width: ${progress.percent}%"></div>
                    </div>
                    <div class="chapter-progress-stats">
                        <span>${progress.read}/${progress.total} zagadnień</span>
                        <span>${flashcardStats.known}/${flashcardStats.total} fiszek opanowanych</span>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    function getChapterFlashcardStats(chapterId) {
        const ratings = Storage.getFlashcardRatings();
        let total = 0, known = 0;
        
        function countCards(node) {
            if (node.flashcards && node.flashcards.length > 0) {
                node.flashcards.forEach(card => {
                    total++;
                    if (ratings[card.id]?.rating === 'known') known++;
                });
            }
            if (node.topics) node.topics.forEach(countCards);
            if (node.sections) node.sections.forEach(countCards);
            if (node.items) node.items.forEach(countCards);
        }
        
        const chapter = structure.chapters.find(c => c.id === chapterId);
        if (chapter) countCards(chapter);
        
        return { total, known };
    }
    
    function updateRecentItems() {
        const container = document.getElementById('recentItems');
        if (!container) return;
        
        const history = Storage.getFlashcardHistory(10);
        const readTopics = Storage.getReadTopics();
        
        const recent = [];
        
        Object.entries(readTopics)
            .sort((a, b) => b[1].readAt - a[1].readAt)
            .slice(0, 5)
            .forEach(([id, data]) => {
                const item = Navigation.findItemById(id);
                if (item) {
                    recent.push({
                        type: 'read',
                        title: item.title,
                        time: data.readAt,
                        item
                    });
                }
            });
        
        history.slice(0, 5).forEach(h => {
            const card = findCardById(h.cardId);
            if (card) {
                recent.push({
                    type: 'flashcard',
                    title: card.question,
                    time: h.timestamp,
                    rating: h.rating
                });
            }
        });
        
        recent.sort((a, b) => b.time - a.time);
        
        if (recent.length === 0) {
            container.innerHTML = '<p class="empty-state">Nie otworzono jeszcze żadnych zagadnień</p>';
            return;
        }
        
        container.innerHTML = recent.slice(0, 10).map(item => `
            <div class="recent-item" data-id="${item.item?.id || ''}" tabindex="0" role="button">
                <div class="recent-item-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        ${item.type === 'read' 
                            ? '<polyline points="20 6 9 17 4 12"></polyline>'
                            : '<rect x="2" y="4" width="20" height="16" rx="2"></rect><line x1="6" y1="8" x2="18" y2="8"></line><line x1="6" y1="12" x2="14" y2="12"></line>'
                        }
                    </svg>
                </div>
                <div class="recent-item-info">
                    <div class="recent-item-title">${escapeHtml(item.title)}</div>
                    <div class="recent-item-meta">
                        ${formatTime(item.time)}
                        ${item.rating ? ` • ${getRatingLabel(item.rating)}` : ''}
                    </div>
                </div>
            </div>
        `).join('');
        
        container.querySelectorAll('.recent-item[data-id]').forEach(el => {
            el.addEventListener('click', () => {
                const id = el.dataset.id;
                if (id) {
                    Navigation.selectItem(id);
                    showTextbookView();
                }
            });
        });
    }
    
    function findCardById(cardId) {
        for (const chapter of structure.chapters) {
            const found = findCardInNode(chapter, cardId);
            if (found) return found;
        }
        return null;
    }
    
    function findCardInNode(node, cardId) {
        if (node.flashcards) {
            const card = node.flashcards.find(c => c.id === cardId);
            if (card) return { ...card, itemTitle: node.title };
        }
        if (node.topics) {
            for (const topic of node.topics) {
                const found = findCardInNode(topic, cardId);
                if (found) return found;
            }
        }
        if (node.sections) {
            for (const section of node.sections) {
                const found = findCardInNode(section, cardId);
                if (found) return found;
            }
        }
        if (node.items) {
            for (const item of node.items) {
                const found = findCardInNode(item, cardId);
                if (found) return found;
            }
        }
        return null;
    }
    
    function getRatingLabel(rating) {
        const labels = {
            known: 'Znam',
            difficult: 'Trudne',
            unknown: 'Nie znam'
        };
        return labels[rating] || rating;
    }
    
    function updateStreak() {
        const streak = Storage.getStreak();
        const streakEl = document.querySelector('.user-streak');
        if (streakEl) {
            streakEl.textContent = `Serię: ${streak.count} dni`;
        }
    }
    
    function getProgressSummary() {
        const stats = Storage.getFlashcardStats();
        const readCount = Storage.getReadCount();
        const totalItems = structure.allItems?.length || 0;
        
        const chapterProgress = {};
        structure.chapters.forEach(chapter => {
            const itemIds = Navigation.getAllItemIdsInChapter(chapter.id);
            chapterProgress[chapter.id] = Storage.getChapterProgress(chapter.id, itemIds);
        });
        
        return {
            totalProgress: totalItems > 0 ? Math.round((readCount / totalItems) * 100) : 0,
            readTopics: readCount,
            totalTopics: totalItems,
            flashcards: stats,
            chapters: chapterProgress,
            streak: Storage.getStreak()
        };
    }
    
    function formatTime(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now - date;
        
        if (diff < 60000) return 'Przed chwilą';
        if (diff < 3600000) return `${Math.floor(diff / 60000)} min temu`;
        if (diff < 86400000) return `${Math.floor(diff / 3600000)} godz. temu`;
        if (diff < 604800000) return `${Math.floor(diff / 86400000)} dni temu`;
        
        return date.toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' });
    }
    
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    return {
        init,
        updateAll,
        updateOverallProgress,
        updateDashboardStats,
        updateChapterProgress,
        updateRecentItems,
        getProgressSummary
    };
})();

if (typeof module !== 'undefined' && module.exports) {
    module.exports = Progress;
}