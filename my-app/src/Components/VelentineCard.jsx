import { useState } from "react"
import "./VelentineCard.css"
const VelentineCard = () => {

    const [accepted, setAccepted] = useState(false)
    const [nopostion, setNoposition] = useState({top:'0px', left:'0px'})

    const moveNoButton = () => {
        const x =Math.random() * 200 -100;
        const y =Math.random() * 200 -100;
        setNoposition({
            top:`${y}px`, 
            left:`${x}px`
        })
    }
    return (
        <div className="container">
            <div className="card"> 
                {!accepted ? (
                    <>
                    <h2 className="title">Will you be my Valentine? ❤️</h2>
                    <div className="buttons">
                        <button className="yesButtton" onClick={() => setAccepted(true)}>Yes 💖💘</button>
                        <button className="noButton" style={{transform:`translate(${ nopostion.left}, ${nopostion.top})`}} onClick={(e)=> e.preventDefault()} onMouseEnter={moveNoButton}>No💔</button>
                    </div>
                    </>
                ) : (
                    <h2 className="title">Thank you for accepting!💖 Happy Valentine's Day!</h2>
                )}
            </div>
            
        </div>
    )

}

export default VelentineCard
