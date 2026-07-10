import type { Column } from "../../types/Table/tableTypes"
import style from "./Table.module.css"

interface TableProps<T> {
    columns: Column<T>[];
    data: T[]
}

export function Table<T>({ columns, data }: TableProps<T>) {
    return (
        <div className={style.tableConteiner}>
            <table className={style.table}>
                <thead>
                    <tr>
                        {columns.map(column => (
                            <th key={column.title}>
                                {column.title}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {data.map((item, index) => (

                        <tr key={index}>

                            {columns.map(column => (

                                <td key={column.title}>
                                    {column.render(item)}
                                </td>

                            ))}

                        </tr>

                    ))}
                </tbody>
            </table>
        </div>
    )

}