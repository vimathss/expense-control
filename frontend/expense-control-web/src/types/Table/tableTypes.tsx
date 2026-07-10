export interface Column<T> {
    title: string;
    render: (item: T) => React.ReactNode;
}