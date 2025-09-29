import React from "react";

const Button = ({ handleClick }) => {
    const Buttons = [
        "7", "8", "9", "/",
        "4", "5", "6", "*",
        "1", "2", "3", "-",
        "0", ".", "=", "+",
        "C"
    ]

    return (
        <div className="buttons-section">
            {Buttons.map((btn) => (
                <button key={btn} onClick = {() => {handleClick(btn)}}>
                    {btn}
                </button>
            ))}
        </div>
    )
}

export default Button;