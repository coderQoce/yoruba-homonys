import React, { useState, useEffect } from 'react';
import './App.css';
import yorubaWordsData from './data/yorubaHomonyms.json';

function App() {
  const [searchWord, setSearchWord] = useState('');
  const [results, setResults] = useState([]);
  const [allWords, setAllWords] = useState([]);
  const [suggestedWords, setSuggestedWords] = useState([]);

  useEffect(() => {
    
    setAllWords(yorubaWordsData);
    
 
    const getRandomWords = () => {
      const shuffled = [...yorubaWordsData].sort(() => 0.5 - Math.random());
      return shuffled.slice(0, 6); 
    };
    setSuggestedWords(getRandomWords());
  }, []);

  const handleSearch = () => {
    if (!searchWord.trim()) {
      setResults([]);
      return;
    }

    const searchTerm = searchWord.toLowerCase().trim();
    const foundWord = allWords.find(item => 
      item.word.toLowerCase() === searchTerm
    );

    if (foundWord) {
      setResults([foundWord]);
    } else {
      
      const suggestions = allWords.filter(item => 
        item.word.toLowerCase().includes(searchTerm)
      );
      setResults(suggestions);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const clearSearch = () => {
    setSearchWord('');
    setResults([]);
  };

  return (
    <div className="App">
      <header className="header">
        <h1>Yorùbá Homonyms Dictionary</h1>
        <p className="subtitle">Discover words with multiple meanings in Yorùbá language</p>
      </header>

      <main className="main-content">
        <div className="search-section">
          <div className="search-box">
            <input
              type="text"
              value={searchWord}
              onChange={(e) => setSearchWord(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a Yorùbá word (e.g., ire, oko, owo)..."
              className="search-input"
            />
            <div className="button-group">
              <button onClick={handleSearch} className="search-btn">
                Search
              </button>
              <button onClick={clearSearch} className="clear-btn">
                Clear
              </button>
            </div>
          </div>
        </div>

        {results.length > 0 ? (
          <div className="results-section">
            {results.map((wordData, index) => (
              <div key={index} className="word-card">
                <h2 className="word-title">
                  {wordData.word}
                  <span className="homonym-count">
                    {wordData.homonyms.length} meaning{wordData.homonyms.length !== 1 ? 's' : ''}
                  </span>
                </h2>
                
                <div className="homonyms-list">
                  {wordData.homonyms.map((homonym, hIndex) => (
                    <div key={hIndex} className="homonym-card">
                      <div className="homonym-header">
                        <span className="tone-marks">{homonym.tone_marks}</span>
                        <span className="part-of-speech">{homonym.part_of_speech}</span>
                      </div>
                      <p className="meaning"><strong>Meaning:</strong> {homonym.meaning}</p>
                      <p className="example"><strong>Example:</strong> "{homonym.example}"</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : searchWord ? (
          <div className="no-results">
            <p>No results found for "{searchWord}". Try another word.</p>
            {suggestedWords.length > 0 && (
              <div className="suggestions">
                <p>Try one of these:</p>
                <div className="suggestion-chips">
                  {suggestedWords.map((word, idx) => (
                    <span 
                      key={idx}
                      className="suggestion-chip"
                      onClick={() => {
                        setSearchWord(word.word);
                        setTimeout(handleSearch, 100);
                      }}
                    >
                      {word.word}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="welcome-message">
            <h2>Welcome to the Yorùbá Homonyms Explorer</h2>
            <p>Type a Yorùbá word above to discover its different meanings and pronunciations.</p>
            <div className="features">
              <div className="feature">
                <h3> Tone Marks</h3>
                <p>See how tone marks change meaning</p>
              </div>
              <div className="feature">
                <h3> Examples</h3>
                <p>Learn through contextual examples</p>
              </div>
              <div className="feature">
                <h3> Parts of Speech</h3>
                <p>Understand grammatical usage</p>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>Yorùbá Homonyms Dictionary © {new Date().getFullYear()}</p>
        <p className="footer-note">
          Note: Yorùbá is a tonal language where pitch and tone marks (á, à, é, è, etc.) change word meanings.
        </p>
      </footer>
    </div>
  );
}

export default App;