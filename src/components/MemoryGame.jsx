
import { useState, useEffect } from "react";
import "../styles/MemoryGame.css";

import GameCard from "./GameCard";
import GameResult from "./GameResult";
import GameWelcome from "./GameWelcome";
import GameComplete from "./GameComplete";

function shuffleCards(cards) {
    return [...cards].sort(() => Math.random() - 0.5);
}

const levels = {
    1: {
        name: "Easy",
        emojis: ["🍎", "🍌", "🍇", "🍓"]
    },
    2: {
        name: "Medium",
        emojis: ["🍎", "🍌", "🍇", "🍓", "🍒", "🥝", "🍍", "🥭"]
    },
    3: {
        name: "Hard",
        emojis: [
            "🍎", "🍌", "🍇", "🍓", "🍒", "🥝",
            "🍍", "🥭", "🍉", "🍊", "🥥", "🫐"
        ]
    }
};

function createCard(emojis) {
    const cards = emojis.flatMap((emoji, index) => [
        { id: index * 2 + 1, emoji },
        { id: index * 2 + 2, emoji }
    ]);

    return shuffleCards(cards);
}

function MemoryGame() {

    const [flippedCards, setFlippedCards] = useState([]);
    const [matchedCards, setMatchedCards] = useState([]);
    const [isChecking, setIsChecking] = useState(false);

    const [moves, setMoves] = useState(0);
    const [totalMoves, setTotalMoves] = useState(0);

    const [second, setSeconds] = useState(0);
    const [totalSeconds, setTotalSeconds] = useState(0);

    const [cards, setCards] = useState(
        () => createCard(levels[1].emojis)
    );

    const [currentLevel, setCurrentLevel] = useState(1);
    const [gameStarted, setGameStarted] = useState(false);

    const matchdPairs = matchedCards.length / 2;
    const totalPairs = cards.length / 2;

    const minutes = Math.floor(second / 60);
    const remainingSeconds = second % 60;

    const isGameWon = matchdPairs === totalPairs;
    const isLastLevel = currentLevel === 3;

    const formattedTime =
        `${String(minutes).padStart(2, "0")} : ${String(remainingSeconds).padStart(2, "0")}`;

    // Format total game time
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalRemainingSeconds = totalSeconds % 60;

    const formattedTotalTime =
        `${String(totalMinutes).padStart(2, "0")} : ${String(totalRemainingSeconds).padStart(2, "0")}`;

    // Handle card click
    function handleFlip(id) {

        if (
            isChecking ||
            flippedCards.length === 2 ||
            flippedCards.includes(id) ||
            matchedCards.includes(id)
        ) {
            return;
        }

        if (flippedCards.length === 1) {
            setMoves((previous) => previous + 1);
            setTotalMoves((previous) => previous + 1);
        }

        setFlippedCards((previous) => [...previous, id]);
    }

    // Move to next level
    function nextLevel() {

        if (currentLevel >= 3) {
            return;
        }

        const newLevel = currentLevel + 1;

        setCurrentLevel(newLevel);
        setCards(createCard(levels[newLevel].emojis));

        setFlippedCards([]);
        setMatchedCards([]);
        setIsChecking(false);

        setMoves(0);
        setSeconds(0);
    }

    // Restart entire game
    function playAgain() {

        setCurrentLevel(1);
        setCards(createCard(levels[1].emojis));

        setFlippedCards([]);
        setMatchedCards([]);
        setIsChecking(false);

        setMoves(0);
        setTotalMoves(0);

        setSeconds(0);
        setTotalSeconds(0);

        setGameStarted(false);
    }

    // Check matching cards
    useEffect(() => {

        if (flippedCards.length === 2) {

            setIsChecking(true);

            const firstCard = cards.find(
                (card) => card.id === flippedCards[0]
            );

            const secondCard = cards.find(
                (card) => card.id === flippedCards[1]
            );

            if (firstCard.emoji === secondCard.emoji) {

                setMatchedCards((previous) => [
                    ...previous,
                    firstCard.id,
                    secondCard.id
                ]);

                setFlippedCards([]);
                setIsChecking(false);

            } else {

                const timer = setTimeout(() => {
                    setFlippedCards([]);
                    setIsChecking(false);
                }, 1000);

                return () => clearTimeout(timer);
            }
        }

    }, [flippedCards, cards]);

    // Game timer
    useEffect(() => {

        if (!gameStarted || isGameWon) {
            return;
        }

        const timer = setInterval(() => {
            setSeconds((previous) => previous + 1);
            setTotalSeconds((previous) => previous + 1);
        }, 1000);

        return () => clearInterval(timer);

    }, [gameStarted, isGameWon]);


    return (
        <div className="game-container">

            {!gameStarted ? (

                <GameWelcome
                    onStart={() => setGameStarted(true)}
                />

            ) : (

                <>
                    <h1>Memory Match</h1>

                    <p>Flip and Find Matching Pairs!</p>

                    <h2>
                        Level {currentLevel} - {levels[currentLevel].name}
                    </h2>

                    <div className="game-stats">

                        <div className="stat-box">
                            <h3>Moves</h3>
                            <p>{moves}</p>
                        </div>

                        <div className="stat-box">
                            <h3>Pairs</h3>
                            <p>{matchdPairs} / {totalPairs}</p>
                        </div>

                        <div className="stat-box">
                            <h3>Time</h3>
                            <p>{formattedTime}</p>
                        </div>

                    </div>

                    <div className="card-grid">

                        {cards.map((card) => (

                            <GameCard
                                key={card.id}
                                emoji={card.emoji}
                                isFlipped={
                                    flippedCards.includes(card.id) ||
                                    matchedCards.includes(card.id)
                                }
                                onFlip={() => handleFlip(card.id)}
                                disabled={
                                    matchedCards.includes(card.id) ||
                                    isChecking ||
                                    isGameWon
                                }
                            />

                        ))}

                    </div>

                    {/* Level completion popup */}
                    {isGameWon && !isLastLevel && (

                        <GameResult
                            moves={moves}
                            time={formattedTime}
                            level={currentLevel}
                            onNextLevel={nextLevel}
                            isLastLevel={false}
                        />

                    )}

                    {/* Final game completion popup */}
                    {isGameWon && isLastLevel && (

                        <GameComplete
                            moves={totalMoves}
                            time={formattedTotalTime}
                            onPlayAgain={playAgain}
                        />

                    )}

                </>

            )}

        </div>
    );
}

export default MemoryGame;
