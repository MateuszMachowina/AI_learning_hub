const App = (function() {
    let structure = null;
    let isInitialized = false;
    
    const elements = {
        menuToggle: null,
        leftSidebar: null,
        rightSidebar: null,
        sidebarOverlay: null,
        leftSidebarToggle: null,
        rightSidebarToggle: null,
        themeToggle: null,
        globalSearch: null,
        searchResults: null,
        userMenuBtn: null,
        userDropdown: null,
        dashboardView: null,
        textbookView: null,
        flashcardsView: null,
        contentPanel: null,
        textbookContent: null,
        contextPanel: null,
        prevTopic: null,
        nextTopic: null,
        markRead: null,
        openFlashcards: null,
        continueLearning: null,
        startReview: null,
        exportProgress: null,
        importProgress: null,
        resetProgress: null,
        importModal: null,
        confirmModal: null,
        importFile: null,
        selectImportFile: null,
        confirmImport: null,
        appFooter: null
    };
    
    function init() {
        if (isInitialized) return;
        
        cacheElements();
        setupEventListeners();
        loadTheme();
        loadContent();
        
        isInitialized = true;
    }
    
    function cacheElements() {
        elements.menuToggle = document.getElementById('menuToggle');
        elements.leftSidebar = document.getElementById('leftSidebar');
        elements.rightSidebar = document.getElementById('rightSidebar');
        elements.sidebarOverlay = document.getElementById('sidebarOverlay');
        elements.leftSidebarToggle = document.getElementById('leftSidebarToggle');
        elements.rightSidebarToggle = document.getElementById('rightSidebarToggle');
        elements.themeToggle = document.getElementById('themeToggle');
        elements.globalSearch = document.getElementById('globalSearch');
        elements.searchResults = document.getElementById('searchResults');
        elements.userMenuBtn = document.getElementById('userMenuBtn');
        elements.userDropdown = document.getElementById('userDropdown');
        elements.dashboardView = document.getElementById('dashboardView');
        elements.textbookView = document.getElementById('textbookView');
        elements.flashcardsView = document.getElementById('flashcardsView');
        elements.contentPanel = document.getElementById('contentPanel');
        elements.textbookContent = document.getElementById('textbookContent');
        elements.contextPanel = document.getElementById('contextPanel');
        elements.prevTopic = document.getElementById('prevTopic');
        elements.nextTopic = document.getElementById('nextTopic');
        elements.markRead = document.getElementById('markRead');
        elements.openFlashcards = document.getElementById('openFlashcards');
        elements.continueLearning = document.getElementById('continueLearning');
        elements.startReview = document.getElementById('startReview');
        elements.exportProgress = document.getElementById('exportProgress');
        elements.importProgress = document.getElementById('importProgress');
        elements.resetProgress = document.getElementById('resetProgress');
        elements.importModal = document.getElementById('importModal');
        elements.confirmModal = document.getElementById('confirmModal');
        elements.importFile = document.getElementById('importFile');
        elements.selectImportFile = document.getElementById('selectImportFile');
        elements.confirmImport = document.getElementById('confirmImport');
        elements.appFooter = document.querySelector('.app-footer');
    }
    
    function setupEventListeners() {
        elements.menuToggle?.addEventListener('click', toggleLeftSidebar);
        elements.leftSidebarToggle?.addEventListener('click', toggleLeftSidebarCollapse);
        elements.rightSidebarToggle?.addEventListener('click', toggleRightSidebarCollapse);
        elements.sidebarOverlay?.addEventListener('click', closeSidebars);
        elements.themeToggle?.addEventListener('click', toggleTheme);
        
        elements.globalSearch?.addEventListener('input', handleSearch);
        elements.globalSearch?.addEventListener('focus', handleSearch);
        elements.globalSearch?.addEventListener('blur', () => setTimeout(() => hideSearchResults(), 200));
        elements.globalSearch?.addEventListener('keydown', handleSearchKeydown);
        
        elements.userMenuBtn?.addEventListener('click', toggleUserDropdown);
        document.addEventListener('click', (e) => {
            if (!elements.userMenuBtn?.contains(e.target) && !elements.userDropdown?.contains(e.target)) {
                closeUserDropdown();
            }
        });
        
        elements.prevTopic?.addEventListener('click', goToPreviousTopic);
        elements.nextTopic?.addEventListener('click', goToNextTopic);
        elements.markRead?.addEventListener('click', markCurrentAsRead);
        elements.openFlashcards?.addEventListener('click', openFlashcardsForCurrent);
        
        elements.continueLearning?.addEventListener('click', continueLearning);
        elements.startReview?.addEventListener('click', startReview);
        
        elements.exportProgress?.addEventListener('click', exportProgress);
        elements.importProgress?.addEventListener('click', openImportModal);
        elements.resetProgress?.addEventListener('click', confirmResetProgress);
        
        elements.selectImportFile?.addEventListener('click', () => elements.importFile?.click());
        elements.importFile?.addEventListener('change', handleImportFile);
        document.getElementById('confirmImport')?.addEventListener('click', confirmImport);
        document.getElementById('cancelImport')?.addEventListener('click', closeImportModal);
        document.getElementById('closeImportModal')?.addEventListener('click', closeImportModal);
        
        document.getElementById('confirmOk')?.addEventListener('click', executeConfirmedAction);
        document.getElementById('confirmCancel')?.addEventListener('click', closeConfirmModal);
        document.getElementById('closeConfirmModal')?.addEventListener('click', closeConfirmModal);
        
        document.addEventListener('keydown', handleGlobalKeydown);
        
        window.addEventListener('resize', handleResize);
    }
    
    async function loadContent() {
        showLoading(true);
        
        try {
            const base = location.pathname.split('/').slice(0, -1).join('/') || '/';
            const response = await fetch(`${base}/wiedza.md`);
            if (!response.ok) throw new Error('Nie można załadować wiedza.md');
            const content = await response.text();
            
            structure = MarkdownParser.parseMarkdown(content);
            
            initializeModules();
            showDashboard();
            Progress.updateAll();
            
        } catch (error) {
            console.error('Błąd ładowania treści:', error);
            showError(error.message);
        } finally {
            showLoading(false);
        }
    }
    
    function initializeModules() {
        Storage.load();
        
        Navigation.init(structure, {
            onItemSelect: handleItemSelect,
            onProgressUpdate: () => Progress.updateAll()
        });
        
        Flashcards.init(structure, {
            onStatsUpdate: () => Progress.updateAll(),
            onCardChange: updateContextPanel
        });
        
        Progress.init(structure, () => {});
        
        restoreLastState();
    }
    
    function restoreLastState() {
        const lastTopic = Storage.getLastOpenedTopic();
        const lastChapter = Storage.getLastOpenedChapter();
        
        if (lastTopic) {
            Navigation.expandPathToItem(lastTopic);
            Navigation.selectItem(lastTopic);
        } else if (lastChapter) {
            const chapter = Navigation.findItemById(lastChapter);
            if (chapter) {
                Navigation.expandedChapters.add(chapter.id);
                Navigation.render();
            }
        }
    }
    
    function handleItemSelect(item) {
        if (!item) return;
        
        showTextbookView();
        renderTextbookContent(item);
        updateContextPanel(item);
        updateNavigationButtons(item);
        
        Storage.setLastOpenedTopic(item.id, findChapterId(item));
    }
    
    function findChapterId(item) {
        for (const chapter of structure.chapters) {
            if (findInTree(chapter, item.id)) return chapter.id;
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
    
    function renderTextbookContent(item) {
        const sections = MarkdownParser.renderItemContent(item);
        
        let html = `
            <header class="content-header">
                <span class="content-chapter">${getChapterTitle(item)}</span>
                <h1 class="content-title">${escapeHtml(item.title)}</h1>
                <span class="content-topic">${getTopicTitle(item)}</span>
            </header>
            <div class="content-body">
        `;
        
        sections.forEach(section => {
            html += `
                <section class="content-section ${section.class}">
                    <h2>${escapeHtml(section.title)}</h2>
                    <div class="section-content">${section.content}</div>
                </section>
            `;
        });
        
        html += '</div>';
        
        elements.textbookContent.innerHTML = html;
        
        elements.textbookContent.querySelectorAll('pre code').forEach(block => {
            if (!block.parentElement.classList.contains('highlighted')) {
                block.parentElement.classList.add('highlighted');
                const copyBtn = document.createElement('button');
                copyBtn.className = 'copy-code-btn';
                copyBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
                copyBtn.title = 'Kopiuj kod';
                copyBtn.addEventListener('click', () => copyCode(block.textContent));
                block.parentElement.style.position = 'relative';
                block.parentElement.appendChild(copyBtn);
            }
        });
    }
    
    function copyCode(text) {
        navigator.clipboard.writeText(text).then(() => {
            showToast('Skopiowano do schowka');
        });
    }
    
    function getChapterTitle(item) {
        for (const chapter of structure.chapters) {
            if (findInTree(chapter, item.id)) return chapter.title;
        }
        return '';
    }
    
    function getTopicTitle(item) {
        for (const chapter of structure.chapters) {
            if (chapter.topics) {
                for (const topic of chapter.topics) {
                    if (findInTree(topic, item.id)) return topic.title;
                }
            }
        }
        return '';
    }
    
    function updateContextPanel(item) {
        if (!item) {
            elements.contextPanel.innerHTML = `
                <div class="context-placeholder">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="12"></line>
                        <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    <p>Wybierz zagadnienie, aby zobaczyć kontekst nauki</p>
                </div>
            `;
            return;
        }
        
        const chapterId = findChapterId(item);
        const chapter = structure.chapters.find(c => c.id === chapterId);
        
        let html = '';
        
        if (chapter) {
            html += `
                <div class="context-section">
                    <h3 class="context-section-title">Spis treści: ${escapeHtml(chapter.title)}</h3>
                    <div class="context-toc">
                        ${renderToc(chapter, item.id)}
                    </div>
                </div>
            `;
        }
        
        const concepts = collectConcepts(item);
        if (concepts.length > 0) {
            html += `
                <div class="context-section">
                    <h3 class="context-section-title">Najważniejsze pojęcia</h3>
                    <div class="context-concepts">
                        ${concepts.map(c => `<span class="concept-tag">${escapeHtml(c)}</span>`).join('')}
                    </div>
                </div>
            `;
        }
        
        const related = findRelatedItems(item);
        if (related.length > 0) {
            html += `
                <div class="context-section">
                    <h3 class="context-section-title">Powiązane zagadnienia</h3>
                    <div class="context-toc">
                        ${related.map(r => `
                            <div class="context-toc-item" data-id="${r.id}" tabindex="0" role="button">
                                <span class="toc-indicator ${Storage.isTopicRead(r.id) ? 'read' : ''}"></span>
                                <span>${escapeHtml(r.title)}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }
        
        html += `
            <div class="context-section context-actions">
                <button class="btn btn-primary" id="ctxMarkRead">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    ${Storage.isTopicRead(item.id) ? 'Przeczytane' : 'Oznacz jako przeczytane'}
                </button>
                ${item.flashcards && item.flashcards.length > 0 ? `
                    <button class="btn btn-secondary" id="ctxOpenFlashcards">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                            <line x1="6" y1="8" x2="18" y2="8"></line>
                            <line x1="6" y1="12" x2="14" y2="12"></line>
                        </svg>
                        Otwórz fiszki (${item.flashcards.length})
                    </button>
                ` : ''}
            </div>
        `;
        
        elements.contextPanel.innerHTML = html;
        
        elements.contextPanel.querySelectorAll('.context-toc-item[data-id]').forEach(el => {
            el.addEventListener('click', () => {
                Navigation.selectItem(el.dataset.id);
            });
        });
        
        document.getElementById('ctxMarkRead')?.addEventListener('click', () => markCurrentAsRead());
        document.getElementById('ctxOpenFlashcards')?.addEventListener('click', () => openFlashcardsForCurrent());
    }
    
    function renderToc(node, currentId, depth = 0) {
        let html = '';
        const items = [];
        
        if (node.topics) items.push(...node.topics);
        if (node.sections) items.push(...node.sections);
        if (node.items) items.push(...node.items);
        
        items.forEach(item => {
            const isActive = item.id === currentId;
            const isRead = Storage.isTopicRead(item.id);
            const indent = depth * 16;
            
            html += `
                <div class="context-toc-item ${isActive ? 'active' : ''} ${isRead ? 'read' : ''}" 
                     data-id="${item.id}" 
                     style="padding-left: ${12 + indent}px"
                     tabindex="0" role="treeitem" aria-selected="${isActive}">
                    <span class="toc-indicator ${isRead ? 'read' : ''}"></span>
                    <span>${escapeHtml(item.title)}</span>
                </div>
            `;
            
            if (item.topics || item.sections || item.items) {
                html += renderToc(item, currentId, depth + 1);
            }
        });
        
        return html;
    }
    
    function collectConcepts(item) {
        const concepts = new Set();
        
        if (item.fields.relatedConcepts) {
            item.fields.relatedConcepts.forEach(c => concepts.add(c));
        }
        if (item.fields.keyTakeaways) {
            item.fields.keyTakeaways.forEach(k => concepts.add(k));
        }
        
        return Array.from(concepts).slice(0, 10);
    }
    
    function findRelatedItems(item) {
        const related = [];
        const concepts = collectConcepts(item);
        
        if (concepts.length === 0) return related;
        
        structure.allItems?.forEach(other => {
            if (other.id === item.id) return;
            if (other.fields.relatedConcepts) {
                const overlap = other.fields.relatedConcepts.filter(c => concepts.has(c));
                if (overlap.length > 0) {
                    related.push({ ...other, overlapCount: overlap.length });
                }
            }
        });
        
        return related
            .sort((a, b) => b.overlapCount - a.overlapCount)
            .slice(0, 5);
    }
    
    function updateNavigationButtons(item) {
        const prev = Navigation.getPreviousItem(item.id);
        const next = Navigation.getNextItem(item.id);
        
        if (elements.prevTopic) {
            elements.prevTopic.disabled = !prev;
            elements.prevTopic.title = prev ? `Poprzednie: ${prev.title}` : 'Brak poprzedniego zagadnienia';
        }
        
        if (elements.nextTopic) {
            elements.nextTopic.disabled = !next;
            elements.nextTopic.title = next ? `Następne: ${next.title}` : 'Brak następnego zagadnienia';
        }
        
        if (elements.markRead) {
            const isRead = Storage.isTopicRead(item.id);
            elements.markRead.innerHTML = isRead 
                ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Przeczytane'
                : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Oznacz jako przeczytane';
        }
        
        if (elements.openFlashcards) {
            if (item.flashcards && item.flashcards.length > 0) {
                elements.openFlashcards.style.display = 'inline-flex';
            } else {
                elements.openFlashcards.style.display = 'none';
            }
        }
    }
    
    function goToPreviousTopic() {
        const current = Navigation.getCurrentItem();
        if (!current) return;
        
        const prev = Navigation.getPreviousItem(current.id);
        if (prev) {
            Navigation.selectItem(prev.id);
        }
    }
    
    function goToNextTopic() {
        const current = Navigation.getCurrentItem();
        if (!current) return;
        
        const next = Navigation.getNextItem(current.id);
        if (next) {
            Navigation.selectItem(next.id);
        }
    }
    
    function markCurrentAsRead() {
        const current = Navigation.getCurrentItem();
        if (!current) return;
        
        Storage.markTopicRead(current.id);
        Navigation.updateProgress();
        Progress.updateAll();
        updateNavigationButtons(current);
        updateContextPanel(current);
    }
    
    function openFlashcardsForCurrent() {
        const current = Navigation.getCurrentItem();
        if (!current) return;
        
        if (current.flashcards && current.flashcards.length > 0) {
            Flashcards.open('new', current.id);
        } else {
            Flashcards.open('new', findChapterId(current));
        }
    }
    
    function continueLearning() {
        const lastTopic = Storage.getLastOpenedTopic();
        if (lastTopic) {
            Navigation.selectItem(lastTopic);
            showTextbookView();
        } else {
            const firstItem = structure.allItems?.[0];
            if (firstItem) {
                Navigation.selectItem(firstItem.id);
                showTextbookView();
            }
        }
    }
    
    function startReview() {
        Flashcards.open('review');
    }
    
    function showDashboard() {
        elements.dashboardView?.classList.remove('hidden');
        elements.textbookView?.classList.add('hidden');
        elements.flashcardsView?.classList.add('hidden');
        
        updateContextPanel(null);
    }
    
    function showTextbookView() {
        elements.dashboardView?.classList.add('hidden');
        elements.textbookView?.classList.remove('hidden');
        elements.flashcardsView?.classList.add('hidden');
    }
    
    function toggleLeftSidebar() {
        elements.leftSidebar?.classList.toggle('open');
        elements.sidebarOverlay?.classList.toggle('active');
    }
    
    function toggleLeftSidebarCollapse() {
        const isCollapsed = elements.leftSidebar?.classList.toggle('collapsed') || false;
        elements.contentPanel?.classList.toggle('sidebar-left-collapsed', isCollapsed);
        elements.appFooter?.classList.toggle('sidebar-left-collapsed', isCollapsed);
    }
    
    function toggleRightSidebarCollapse() {
        const isCollapsed = elements.rightSidebar?.classList.toggle('collapsed') || false;
        elements.contentPanel?.classList.toggle('sidebar-right-collapsed', isCollapsed);
        elements.appFooter?.classList.toggle('sidebar-right-collapsed', isCollapsed);
    }
    
    function closeSidebars() {
        elements.leftSidebar?.classList.remove('open');
        elements.rightSidebar?.classList.remove('open');
        elements.sidebarOverlay?.classList.remove('active');
    }
    
    function toggleTheme() {
        const currentTheme = Storage.getTheme();
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        Storage.setTheme(newTheme);
    }
    
    function loadTheme() {
        const theme = Storage.getTheme();
        document.documentElement.setAttribute('data-theme', theme);
    }
    
    function handleSearch() {
        const query = elements.globalSearch?.value?.toLowerCase().trim() || '';
        
        if (query.length < 2) {
            hideSearchResults();
            return;
        }
        
        const results = structure.searchIndex
            .filter(item => item.content.includes(query))
            .slice(0, 10)
            .map(item => {
                const matchIndex = item.content.indexOf(query);
                const start = Math.max(0, matchIndex - 50);
                const end = Math.min(item.content.length, matchIndex + query.length + 50);
                let snippet = item.content.substring(start, end);
                snippet = snippet.replace(new RegExp(escapeRegExp(query), 'gi'), match => `<mark>${match}</mark>`);
                
                return {
                    ...item,
                    snippet
                };
            });
        
        renderSearchResults(results);
    }
    
    function escapeRegExp(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
    
    function renderSearchResults(results) {
        if (!elements.searchResults) return;
        
        if (results.length === 0) {
            elements.searchResults.innerHTML = '<div class="search-result-item"><div class="search-result-title">Brak wyników</div></div>';
        } else {
            elements.searchResults.innerHTML = results.map(r => `
                <div class="search-result-item" data-id="${r.id}" tabindex="0" role="option">
                    <div class="search-result-title">${r.title}</div>
                    <div class="search-result-snippet">${r.snippet}</div>
                    <div class="search-result-path">${getSearchPath(r)}</div>
                </div>
            `).join('');
            
            elements.searchResults.querySelectorAll('.search-result-item[data-id]').forEach(el => {
                el.addEventListener('click', () => {
                    Navigation.selectItem(el.dataset.id);
                    showTextbookView();
                    hideSearchResults();
                    elements.globalSearch.value = '';
                });
            });
        }
        
        elements.searchResults.classList.add('active');
    }
    
    function getSearchPath(item) {
        const parts = [];
        if (item.chapterId) {
            const chapter = structure.chapters.find(c => c.id === item.chapterId);
            if (chapter) parts.push(chapter.title);
        }
        if (item.topicId) {
            for (const chapter of structure.chapters) {
                if (chapter.topics) {
                    const topic = chapter.topics.find(t => t.id === item.topicId);
                    if (topic) parts.push(topic.title);
                }
            }
        }
        if (item.sectionId) {
            for (const chapter of structure.chapters) {
                if (chapter.topics) {
                    for (const topic of chapter.topics) {
                        if (topic.sections) {
                            const section = topic.sections.find(s => s.id === item.sectionId);
                            if (section) parts.push(section.title);
                        }
                    }
                }
            }
        }
        return parts.join(' › ');
    }
    
    function hideSearchResults() {
        elements.searchResults?.classList.remove('active');
    }
    
    function handleSearchKeydown(e) {
        if (e.key === 'Escape') {
            hideSearchResults();
            elements.globalSearch?.blur();
        }
    }
    
    function toggleUserDropdown() {
        elements.userDropdown?.classList.toggle('active');
        elements.userMenuBtn?.setAttribute('aria-expanded', elements.userDropdown?.classList.contains('active') || 'false');
    }
    
    function closeUserDropdown() {
        elements.userDropdown?.classList.remove('active');
        elements.userMenuBtn?.setAttribute('aria-expanded', 'false');
    }
    
    function exportProgress() {
        const json = Storage.exportProgress();
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ai-learning-hub-progress-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        closeUserDropdown();
        showToast('Postępy wyeksportowane');
    }
    
    function openImportModal() {
        closeUserDropdown();
        elements.importModal?.showModal();
    }
    
    function closeImportModal() {
        elements.importModal?.close();
        elements.importFile.value = '';
        document.getElementById('importPreview').style.display = 'none';
        elements.confirmImport.disabled = true;
    }
    
    function handleImportFile(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target.result);
                const preview = document.getElementById('importPreview');
                preview.innerHTML = `
                    <strong>Wersja:</strong> ${data.version || 'nieznana'}<br>
                    <strong>Data eksportu:</strong> ${data.exportedAt || 'nieznana'}<br>
                    <strong>Przeczytane zagadnienia:</strong> ${Object.keys(data.readTopics || {}).length}<br>
                    <strong>Oceny fiszek:</strong> ${Object.keys(data.flashcardRatings || {}).length}<br>
                    <strong>Historia nauki:</strong> ${(data.flashcardHistory || []).length} wpisów
                `;
                preview.style.display = 'block';
                elements.confirmImport.disabled = false;
                elements.importFile.dataset.content = event.target.result;
            } catch (err) {
                showToast('Nieprawidłowy plik JSON');
                elements.confirmImport.disabled = true;
            }
        };
        reader.readAsText(file);
    }
    
    function confirmImport() {
        const content = elements.importFile.dataset.content;
        if (content && Storage.importProgress(content)) {
            Progress.updateAll();
            Navigation.updateProgress();
            Flashcards.loadCards();
            Flashcards.updateStats();
            closeImportModal();
            showToast('Postępy zaimportowane pomyślnie');
        } else {
            showToast('Błąd importu');
        }
    }
    
    function confirmResetProgress() {
        closeUserDropdown();
        showConfirmModal(
            'Reset postępów',
            'Czy na pewno chcesz zresetować wszystkie postępy? Ta operacja jest nieodwracalna.',
            () => {
                Storage.resetProgress(true);
                Progress.updateAll();
                Navigation.updateProgress();
                Flashcards.loadCards();
                Flashcards.updateStats();
                showToast('Postępy zresetowane');
            }
        );
    }
    
    function showConfirmModal(title, message, onConfirm) {
        document.getElementById('confirmTitle').textContent = title;
        document.getElementById('confirmMessage').textContent = message;
        elements.confirmModal.dataset.action = 'reset';
        elements.confirmModal.onConfirm = onConfirm;
        elements.confirmModal?.showModal();
    }
    
    function executeConfirmedAction() {
        if (elements.confirmModal.onConfirm) {
            elements.confirmModal.onConfirm();
        }
        closeConfirmModal();
    }
    
    function closeConfirmModal() {
        elements.confirmModal?.close();
    }
    
    function handleGlobalKeydown(e) {
        if (e.key === 'Escape') {
            closeSidebars();
            closeUserDropdown();
            hideSearchResults();
            if (elements.importModal?.open) closeImportModal();
            if (elements.confirmModal?.open) closeConfirmModal();
            if (elements.flashcardsView && !elements.flashcardsView.classList.contains('hidden')) {
                Flashcards.close();
            }
        }
        
        if (e.key === 'ArrowLeft' && e.altKey) {
            goToPreviousTopic();
        }
        
        if (e.key === 'ArrowRight' && e.altKey) {
            goToNextTopic();
        }
        
        if (e.key === ' ' && e.target === document.body) {
            e.preventDefault();
            const current = Navigation.getCurrentItem();
            if (current && !elements.flashcardsView.classList.contains('hidden')) {
                Flashcards.flipCard();
            }
        }
    }
    
    function handleResize() {
        if (window.innerWidth >= 900) {
            elements.leftSidebar?.classList.remove('open');
            elements.rightSidebar?.classList.remove('open');
            elements.sidebarOverlay?.classList.remove('active');
        }
    }
    
    function showLoading(show) {
        const content = elements.textbookContent;
        if (show) {
            content.innerHTML = `
                <div class="content-placeholder loading">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                    </svg>
                    <h2>Ładowanie bazy wiedzy...</h2>
                    <p>Proszę czekać, trwa parsowanie pliku wiedza.md</p>
                </div>
            `;
        }
    }
    
    function showError(message) {
        const content = elements.textbookContent;
        content.innerHTML = `
            <div class="content-placeholder">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="15" y1="9" x2="9" y2="15"></line>
                    <line x1="9" y1="9" x2="15" y2="15"></line>
                </svg>
                <h2>Błąd ładowania</h2>
                <p>${escapeHtml(message)}</p>
                <p class="error-hint">Upewnij się, że uruchamiasz aplikację przez serwer HTTP (np. VS Code Live Server)</p>
            </div>
        `;
    }
    
    function showToast(message) {
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();
        
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            bottom: 24px;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background: var(--text-primary);
            color: var(--text-inverse);
            padding: 12px 24px;
            border-radius: var(--radius-md);
            box-shadow: var(--shadow-lg);
            z-index: 1000;
            opacity: 0;
            transition: all 0.3s ease;
        `;
        
        document.body.appendChild(toast);
        
        requestAnimationFrame(() => {
            toast.style.transform = 'translateX(-50%) translateY(0)';
            toast.style.opacity = '1';
        });
        
        setTimeout(() => {
            toast.style.transform = 'translateX(-50%) translateY(100px)';
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
    
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    return {
        init
    };
})();

document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

if (typeof module !== 'undefined' && module.exports) {
    module.exports = App;
}