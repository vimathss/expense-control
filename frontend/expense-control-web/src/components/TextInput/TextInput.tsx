import type { InputHTMLAttributes } from "react";
import styles from "./TextInput.module.css"

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    error: string | undefined
};

export function TextInput({ label, error, ...props }: TextInputProps) {
    return (
        <div className={styles.textInputConteiner}>
            <p className={styles.labelTitle}>{label}</p>
            <input className={styles.textInput} {...props} />
            
            {error && (
                <p className={styles.errorLabel}>{error}</p>
            )}
        </div>
    )
}