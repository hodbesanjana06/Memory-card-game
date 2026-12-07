
function GameResult({ moves, time, level, onNextLevel, isLastLevel }) {
    return (
        <div className="win-message">
            {isLastLevel ? (
                <>
                    <h2>🏆 Congratulations!</h2>
                    <p>You completed all levels!</p>
                </>
            ) : (
                <>
                    <h2>🎉 Level Completed!</h2>
                    <p>You completed Level {level}!</p>
                </>
            )}

            <p>Moves: {moves}</p>
            <p>Time: {time}</p>

            {!isLastLevel && (
                <button onClick={onNextLevel}>
                    Next Level →
                </button>
            )}
        </div>
    );
}

export default GameResult;
