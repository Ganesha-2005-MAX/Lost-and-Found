/**
 * filters.js
 * Author: Harshit Kumar (24SCSE1010440)
 * Module: State & Event Logic
 * Responsibility: Search, category filtering, status/location filtering.
 */

/**
 * Search items by name or description (case-insensitive).
 * @param {Array<Object>} items
 * @param {string} query
 * @returns {Array<Object>}
 */
export function searchItems(items, query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return items;

  return items.filter((item) => {
    const nameMatch = item.name.toLowerCase().includes(normalized);
    const descMatch = item.description.toLowerCase().includes(normalized);
    return nameMatch || descMatch;
  });
}

/**
 * Apply search query, category, status, and location filters together.
 * @param {Array<Object>} items
 * @param {Object} criteria
 * @param {string} criteria.searchQuery
 * @param {string} criteria.category
 * @param {string} criteria.status
 * @param {string} criteria.location
 * @returns {Array<Object>}
 */
export function filterItems(items, criteria) {
  const {
    searchQuery = '',
    category = 'all',
    status = 'all',
    location = 'all'
  } = criteria;

  const searched = searchItems(items, searchQuery);

  return searched.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    const matchesStatus = status === 'all' || item.status === status;
    const matchesLocation =
      location === 'all' || item.location.toLowerCase() === location.toLowerCase();

    return matchesCategory && matchesStatus && matchesLocation;
  });
}
