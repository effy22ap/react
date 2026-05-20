import { useState } from 'react';

interface ColumnConfig<T> {
    key: keyof T;
    header: string;
}

interface DataTableProps<T> {
    data: T[];
    columns: ColumnConfig<T>[];
}

export function DataTable<T>({ data, columns }: DataTableProps<T>) {
    const [editingRow, setEditingRow] = useState<Partial<T> | null>(null);

   
    const handleFieldChange = (key: keyof T, value: T[keyof T]) => {
        setEditingRow((prev) => ({
            ...prev,
            [key]: value
        }));
    };

    return (
        <div style={{ padding: '20px' }}>
            <table border={1} style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        {columns.map((col) => (
                            <th key={String(col.key)} style={{ padding: '10px' }}>
                                {col.header}
                            </th>
                        ))}
                        <th style={{ padding: '10px' }}>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item, index) => (
                        <tr key={index}>
                            {columns.map((col) => (
                                <td key={String(col.key)} style={{ padding: '10px', textAlign: 'center' }}>
                                    {String(item[col.key])}
                                </td>
                            ))}
                            <td style={{ padding: '10px', textAlign: 'center' }}>
                                <button onClick={() => setEditingRow(item)}>
                                    Editar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
    

            {/* Formulario interactivo si hay una fila en edición */}
            {editingRow && (
                <div style={{ marginTop: '20px', padding: '15px', border: '1px dashed #333' }}>
                   <h3> Modo Temporal Edicion</h3>
                    <p style={{ fontSize: '14px', color: '#666' }}>
                        Los campos aquí modificados alteran un estado con tipado parcial de la entidad.
                    </p>
                    
                    {columns.map((col) => (
                        <div key={String(col.key)} style={{ marginBottom: '10px' }}>
                            <label style={{ marginRight: '10px' }}>{col.header}: </label>
                            <input
                                type="text"
                                value={editingRow[col.key] !== undefined ? String(editingRow[col.key]) : ''}
                                onChange={(e) => handleFieldChange(col.key, e.target.value as T[keyof T])}
                            />
                        </div>
                    ))}
                    
                   <div style={{ marginTop: '10px' }}>
                        <button onClick={() => setEditingRow(null)} style={{ marginRight: '10px' }}>
                            Cancelar
                        </button>
                        <button onClick={() => {
                            console.log("Guardando estado parcial:", editingRow);
                            setEditingRow(null);
                        }}>
                            Guardar
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
