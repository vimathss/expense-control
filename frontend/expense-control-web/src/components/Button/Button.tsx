import style from './Button.module.css'

type ButtonProps = {
    text: string
    disabled?: boolean
    type?: "button" | "submit"
    onClick?: () => void
}

export function Button({text, disabled=false, type = "button", onClick}: ButtonProps){
    return(
        <button type={type} disabled={disabled} onClick={onClick} className={style.buttonConteiner}>
            {text}
        </button>
    )
}