import type { InputHTMLAttributes } from "react";

type TextInputProps = InputHTMLAttributes<HTMLInputElement> &{
    label: string;
    error: string
};

export function TextInput({label, error, ...props}: TextInputProps){
    return(
        <div className="conteiner">
            <p className="label-title">{label}</p>
            <input {...props} />
        <p className="error-label">{error}</p>
        </div>
    )
}