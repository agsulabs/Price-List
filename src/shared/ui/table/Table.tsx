// shared/ui/Table.tsx
type Column<T> = {
    key: keyof T | string;
    header: string;
    render?: (item: T) => React.ReactNode;
    width?: string;
};

type Props<T> = {
    data: T[];
    columns: Column<T>[];
    loading?: boolean;
    emptyMessage?: string;
};

export const Table = <T extends { id: number }>({
                                                    data,
                                                    columns,
                                                    loading,
                                                    emptyMessage = 'Нет данных'
                                                }: Props<T>) => {
    if (loading) {
        return <div className="p-4 text-center">Загрузка...</div>;
    }

    if (data.length === 0) {
        return <div className="p-4 text-center text-gray-500">{emptyMessage}</div>;
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full border-collapse">
                <thead>
                <tr className="bg-gray-100">
                    {columns.map((col) => (
                        <th
                            key={String(col.key)}
                            className="text-left p-3 font-medium"
                            style={{ width: col.width }}
                        >
                            {col.header}
                        </th>
                    ))}
                </tr>
                </thead>
                <tbody>
                {data.map((item) => (
                    <tr key={item.id} className="border-b hover:bg-gray-50">
                        {columns.map((col) => (
                            <td key={String(col.key)} className="p-3">
                                {col.render ? col.render(item) : String(item[col.key as keyof T])}
                            </td>
                        ))}
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};
