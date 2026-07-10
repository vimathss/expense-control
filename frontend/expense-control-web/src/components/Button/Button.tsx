type ButtonProps = {
    text: string
    disabled?: boolean
    type?: "button" | "submit"
    onClick?: () => void
}

export function Button({text, disabled=false, type = "button", onClick}: ButtonProps){
    return(
        <button type={type} disabled={disabled} onClick={onClick}>
            {text}
        </button>
    )
}