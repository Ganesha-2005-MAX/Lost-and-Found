/**
 * items.js
 * Author: Prashant Singh (24SCSE1010927)
 * Module: Components, Props & Lists
 * Responsibility: Reusable item cards, dynamic item lists and rendering.
 */

const DEFAULT_IMAGE = 'assets/images/placeholder.svg';

/**
 * Truncate long descriptions cleanly for card previews.
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
export function truncateText(text, maxLength = 95) {
  if (!text) return '';
  const trimmed = text.trim();
  return trimmed.length > maxLength ? `${trimmed.slice(0, maxLength - 3).trim()}...` : trimmed;
}

/**
 * Format YYYY-MM-DD date string to a readable campus format.
 * @param {string} dateString
 * @returns {string}
 */
export function formatDate(dateString) {
  if (!dateString) return '';
  const parsed = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

/**
 * Map item status to its CSS badge class.
 * @param {string} status
 * @returns {string}
 */
export function getBadgeClass(status) {
  switch (status) {
    case 'Lost':
      return 'badge-lost';
    case 'Found':
      return 'badge-found';
    case 'Returned':
      return 'badge-returned';
    default:
      return 'badge-returned';
  }
}

/**
 * Create a reusable item card DOM element from the HTML template.
 * All user-supplied values are assigned via textContent to prevent XSS.
 * @param {Object} item
 * @param {Object} handlers
 * @param {Function} handlers.onViewDetails
 * @param {Function} handlers.onMarkReturned
 * @returns {HTMLElement}
 */
export function createItemCard(item, { onViewDetails, onMarkReturned }) {
  const template = document.getElementById('item-card-template');
  const fragment = template.content.cloneNode(true);
  const card = fragment.querySelector('.item-card');

  const imgEl = card.querySelector('.card-img');
  imgEl.src = item.image || DEFAULT_IMAGE;
  imgEl.alt = `${item.name} (${item.status})`;
  imgEl.addEventListener('error', () => {
    imgEl.src = DEFAULT_IMAGE;
  });

  const badgeEl = card.querySelector('.status-badge');
  badgeEl.textContent = item.status === 'Returned' ? 'Returned' : item.type;
  badgeEl.className = `status-badge ${getBadgeClass(item.status)}`;

  card.querySelector('.category-chip').textContent = item.category;
  card.querySelector('.card-date').textContent = formatDate(item.date);
  card.querySelector('.card-title').textContent = item.name;
  card.querySelector('.card-desc').textContent = truncateText(item.description);
  card.querySelector('.location-text').textContent = item.location;

  const viewBtn = card.querySelector('.view-details-btn');
  viewBtn.addEventListener('click', () => onViewDetails(item.id));

  const returnBtn = card.querySelector('.mark-returned-btn');
  if (item.status === 'Returned') {
    returnBtn.classList.add('hidden');
  } else {
    returnBtn.addEventListener('click', () => onMarkReturned(item.id));
  }

  return card;
}

/**
 * Render filtered items into the responsive card grid or toggle empty state.
 * @param {Array<Object>} items
 * @param {HTMLElement} gridEl
 * @param {HTMLElement} emptyStateEl
 * @param {HTMLElement} metaEl
 * @param {Object} handlers
 */
export function displayItems(items, gridEl, emptyStateEl, metaEl, handlers) {
  gridEl.innerHTML = '';

  if (items.length === 0) {
    emptyStateEl.classList.remove('hidden');
    metaEl.textContent = 'Showing 0 items';
    return;
  }

  emptyStateEl.classList.add('hidden');
  metaEl.textContent = `Showing ${items.length} ${items.length === 1 ? 'item' : 'items'}`;

  const fragment = document.createDocumentFragment();
  items.forEach((item) => {
    fragment.appendChild(createItemCard(item, handlers));
  });
  gridEl.appendChild(fragment);
}

/**
 * Update the dashboard statistics counters dynamically.
 * @param {Array<Object>} items
 */
export function updateStatistics(items) {
  const lostCount = items.filter((item) => item.status === 'Lost').length;
  const foundCount = items.filter((item) => item.status === 'Found').length;
  const returnedCount = items.filter((item) => item.status === 'Returned').length;

  document.getElementById('stat-lost').textContent = String(lostCount);
  document.getElementById('stat-found').textContent = String(foundCount);
  document.getElementById('stat-returned').textContent = String(returnedCount);
}

/**
 * Populate the campus location filter dropdown from current items.
 * @param {Array<Object>} items
 * @param {HTMLSelectElement} selectEl
 */
export function populateLocationFilter(items, selectEl) {
  const previousValue = selectEl.value;
  const uniqueLocations = Array.from(
    new Set(items.map((item) => item.location.trim()).filter(Boolean))
  ).sort((a, b) => a.localeCompare(b));

  selectEl.innerHTML = '';
  const defaultOption = document.createElement('option');
  defaultOption.value = 'all';
  defaultOption.textContent = 'All Locations';
  selectEl.appendChild(defaultOption);

  uniqueLocations.forEach((loc) => {
    const option = document.createElement('option');
    option.value = loc;
    option.textContent = loc;
    selectEl.appendChild(option);
  });

  if (uniqueLocations.includes(previousValue)) {
    selectEl.value = previousValue;
  } else {
    selectEl.value = 'all';
  }
}
