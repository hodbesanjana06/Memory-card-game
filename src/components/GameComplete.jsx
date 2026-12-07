
function GameComplete({ moves, time, onPlayAgain }) {
    return (
        <div className="popup-overlay">
            <div className="complete-popup">

                <div className="trophy-icon">
                    🏆
                </div>

                <span className="complete-tag">
                    MEMORY MASTER
                </span>

                <h1>YOU DID IT!</h1>

                <p className="complete-description">
                    Congratulations! You completed all 3 levels.
                    Your memory skills are amazing!
                </p>

                <div className="complete-stats">

                    <div className="complete-stat">
                        <span>🎯</span>
                        <h3>{moves}</h3>
                        <p>Total Moves</p>
                    </div>

                    <div className="complete-stat">
                        <span>⏱️</span>
                        <h3>{time}</h3>
                        <p>Total Time</p>
                    </div>

                </div>

                <button
                    className="play-again-btn"
                    onClick={onPlayAgain}
                >
                    PLAY AGAIN ↻
                </button>

                <small>YOU ARE A MEMORY MASTER!</small>

            </div>
        </div>
    );
}

export default GameComplete;
