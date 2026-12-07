
function GameWelcome({ onStart }) {
    return (
        <div className="popup-overlay">
            <div className="welcome-popup">

                <div className="game-logo">
                    🧠
                </div>

                <span className="welcome-tag">
                    THE MEMORY CHALLENGE
                </span>

                <h1>MEMORY MATCH</h1>

                <p className="welcome-description">
                    Challenge your brain, match the pairs
                    and become the memory master!
                </p>

                <div className="preview-cards">
                    <div className="preview-card">🍎</div>
                    <div className="preview-card">🍇</div>
                    <div className="preview-card">🍓</div>
                    <div className="preview-card">🍌</div>
                </div>

                <div className="level-preview">
                    <span>🟢 Easy</span>
                    <span>🟡 Medium</span>
                    <span>🔴 Hard</span>
                </div>

                <button
                    className="start-game-btn"
                    onClick={onStart}
                >
                    LET'S PLAY <span>→</span>
                </button>

                <small>3 LEVELS • ONE MEMORY MASTER</small>

            </div>
        </div>
    );
}

export default GameWelcome;
