function GameCard({emoji , isFlipped , onFlip , disabled}){
    return(
        <div className="memory-card" onClick={onFlip} style={{ pointerEvents : disabled ? "none" : "auto"}}>
            {isFlipped ? emoji : "?"}
        </div>
    )
}
export default GameCard;