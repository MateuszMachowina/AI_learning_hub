const Storage = (function() {
    const STORAGE_KEY = 'ai-learning-hub';
    const VERSION = '1.0';
    
    const defaultState = {
        version: VERSION,
        theme: 'light',
        readTopics: {},
        flashcardRatings: {},
        flashcardHistory: [],
        lastOpenedTopic: null,
        lastOpenedChapter: null,
        studyStreak: {
            lastDate: null,
            count: 0
        },
        settings: {
            animationsEnabled: true,
            autoFlip: false,
            cardsPerSession: 20
        },
        timestamps: {
            created: Date.now(),
            updated: Date.now()
        }
    };
    
    let state = { ...defaultState };
    let listeners = new Set();
    
    function generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
    
    function notify() {
        state.timestamps.updated = Date.now();
        listeners.forEach(listener => {
            try {
                listener(state);
            } catch (e) {
                console.error('Storage listener error:', e);
            }
        });
    }
    
    function load() {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored);
                if (parsed.version === VERSION) {
                    state = { ...defaultState, ...parsed, 
                        readTopics: { ...defaultState.readTopics, ...parsed.readTopics },
                        flashcardRatings: { ...defaultState.flashcardRatings, ...parsed.flashcardRatings },
                        flashcardHistory: parsed.flashcardHistory || [],
                        studyStreak: { ...defaultState.studyStreak, ...parsed.studyStreak },
                        settings: { ...defaultState.settings, ...parsed.settings },
                        timestamps: { ...defaultState.timestamps, ...parsed.timestamps }
                    };
                } else {
                    migrate(parsed);
                }
            }
            applyTheme(state.theme);
            updateStreak();
        } catch (e) {
            console.error('Failed to load storage:', e);
            state = { ...defaultState };
        }
        return state;
    }
    
    function migrate(oldState) {
        console.log('Migrating storage from version', oldState.version, 'to', VERSION);
        state = { ...defaultState, ...oldState };
        save();
    }
    
    function save() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {
            console.error('Failed to save storage:', e);
        }
    }
    
    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
    }
    
    function updateStreak() {
        const today = new Date().toDateString();
        if (state.studyStreak.lastDate !== today) {
            const yesterday = new Date(Date.now() - 86400000).toDateString();
            if (state.studyStreak.lastDate === yesterday) {
                state.studyStreak.count += 1;
            } else if (state.studyStreak.lastDate !== today) {
                state.studyStreak.count = 1;
            }
            state.studyStreak.lastDate = today;
            save();
        }
    }
    
    function recordActivity() {
        updateStreak();
        notify();
    }
    
    return {
        load,
        save,
        
        subscribe(listener) {
            listeners.add(listener);
            return () => listeners.delete(listener);
        },
        
        getState() {
            return state;
        },
        
        getTheme() {
            return state.theme;
        },
        
        setTheme(theme) {
            state.theme = theme;
            applyTheme(theme);
            save();
            notify();
        },
        
        isTopicRead(topicId) {
            return !!state.readTopics[topicId];
        },
        
        markTopicRead(topicId) {
            if (!state.readTopics[topicId]) {
                state.readTopics[topicId] = {
                    readAt: Date.now(),
                    topicId
                };
                recordActivity();
                save();
                notify();
            }
        },
        
        getReadTopics() {
            return { ...state.readTopics };
        },
        
        getReadCount() {
            return Object.keys(state.readTopics).length;
        },
        
        getFlashcardRating(cardId) {
            return state.flashcardRatings[cardId] || null;
        },
        
        setFlashcardRating(cardId, rating) {
            const validRatings = ['unknown', 'difficult', 'known'];
            if (!validRatings.includes(rating)) {
                throw new Error('Invalid rating: ' + rating);
            }
            
            const previousRating = state.flashcardRatings[cardId];
            state.flashcardRatings[cardId] = {
                rating,
                ratedAt: Date.now(),
                previousRating
            };
            
            state.flashcardHistory.push({
                cardId,
                rating,
                timestamp: Date.now()
            });
            
            if (state.flashcardHistory.length > 1000) {
                state.flashcardHistory = state.flashcardHistory.slice(-1000);
            }
            
            recordActivity();
            save();
            notify();
            
            return previousRating;
        },
        
        getFlashcardRatings() {
            return { ...state.flashcardRatings };
        },
        
        getFlashcardStats() {
            const ratings = Object.values(state.flashcardRatings);
            return {
                total: ratings.length,
                known: ratings.filter(r => r.rating === 'known').length,
                difficult: ratings.filter(r => r.rating === 'difficult').length,
                unknown: ratings.filter(r => r.rating === 'unknown').length,
                unrated: 0
            };
        },
        
        getFlashcardHistory(limit = 50) {
            return state.flashcardHistory.slice(-limit).reverse();
        },
        
        setLastOpenedTopic(topicId, chapterId) {
            state.lastOpenedTopic = topicId;
            state.lastOpenedChapter = chapterId;
            save();
            notify();
        },
        
        getLastOpenedTopic() {
            return state.lastOpenedTopic;
        },
        
        getLastOpenedChapter() {
            return state.lastOpenedChapter;
        },
        
        getStreak() {
            return { ...state.studyStreak };
        },
        
        getSettings() {
            return { ...state.settings };
        },
        
        updateSettings(settings) {
            state.settings = { ...state.settings, ...settings };
            save();
            notify();
        },
        
        exportProgress() {
            const exportData = {
                version: VERSION,
                exportedAt: new Date().toISOString(),
                readTopics: state.readTopics,
                flashcardRatings: state.flashcardRatings,
                flashcardHistory: state.flashcardHistory,
                studyStreak: state.studyStreak,
                settings: state.settings
            };
            return JSON.stringify(exportData, null, 2);
        },
        
        importProgress(jsonString) {
            try {
                const data = JSON.parse(jsonString);
                if (!data.version) {
                    throw new Error('Invalid export format');
                }
                
                state.readTopics = data.readTopics || {};
                state.flashcardRatings = data.flashcardRatings || {};
                state.flashcardHistory = data.flashcardHistory || [];
                state.studyStreak = data.studyStreak || defaultState.studyStreak;
                state.settings = { ...defaultState.settings, ...data.settings };
                
                save();
                notify();
                return true;
            } catch (e) {
                console.error('Import failed:', e);
                return false;
            }
        },
        
        resetProgress(confirm = false) {
            if (!confirm) return false;
            
            state = { ...defaultState };
            applyTheme(state.theme);
            save();
            notify();
            return true;
        },
        
        getChapterProgress(chapterId, topicIds) {
            if (!topicIds || topicIds.length === 0) return { read: 0, total: 0, percent: 0 };
            
            const read = topicIds.filter(id => state.readTopics[id]).length;
            const total = topicIds.length;
            return {
                read,
                total,
                percent: total > 0 ? Math.round((read / total) * 100) : 0
            };
        },
        
        getTopicProgress(topicId, cardIds) {
            if (!cardIds || cardIds.length === 0) return { rated: 0, total: 0, percent: 0, mastered: 0 };
            
            const ratings = cardIds.map(id => state.flashcardRatings[id]).filter(Boolean);
            const rated = ratings.length;
            const total = cardIds.length;
            const mastered = ratings.filter(r => r.rating === 'known').length;
            
            return {
                rated,
                total,
                percent: total > 0 ? Math.round((rated / total) * 100) : 0,
                mastered
            };
        }
    };
})();

if (typeof module !== 'undefined' && module.exports) {
    module.exports = Storage;
}