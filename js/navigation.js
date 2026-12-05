const Navigation = (function() {
    let structure = null;
    let currentItemId = null;
    let expandedChapters = new Set();
    let expandedTopics = new Set();
    let expandedSections = new Set();
    let onItemSelectCallback = null;
    let onProgressUpdateCallback = null;
    
    function init(data, callbacks) {
        structure = data;
        onItemSelectCallback = callbacks.onItemSelect;
        onProgressUpdateCallback = callbacks.onProgressUpdate;
        
        expandedChapters = new Set(structure.chapters.map(c => c.id));
        
        render();
        setupEventListeners();
    }
    
    function setupEventListeners() {
        const tree = document.getElementById('navigationTree');
        if (!tree) return;
        
        tree.addEventListener('click', handleClick);
    }
    
    function handleClick(e) {
        const expandBtn = e.target.closest('.nav-expand');
        if (expandBtn) {
            const header = expandBtn.closest('.nav-chapter-header, .nav-topic-header, .nav-section-header');
            if (header) {
                const id = header.dataset.id;
                const type = header.dataset.type;
                toggleExpand(type, id);
                return;
            }
        }
        
        const item = e.target.closest('.nav-item');
        if (item) {
            const id = item.dataset.id;
            selectItem(id);
        }
    }
    
    function toggleExpand(type, id) {
        switch (type) {
            case 'chapter':
                if (expandedChapters.has(id)) {
                    expandedChapters.delete(id);
                } else {
                    expandedChapters.add(id);
                }
                break;
            case 'topic':
                if (expandedTopics.has(id)) {
                    expandedTopics.delete(id);
                } else {
                    expandedTopics.add(id);
                }
                break;
            case 'section':
                if (expandedSections.has(id)) {
                    expandedSections.delete(id);
                } else {
                    expandedSections.add(id);
                }
                break;
        }
        render();
    }
    
    function selectItem(id) {
        currentItemId = id;
        render();
        if (onItemSelectCallback) {
            const item = findItemById(id);
            onItemSelectCallback(item);
        }
    }
    
    function findItemById(id, nodes = null) {
        if (!nodes) nodes = structure.chapters;
        
        for (const node of nodes) {
            if (node.id === id) return node;
            if (node.topics) {
                const found = findItemById(id, node.topics);
                if (found) return found;
            }
            if (node.sections) {
                const found = findItemById(id, node.sections);
                if (found) return found;
            }
            if (node.items) {
                const found = findItemById(id, node.items);
                if (found) return found;
            }
        }
        return null;
    }
    
    function getItemPath(itemId) {
        const path = { chapter: null, topic: null, section: null, item: null };
        
        function traverse(nodes, currentPath) {
            for (const node of nodes) {
                const newPath = { ...currentPath };
                
                if (node.type !== 'item' && node.topics) {
                    newPath.chapter = node;
                } else if (node.topics) {
                    newPath.topic = node;
                } else if (node.sections) {
                    newPath.section = node;
                } else if (node.items || node.type === 'item') {
                    newPath.item = node;
                }
                
                if (node.id === itemId) {
                    return newPath;
                }
                
                if (node.topics) {
                    const found = traverse(node.topics, newPath);
                    if (found) return found;
                }
                if (node.sections) {
                    const found = traverse(node.sections, newPath);
                    if (found) return found;
                }
                if (node.items) {
                    const found = traverse(node.items, newPath);
                    if (found) return found;
                }
            }
            return null;
        }
        
        return traverse(structure.chapters, path);
    }
    
    function getAllItemIdsInChapter(chapterId) {
        const ids = [];
        const chapter = findItemById(chapterId);
        if (!chapter) return ids;
        
        function collect(node) {
            if (node.type === 'item') {
                ids.push(node.id);
            }
            if (node.topics) node.topics.forEach(collect);
            if (node.sections) node.sections.forEach(collect);
            if (node.items) node.items.forEach(collect);
        }
        
        collect(chapter);
        return ids;
    }
    
    function getAllItemIdsInTopic(topicId) {
        const ids = [];
        const topic = findItemById(topicId);
        if (!topic) return ids;
        
        function collect(node) {
            if (node.type === 'item') {
                ids.push(node.id);
            }
            if (node.sections) node.sections.forEach(collect);
            if (node.items) node.items.forEach(collect);
        }
        
        collect(topic);
        return ids;
    }
    
    function getAllItemIdsInSection(sectionId) {
        const ids = [];
        const section = findItemById(sectionId);
        if (!section) return ids;
        
        function collect(node) {
            if (node.type === 'item') {
                ids.push(node.id);
            }
            if (node.items) node.items.forEach(collect);
        }
        
        collect(section);
        return ids;
    }
    
    function getPreviousItem(currentId) {
        const allItems = structure.allItems || [];
        const index = allItems.findIndex(item => item.id === currentId);
        if (index > 0) return allItems[index - 1];
        return null;
    }
    
    function getNextItem(currentId) {
        const allItems = structure.allItems || [];
        const index = allItems.findIndex(item => item.id === currentId);
        if (index >= 0 && index < allItems.length - 1) return allItems[index + 1];
        return null;
    }
    
    function render() {
        const tree = document.getElementById('navigationTree');
        if (!tree || !structure) return;
        
        tree.innerHTML = structure.chapters.map(renderChapter).join('');
    }
    
    function renderChapter(chapter) {
        const isExpanded = expandedChapters.has(chapter.id);
        const progress = calculateChapterProgress(chapter);
        
        return `
            <div class="nav-chapter" data-id="${chapter.id}">
                <div class="nav-chapter-header" data-type="chapter" data-id="${chapter.id}">
                    <span class="nav-expand ${isExpanded ? 'expanded' : ''}">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    </span>
                    <span class="nav-title">${escapeHtml(chapter.title)}</span>
                    <span class="nav-progress">${progress.read}/${progress.total}</span>
                </div>
                <div class="nav-chapter-content ${isExpanded ? 'expanded' : ''}">
                    ${chapter.topics.map(renderTopic).join('')}
                </div>
            </div>
        `;
    }
    
    function renderTopic(topic) {
        const isExpanded = expandedTopics.has(topic.id);
        const progress = calculateTopicProgress(topic);
        
        return `
            <div class="nav-topic" data-id="${topic.id}">
                <div class="nav-topic-header" data-type="topic" data-id="${topic.id}">
                    <span class="nav-expand ${isExpanded ? 'expanded' : ''}">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    </span>
                    <span class="nav-title">${escapeHtml(topic.title)}</span>
                    <span class="nav-progress">${progress.read}/${progress.total}</span>
                </div>
                <div class="nav-topic-content ${isExpanded ? 'expanded' : ''}">
                    ${topic.sections.map(renderSection).join('')}
                </div>
            </div>
        `;
    }
    
    function renderSection(section) {
        const isExpanded = expandedSections.has(section.id);
        
        return `
            <div class="nav-section" data-id="${section.id}">
                <div class="nav-section-header" data-type="section" data-id="${section.id}">
                    <span class="nav-expand ${isExpanded ? 'expanded' : ''}">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    </span>
                    <span class="nav-title">${escapeHtml(section.title)}</span>
                </div>
                <div class="nav-section-content ${isExpanded ? 'expanded' : ''}">
                    ${section.items.map(renderItem).join('')}
                </div>
            </div>
        `;
    }
    
    function renderItem(item) {
        const isRead = Storage.isTopicRead(item.id);
        const isActive = currentItemId === item.id;
        
        return `
            <div class="nav-item ${isRead ? 'read' : ''} ${isActive ? 'active' : ''}" data-id="${item.id}" tabindex="0" role="treeitem" aria-selected="${isActive}" aria-current="${isActive ? 'true' : 'false'}">
                <span class="nav-item-title">${escapeHtml(item.title)}</span>
            </div>
        `;
    }
    
    function calculateChapterProgress(chapter) {
        const itemIds = getAllItemIdsInChapter(chapter.id);
        return Storage.getChapterProgress(chapter.id, itemIds);
    }
    
    function calculateTopicProgress(topic) {
        const itemIds = getAllItemIdsInTopic(topic.id);
        const chapter = findParentChapter(topic.id);
        return Storage.getChapterProgress(topic.id, itemIds);
    }
    
    function findParentChapter(nodeId) {
        for (const chapter of structure.chapters) {
            if (findInTree(chapter, nodeId)) return chapter;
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
    
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    function updateProgress() {
        if (onProgressUpdateCallback) {
            onProgressUpdateCallback();
        }
        render();
    }
    
    function getCurrentItem() {
        return currentItemId ? findItemById(currentItemId) : null;
    }
    
    function setCurrentItem(itemId) {
        currentItemId = itemId;
        render();
    }
    
    function expandPathToItem(itemId) {
        const path = getItemPath(itemId);
        if (path.chapter) expandedChapters.add(path.chapter.id);
        if (path.topic) expandedTopics.add(path.topic.id);
        if (path.section) expandedSections.add(path.section.id);
        render();
    }
    
    function collapseAll() {
        expandedChapters.clear();
        expandedTopics.clear();
        expandedSections.clear();
        render();
    }
    
    function expandAll() {
        structure.chapters.forEach(c => {
            expandedChapters.add(c.id);
            c.topics?.forEach(t => expandedTopics.add(t.id));
            t.sections?.forEach(s => expandedSections.add(s.id));
        });
        render();
    }
    
    return {
        init,
        selectItem,
        getCurrentItem,
        setCurrentItem,
        getPreviousItem,
        getNextItem,
        getItemPath,
        expandPathToItem,
        collapseAll,
        expandAll,
        updateProgress,
        findItemById
    };
})();

if (typeof module !== 'undefined' && module.exports) {
    module.exports = Navigation;
}