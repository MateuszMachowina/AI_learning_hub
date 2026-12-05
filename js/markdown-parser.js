const MarkdownParser = (function() {
    let marked = null;
    
    function initMarked() {
        if (typeof window !== 'undefined' && window.marked) {
            marked = window.marked;
            marked.setOptions({
                breaks: true,
                gfm: true,
                headerIds: false,
                mangle: false
            });
        }
    }
    
    function parseMarkdown(content) {
        if (!marked) initMarked();
        
        const lines = content.split('\n');
        const structure = {
            courseId: '',
            version: '',
            language: '',
            title: '',
            chapters: []
        };
        
        let currentChapter = null;
        let currentTopic = null;
        let currentSection = null;
        let currentItem = null;
        
        let inItemContent = false;
        let itemContentBuffer = [];
        let currentField = null;
        let fieldBuffer = [];
        
        const fieldPatterns = {
            'definicja': 'definition',
            'wyjaśnienie': 'explanation',
            'przykład': 'example',
            'zastosowanie': 'businessApplication',
            'powiązane pojęcia': 'relatedConcepts',
            'najważniejsze wnioski': 'keyTakeaways',
            'ograniczenia i ryzyka': 'limitations',
            'koszty i wydajność': 'costs',
            'znaczenie biznesowe': 'businessSignificance',
            'mechanizm techniczny': 'technicalMechanism',
            'zastosowanie w ai': 'aiApplication',
            'wstęp strategiczny': 'strategicIntro',
            'tabela porównawcza': 'comparisonTable',
            'studium przypadków': 'caseStudies',
            'harmonogram wdrożenia': 'deploymentSchedule',
            'kluczowe daty': 'keyDates',
            'cztery klasy ryzyka': 'riskClasses',
            'model operacyjny': 'operationalModel',
            'inżynieria produkcyjna': 'productionEngineering'
        };
        
        function flushFieldBuffer() {
            if (currentField && fieldBuffer.length > 0 && currentItem) {
                const content = fieldBuffer.join('\n').trim();
                if (content) {
                    if (currentField === 'relatedConcepts') {
                        currentItem[currentField] = content.split('\n')
                            .map(line => line.replace(/^[-*]\s*/, '').trim())
                            .filter(Boolean);
                    } else if (currentField === 'keyTakeaways') {
                        currentItem[currentField] = content.split('\n')
                            .map(line => line.replace(/^[-*]\s*/, '').trim())
                            .filter(Boolean);
                    } else {
                        currentItem[currentField] = content;
                    }
                }
            }
            fieldBuffer = [];
            currentField = null;
        }
        
        function flushItemContent() {
            if (inItemContent && currentItem) {
                flushFieldBuffer();
                if (itemContentBuffer.length > 0) {
                    const content = itemContentBuffer.join('\n').trim();
                    if (content && !currentItem.fullContent) {
                        currentItem.fullContent = content;
                    }
                }
                itemContentBuffer = [];
                inItemContent = false;
            }
        }
        
        function createChapter(title, anchor) {
            flushItemContent();
            currentChapter = {
                id: anchor || generateId(title),
                title: cleanTitle(title),
                anchor: anchor,
                topics: [],
                order: structure.chapters.length
            };
            structure.chapters.push(currentChapter);
            currentTopic = null;
            currentSection = null;
            currentItem = null;
        }
        
        function createTopic(title, anchor) {
            flushItemContent();
            if (!currentChapter) return;
            currentTopic = {
                id: anchor || generateId(title),
                title: cleanTitle(title),
                anchor: anchor,
                sections: [],
                order: currentChapter.topics.length
            };
            currentChapter.topics.push(currentTopic);
            currentSection = null;
            currentItem = null;
        }
        
        function createSection(title, anchor) {
            flushItemContent();
            if (!currentTopic) return;
            currentSection = {
                id: anchor || generateId(title),
                title: cleanTitle(title),
                anchor: anchor,
                items: [],
                order: currentTopic.sections.length
            };
            currentTopic.sections.push(currentSection);
            currentItem = null;
        }
        
        function createItem(title, anchor) {
            flushItemContent();
            const parent = currentSection || currentTopic || currentChapter;
            if (!parent) return;
            
            currentItem = {
                id: anchor || generateId(title),
                title: cleanTitle(title),
                anchor: anchor,
                type: 'item',
                fields: {},
                flashcards: [],
                order: (parent.items || parent.topics || parent.sections).length
            };
            
            if (parent.items) {
                parent.items.push(currentItem);
            } else if (parent.topics) {
                parent.topics.push(currentItem);
            } else if (parent.sections) {
                parent.sections.push(currentItem);
            }
            
            inItemContent = true;
        }
        
        function generateId(text) {
            return text.toLowerCase()
                .replace(/[^a-z0-9ąćęłńóśźż]+/g, '-')
                .replace(^-|-$/g, '')
                .substring(0, 50);
        }
        
        function cleanTitle(title) {
            return title
                .replace(/^\d+[\.\)]\s*/, '')
                .replace(/^(Rozdział|Temat|Sekcja|Zagadnienie)\s+\d+[\.:]\s*/i, '')
                .trim();
        }
        
        function parseFlashcards(text) {
            const flashcards = [];
            const lines = text.split('\n');
            let currentCard = null;
            
            for (const line of lines) {
                const trimmed = line.trim();
                if (!trimmed) continue;
                
                const match = trimmed.match(/^F\d+\s*[–-]\s*(.+?)\s*Pytanie:\s*(.+?)\s*Odpowiedź:\s*(.+)$/i);
                if (match) {
                    if (currentCard) {
                        flashcards.push(currentCard);
                    }
                    currentCard = {
                        id: generateId(match[2]),
                        category: match[1].trim(),
                        question: match[2].trim(),
                        answer: match[3].trim()
                    };
                } else if (currentCard && trimmed.startsWith('Odpowiedź:')) {
                    currentCard.answer += ' ' + trimmed.replace('Odpowiedź:', '').trim();
                } else if (currentCard) {
                    currentCard.answer += ' ' + trimmed;
                }
            }
            
            if (currentCard) {
                flashcards.push(currentCard);
            }
            
            return flashcards;
        }
        
        for (let i = 0; i < lines.length; i++) {
            let line = lines[i];
            const trimmed = line.trim();
            
            if (!trimmed) {
                if (inItemContent) {
                    itemContentBuffer.push('');
                }
                continue;
            }
            
            if (i === 0 && trimmed.startsWith('course_id:')) {
                const parts = trimmed.split(' ');
                structure.courseId = parts[1] || '';
                structure.version = parts[3] || '';
                structure.language = parts[5] || '';
                continue;
            }
            
            if (trimmed.startsWith('# ')) {
                const anchorMatch = trimmed.match(/<a id="([^"]+)">/);
                const anchor = anchorMatch ? anchorMatch[1] : null;
                const title = trimmed.replace(/^#\s*/, '').replace(/<a id="[^"]+">/, '').trim();
                structure.title = title;
                continue;
            }
            
            if (trimmed.startsWith('## ')) {
                const anchorMatch = trimmed.match(/<a id="([^"]+)">/);
                const anchor = anchorMatch ? anchorMatch[1] : null;
                const title = trimmed.replace(/^##\s*/, '').replace(/<a id="[^"]+">/, '').trim();
                createChapter(title, anchor);
                continue;
            }
            
            if (trimmed.startsWith('### ')) {
                const anchorMatch = trimmed.match(/<a id="([^"]+)">/);
                const anchor = anchorMatch ? anchorMatch[1] : null;
                const title = trimmed.replace(/^###\s*/, '').replace(/<a id="[^"]+">/, '').trim();
                createTopic(title, anchor);
                continue;
            }
            
            if (trimmed.startsWith('#### ')) {
                const anchorMatch = trimmed.match(/<a id="([^"]+)">/);
                const anchor = anchorMatch ? anchorMatch[1] : null;
                let title = trimmed.replace(/^####\s*/, '').replace(/<a id="[^"]+">/, '').trim();
                
                if (title.startsWith('Zagadnienie:') || title.startsWith('Zagadnienie ')) {
                    title = title.replace(/^Zagadnienie[:\s]+/i, '').trim();
                    createItem(title, anchor);
                } else {
                    createSection(title, anchor);
                }
                continue;
            }
            
            if (trimmed.startsWith('##### ')) {
                const anchorMatch = trimmed.match(/<a id="([^"]+)">/);
                const anchor = anchorMatch ? anchorMatch[1] : null;
                const title = trimmed.replace(/^#####\s*/, '').replace(/<a id="[^"]+">/, '').trim();
                createItem(title, anchor);
                continue;
            }
            
            if (inItemContent && currentItem) {
                const lowerTrimmed = trimmed.toLowerCase();
                let matchedField = null;
                
                for (const [pattern, field] of Object.entries(fieldPatterns)) {
                    if (lowerTrimmed === pattern || lowerTrimmed.startsWith(pattern + ':') || lowerTrimmed.startsWith(pattern + ' ')) {
                        matchedField = field;
                        break;
                    }
                }
                
                if (matchedField) {
                    flushFieldBuffer();
                    currentField = matchedField;
                    const content = trimmed.replace(new RegExp('^' + matchedField + '[:\\s]*', 'i'), '').trim();
                    if (content) fieldBuffer.push(content);
                } else if (currentField) {
                    fieldBuffer.push(trimmed);
                } else {
                    itemContentBuffer.push(trimmed);
                }
                continue;
            }
            
            if (trimmed.startsWith('ID:')) {
                if (currentItem) {
                    currentItem.id = trimmed.replace('ID:', '').trim();
                }
                continue;
            }
            
            if (trimmed.startsWith('Fiszki') || trimmed.match(/^\d+\.\s*Fiszki/)) {
                let flashcardContent = '';
                for (let j = i + 1; j < lines.length; j++) {
                    if (lines[j].trim().startsWith('## ') || lines[j].trim().startsWith('### ') || lines[j].trim().startsWith('#### ') || lines[j].trim().startsWith('##### ') || lines[j].trim().startsWith('# ')) {
                        break;
                    }
                    flashcardContent += lines[j] + '\n';
                }
                if (currentItem) {
                    currentItem.flashcards = parseFlashcards(flashcardContent);
                }
                continue;
            }
            
            if (trimmed.startsWith('Tabela Porównawcza') || trimmed.startsWith('Tabele Porównawcze')) {
                if (currentItem) {
                    let tableContent = '';
                    for (let j = i; j < lines.length; j++) {
                        if (lines[j].trim().startsWith('## ') || lines[j].trim().startsWith('### ') || lines[j].trim().startsWith('#### ') || lines[j].trim().startsWith('##### ') || lines[j].trim().startsWith('# ')) {
                            break;
                        }
                        tableContent += lines[j] + '\n';
                    }
                    currentItem.fields.comparisonTable = tableContent.trim();
                }
                continue;
            }
        }
        
        flushItemContent();
        
        function assignIds(node, prefix = '') {
            if (!node.id) {
                node.id = prefix + generateId(node.title);
            }
            
            const newPrefix = node.id + '-';
            
            if (node.topics) {
                node.topics.forEach((topic, idx) => assignIds(topic, newPrefix + 't' + idx + '-'));
            }
            if (node.sections) {
                node.sections.forEach((section, idx) => assignIds(section, newPrefix + 's' + idx + '-'));
            }
            if (node.items) {
                node.items.forEach((item, idx) => assignIds(item, newPrefix + 'i' + idx + '-'));
            }
        }
        
        structure.chapters.forEach((chapter, idx) => assignIds(chapter, 'c' + idx + '-'));
        
        function flattenItems(node, items = []) {
            if (node.type === 'item' || (node.items && node.items.length > 0)) {
                if (node.type === 'item') {
                    items.push(node);
                }
            }
            if (node.topics) node.topics.forEach(t => flattenItems(t, items));
            if (node.sections) node.sections.forEach(s => flattenItems(s, items));
            if (node.items) node.items.forEach(i => flattenItems(i, items));
            return items;
        }
        
        structure.allItems = flattenItems({ topics: structure.chapters });
        
        function buildSearchIndex() {
            const index = [];
            structure.allItems.forEach(item => {
                const searchableText = [
                    item.title,
                    item.fields.definition || '',
                    item.fields.explanation || '',
                    item.fields.example || '',
                    item.fields.businessApplication || '',
                    ...(item.fields.relatedConcepts || []),
                    ...(item.fields.keyTakeaways || [])
                ].join(' ').toLowerCase();
                
                index.push({
                    id: item.id,
                    title: item.title,
                    chapterId: findChapterId(item),
                    topicId: findTopicId(item),
                    sectionId: findSectionId(item),
                    content: searchableText
                });
            });
            return index;
        }
        
        function findChapterId(item) {
            for (const chapter of structure.chapters) {
                if (findInTree(chapter, item.id)) return chapter.id;
            }
            return null;
        }
        
        function findTopicId(item) {
            for (const chapter of structure.chapters) {
                if (chapter.topics) {
                    for (const topic of chapter.topics) {
                        if (findInTree(topic, item.id)) return topic.id;
                    }
                }
            }
            return null;
        }
        
        function findSectionId(item) {
            for (const chapter of structure.chapters) {
                if (chapter.topics) {
                    for (const topic of chapter.topics) {
                        if (topic.sections) {
                            for (const section of topic.sections) {
                                if (findInTree(section, item.id)) return section.id;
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
        
        structure.searchIndex = buildSearchIndex();
        
        return structure;
    }
    
    function renderMarkdown(text) {
        if (!marked) initMarked();
        if (!text) return '';
        
        const html = marked.parse(text);
        return DOMPurify.sanitize(html, {
            ADD_TAGS: ['details', 'summary'],
            ADD_ATTR: ['open']
        });
    }
    
    function renderItemContent(item) {
        const sections = [];
        
        if (item.fields.definition) {
            sections.push({
                title: 'Definicja',
                content: renderMarkdown(item.fields.definition),
                class: 'definition'
            });
        }
        
        if (item.fields.explanation) {
            sections.push({
                title: 'Szczegółowe wyjaśnienie',
                content: renderMarkdown(item.fields.explanation),
                class: 'explanation'
            });
        }
        
        if (item.fields.technicalMechanism) {
            sections.push({
                title: 'Jak działa?',
                content: renderMarkdown(item.fields.technicalMechanism),
                class: 'mechanism'
            });
        }
        
        if (item.fields.example) {
            sections.push({
                title: 'Przykład praktyczny',
                content: renderMarkdown(item.fields.example),
                class: 'example'
            });
        }
        
        if (item.fields.businessApplication) {
            sections.push({
                title: 'Zastosowanie biznesowe',
                content: renderMarkdown(item.fields.businessApplication),
                class: 'business'
            });
        }
        
        if (item.fields.limitations) {
            sections.push({
                title: 'Ograniczenia i ryzyka',
                content: renderMarkdown(item.fields.limitations),
                class: 'limitations'
            });
        }
        
        if (item.fields.costs) {
            sections.push({
                title: 'Koszty i wydajność',
                content: renderMarkdown(item.fields.costs),
                class: 'costs'
            });
        }
        
        if (item.fields.businessSignificance) {
            sections.push({
                title: 'Znaczenie biznesowe',
                content: renderMarkdown(item.fields.businessSignificance),
                class: 'significance'
            });
        }
        
        if (item.fields.strategicIntro) {
            sections.unshift({
                title: 'Wstęp strategiczny',
                content: renderMarkdown(item.fields.strategicIntro),
                class: 'intro'
            });
        }
        
        if (item.fields.relatedConcepts && item.fields.relatedConcepts.length > 0) {
            sections.push({
                title: 'Powiązane pojęcia',
                content: renderMarkdown(item.fields.relatedConcepts.map(c => `- ${c}`).join('\n')),
                class: 'related'
            });
        }
        
        if (item.fields.keyTakeaways && item.fields.keyTakeaways.length > 0) {
            sections.push({
                title: 'Najważniejsze informacje do zapamiętania',
                content: renderMarkdown(item.fields.keyTakeaways.map(k => `- ${k}`).join('\n')),
                class: 'takeaways'
            });
        }
        
        if (item.fields.comparisonTable) {
            sections.push({
                title: 'Tabela porównawcza',
                content: renderTable(item.fields.comparisonTable),
                class: 'comparison-table'
            });
        }
        
        return sections;
    }
    
    function renderTable(text) {
        const lines = text.trim().split('\n');
        if (lines.length < 2) return '<pre>' + text + '</pre>';
        
        const headers = lines[0].split('\t').map(h => h.trim());
        const rows = lines.slice(1).map(line => line.split('\t').map(c => c.trim()));
        
        let html = '<div class="table-container"><table><thead><tr>';
        headers.forEach(h => html += '<th>' + escapeHtml(h) + '</th>');
        html += '</tr></thead><tbody>';
        
        rows.forEach(row => {
            html += '<tr>';
            row.forEach(cell => html += '<td>' + escapeHtml(cell) + '</td>');
            html += '</tr>';
        });
        
        html += '</tbody></table></div>';
        return html;
    }
    
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    return {
        parseMarkdown,
        renderMarkdown,
        renderItemContent
    };
})();

if (typeof module !== 'undefined' && module.exports) {
    module.exports = MarkdownParser;
}