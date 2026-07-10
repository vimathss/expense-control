export type FormInputProps = {
    label: string,
    error: string
}
export default function FormInput(props: FormInputProps ) {
    return(
        <div className="conteiner">
            <p className="label-text">{props.label}</p>
        </div>
    )

}