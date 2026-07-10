type TextInputProps = {
    label: string;
    value: string;
    error: string;
    onChange: (value: string) => void;
    placeHolder?: string;
    type?: string;
};

export function TextInput({label, value, error, onChange, placeHolder, type = "text"}: TextInputProps){
    return(
        <div className="conteiner">
            <p className="label-title">{label}</p>
            <input 
                type={type}
                value={value}
                placeholder={placeHolder}
                onChange={(event) => onChange(event.target.value)}
                />
        <p className="error-label">{error}</p>
        </div>
    )
}