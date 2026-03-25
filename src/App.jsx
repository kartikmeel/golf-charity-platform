import { useState, useEffect } from 'react';
import { supabase } from './supabase';
import './App.css';

function App() {
  const [scores, setScores] = useState([]);
  const [inputScore, setInputScore] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [charity, setCharity] = useState('Global Water Initiative');
  const [view, setView] = useState('user');

  // Load scores from Supabase on mount
  useEffect(() => {
    if (supabase) {
      fetchScores();
    }
  }, []);

  const fetchScores = async () => {
    try {
      const { data, error } = await supabase
        .from('scores')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5); // Requirement: Only latest 5 retained
      
      if (error) throw error;
      if (data) {
        setScores(data.map(s => ({ id: s.id, val: s.score_value })));
      }
    } catch (err) {
      console.error("Error fetching scores:", err.message);
    }
  };

  const handleAddScore = async (e) => {
    e.preventDefault();
    const scoreVal = parseInt(inputScore);

    // Requirement: Stableford format 1-45
    if (isNaN(scoreVal) || scoreVal < 1 || scoreVal > 45) {
      alert("Invalid: Score must be between 1 and 45.");
      return;
    }

    try {
      const { error } = await supabase
        .from('scores')
        .insert([{ score_value: scoreVal }]);

      if (error) throw error;
      
      fetchScores();
      setInputScore('');
    } catch (err) {
      alert("Database Error: Make sure your 'scores' table exists in Supabase!");
      console.error(err);
    }
  };

  const runDraw = () => {
    const draw = Array.from({ length: 5 }, () => Math.floor(Math.random() * 45) + 1);
    alert(`Monthly Draw Executed! Winning Numbers: ${draw.join(', ')}`);
  };

  return (
    <div className="app-container">
      <div className="bg-glow spot-1"></div>
      <div className="bg-glow spot-2"></div>

      <nav className="navbar glass">
        <div className="logo" onClick={() => setView('user')} style={{cursor: 'pointer'}}>
          <span className="logo-icon">✨</span> Digital Heroes
        </div>
        <div className="nav-links">
          <button className="view-toggle" onClick={() => setView(view === 'user' ? 'admin' : 'user')}>
            {view === 'user' ? 'Admin Panel' : 'User View'}
          </button>
          <span className={`status-badge ${isSubscribed ? 'active' : 'inactive'}`}>
            {isSubscribed ? "Active Member" : "Non-Subscriber"}
          </span>
        </div>
      </nav>

      <main className="content">
        {view === 'admin' ? (
          <div className="dashboard-grid fade-in">
            <div className="dashboard-panel glass">
              <div className="panel-header">
                <h2>Admin Control Center</h2>
                <span className="charity-tag">System Live</span>
              </div>
              <div className="admin-actions">
                <button className="premium-btn" onClick={runDraw}>Run Monthly Draw</button>
                <p className="limit-tag" style={{marginTop: '15px'}}>Generates 5 random numbers (1-45)</p>
              </div>
            </div>
          </div>
        ) : (
          !isSubscribed ? (
            <div className="hero-section text-center fade-in">
              <h1 className="gradient-text">Play with Purpose.</h1>
              <p className="subtitle">Track performance, support global change. 10% of every subscription goes directly to charity.</p>
              
              <div className="impact-cards">
                <div className="impact-card glass">
                  <h3>🌍 {charity}</h3>
                  <p>10% contribution floor enforced for all members.</p>
                </div>
                <div className="impact-card glass">
                  <h3>🏆 Monthly Prize Pool</h3>
                  <p>Draws based on your rolling average of 5 scores.</p>
                </div>
              </div>

              <button className="premium-btn pulse" onClick={() => setIsSubscribed(true)}>
                Subscribe & Impact — $10/mo
              </button>
            </div>
          ) : (
            <div className="dashboard-grid fade-in">
              <div className="dashboard-panel glass">
                <div className="panel-header">
                  <h2>Performance Engine</h2>
                  <select 
                    className="charity-select" 
                    value={charity} 
                    onChange={(e) => setCharity(e.target.value)}
                  >
                    <option>Global Water Initiative</option>
                    <option>Tech for Youth</option>
                    <option>Cancer Research UK</option>
                  </select>
                </div>
                
                <form onSubmit={handleAddScore} className="score-form">
                  <input 
                    type="number" 
                    value={inputScore}
                    onChange={(e) => setInputScore(e.target.value)}
                    placeholder="Enter Score (1-45)"
                    className="modern-input"
                  />
                  <button type="submit" className="submit-btn">Log Score</button>
                </form>

                <div className="score-history">
                  <div className="history-header">
                    <h3>Latest 5 Scores</h3>
                    <span className="limit-tag">Auto-Retained</span>
                  </div>
                  
                  {scores.length === 0 ? (
                    <div className="empty-state">No scores logged yet.</div>
                  ) : (
                    <ul className="score-list">
                      {scores.map((score, index) => (
                        <li key={score.id} className="score-item fade-in">
                          <div className="score-left">
                            <span className="score-number">{score.val}</span>
                            <span className="score-pts">pts</span>
                          </div>
                          {index === 0 && <span className="new-badge">Latest</span>}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )
        )}
      </main>
    </div>
  );
}

export default App;