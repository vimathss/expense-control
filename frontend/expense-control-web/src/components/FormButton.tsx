export type FormButtonProps = {
    label: string,
    onClick: () => void

}
export default function FormButton(props: FormButtonProps ) {
    return(
        <button onClick={props.onClick}>
        </button>
    )

}