/**
 * Utility function for client-side sorting of table arrays
 * Handles strings (case-insensitive & numeric aware), numbers, booleans, and null/empty values safely.
 */
export const sortTableData = (data, field, direction) => {
  if (!Array.isArray(data) || !field || !direction) {
    return data || [];
  }

  return [...data].sort((a, b) => {
    let aVal = a[field];
    let bVal = b[field];

    // Safe handling for null/undefined/empty
    const aEmpty = aVal === null || aVal === undefined || aVal === '';
    const bEmpty = bVal === null || bVal === undefined || bVal === '';

    if (aEmpty && bEmpty) return 0;
    if (aEmpty) return 1;
    if (bEmpty) return -1;

    // String comparison (case-insensitive with natural number ordering e.g. "Item 2" < "Item 10")
    if (typeof aVal === 'string' || typeof bVal === 'string') {
      const strA = String(aVal);
      const strB = String(bVal);
      const cmp = strA.localeCompare(strB, undefined, { sensitivity: 'base', numeric: true });
      return direction === 'asc' ? cmp : -cmp;
    }

    // Boolean comparison
    if (typeof aVal === 'boolean' || typeof bVal === 'boolean') {
      const numA = aVal ? 1 : 0;
      const numB = bVal ? 1 : 0;
      return direction === 'asc' ? numA - numB : numB - numA;
    }

    // Number comparison
    const numA = Number(aVal);
    const numB = Number(bVal);
    if (!isNaN(numA) && !isNaN(numB)) {
      return direction === 'asc' ? numA - numB : numB - numA;
    }

    // Fallback comparison
    if (direction === 'asc') {
      return aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
    } else {
      return aVal < bVal ? 1 : aVal > bVal ? -1 : 0;
    }
  });
};
