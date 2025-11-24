export function initTable(db: any, table: string, fields: Record<string, string>) {
    const columns = Object.entries(fields)
        .map(([name, type]) => `${name} ${type}`)
        .join(", ");
    return db.execute(`CREATE TABLE IF NOT EXISTS ${table} (${columns})`);
}
