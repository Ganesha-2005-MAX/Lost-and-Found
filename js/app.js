/**
 * app.js
 * Author: Harshit Kumar (24SCSE1010440)
 * Module: State & Event Logic
 * Responsibility: Application state, event handling, modal controls, and returned status updates.
 */

import { loadFromLocalStorage, saveToLocalStorage } from './storage.js';
import {
  displayItems,
  formatDate,
  getBadgeClass,
  populateLocationFilter,
  updateStatistics
} from './items.js';
import { filterItems } from './filters.js';
import { initReportForm } from './form.js';

const DEFAULT_IMAGE = 'assets/images/placeholder.svg';

const state = {
  items: [],
  searchQuery: '',
  category: 'all',
  status: 'all',
  location: 'all',
  pendingReturnId: null,
  activeDetailsId: null
};

// DOM References
const itemsGrid = document.getElementById('items-grid');
const emptyStateEl = document.getElementById('empty-state');
const resultsMetaEl = document.getElementById('results-meta');
const searchInput = document.getElementById('search-input');
const categorySelect = document.getElementById('filter-category');
const statusSelect = document.getElementById('filter-status');
const locationSelect = document.getElementById('filter-location');
const clearFiltersBtn = document.getElementById('clear-filters-btn');
const emptyClearBtn = document.getElementById('empty-clear-btn');
const tabButtons = document.querySelectorAll('.tab-btn');

// Modals
const detailsModal = document.getElementById('item-details-modal');
const confirmModal = document.getElementById('confirm-return-modal');
const modalMarkReturnedBtn = document.getElementById('modal-mark-returned-btn');
const confirmItemNameEl = document.getElementById('confirm-item-name');

// Navigation
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

/**
 * Show a temporary toast notification.
 * @param {string} message
 * @param {'success'|'info'} variant
 */
function showToast(message, variant = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${variant}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3500);
}

/**
 * Re-render item cards, statistics, and location dropdown.
 */
function renderApp() {
  const filtered = filterItems(state.items, {
    searchQuery: state.searchQuery,
    category: state.category,
    status: state.status,
    location: state.location
  });

  displayItems(filtered, itemsGrid, emptyStateEl, resultsMetaEl, {
    onViewDetails: showItemDetails,
    onMarkReturned: requestMarkAsReturned
  });

  updateStatistics(state.items);
  populateLocationFilter(state.items, locationSelect);
}

/**
 * Add a newly reported item, persist to LocalStorage, and refresh UI.
 * @param {Object} newItem
 */
function addItem(newItem) {
  state.items = [newItem, ...state.items];
  saveToLocalStorage(state.items);
  clearAllFilters();
  renderApp();
  document.getElementById('browse').scrollIntoView({ behavior: 'smooth' });
}

/**
 * Synchronize the status tab buttons and status dropdown.
 * @param {string} statusValue
 */
function syncStatusSelection(statusValue) {
  state.status = statusValue;
  statusSelect.value = statusValue;

  tabButtons.forEach((btn) => {
    const isMatch = btn.dataset.tab === statusValue;
    btn.classList.toggle('active', isMatch);
    btn.setAttribute('aria-selected', String(isMatch));
  });
}

/**
 * Reset all search and filter controls.
 */
function clearAllFilters() {
  state.searchQuery = '';
  state.category = 'all';
  state.location = 'all';

  searchInput.value = '';
  categorySelect.value = 'all';
  locationSelect.value = 'all';
  syncStatusSelection('all');
  renderApp();
}

/**
 * Open the Item Details modal for a given item ID.
 * @param {string} itemId
 */
function showItemDetails(itemId) {
  const item = state.items.find((entry) => entry.id === itemId);
  if (!item) return;

  state.activeDetailsId = itemId;

  const imgEl = document.getElementById('modal-item-image');
  imgEl.src = item.image || DEFAULT_IMAGE;
  imgEl.alt = item.name;
  imgEl.onerror = () => {
    imgEl.src = DEFAULT_IMAGE;
  };

  const typeBadge = document.getElementById('modal-item-type');
  typeBadge.textContent = `${item.type} Report`;
  typeBadge.className = `status-badge ${getBadgeClass(item.type)}`;

  const statusBadge = document.getElementById('modal-item-status');
  statusBadge.textContent = `Status: ${item.status}`;
  statusBadge.className = `status-badge ${getBadgeClass(item.status)}`;

  document.getElementById('modal-item-category').textContent = item.category;
  document.getElementById('modal-item-title').textContent = item.name;
  document.getElementById('modal-item-description').textContent = item.description;
  document.getElementById('modal-item-location').textContent = item.location;
  document.getElementById('modal-item-date').textContent = formatDate(item.date);
  document.getElementById('modal-contact-name').textContent = item.contactName;

  const emailEl = document.getElementById('modal-contact-email');
  emailEl.textContent = item.contactEmail;
  emailEl.href = `mailto:${item.contactEmail}`;

  const phoneEl = document.getElementById('modal-contact-phone');
  phoneEl.textContent = item.contactPhone;
  phoneEl.href = `tel:${item.contactPhone}`;

  modalMarkReturnedBtn.classList.toggle('hidden', item.status === 'Returned');

  detailsModal.classList.remove('hidden');
  document.getElementById('close-details-modal').focus();
}

function closeDetailsModal() {
  detailsModal.classList.add('hidden');
  state.activeDetailsId = null;
}

/**
 * Open confirmation popup before marking an item as returned.
 * @param {string} itemId
 */
function requestMarkAsReturned(itemId) {
  const item = state.items.find((entry) => entry.id === itemId);
  if (!item || item.status === 'Returned') return;

  state.pendingReturnId = itemId;
  confirmItemNameEl.textContent = `"${item.name}"`;
  confirmModal.classList.remove('hidden');
  document.getElementById('confirm-return-btn').focus();
}

function closeConfirmModal() {
  confirmModal.classList.add('hidden');
  state.pendingReturnId = null;
}

/**
 * Update item status to Returned, persist to LocalStorage, and refresh UI.
 * @param {string} itemId
 */
function markAsReturned(itemId) {
  const target = state.items.find((entry) => entry.id === itemId);
  if (!target) return;

  target.status = 'Returned';
  saveToLocalStorage(state.items);
  renderApp();

  if (state.activeDetailsId === itemId && !detailsModal.classList.contains('hidden')) {
    showItemDetails(itemId);
  }

  showToast(`"${target.name}" has been marked as Returned.`, 'success');
}

/**
 * Set active highlight on the navigation bar.
 * @param {string} navKey
 */
function setActiveNav(navKey) {
  navLinks.forEach((link) => {
    const isActive = link.dataset.nav === navKey;
    link.classList.toggle('active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

function initNavigation(setReportType) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      setActiveNav(link.dataset.nav);
      if (link.dataset.reportType) {
        setReportType(link.dataset.reportType);
      }
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  const heroLostBtn = document.getElementById('hero-report-lost-btn');
  const heroFoundBtn = document.getElementById('hero-report-found-btn');

  heroLostBtn.addEventListener('click', () => {
    setReportType('Lost');
    setActiveNav('report-lost');
    document.getElementById('report').scrollIntoView({ behavior: 'smooth' });
  });

  heroFoundBtn.addEventListener('click', () => {
    setReportType('Found');
    setActiveNav('report-found');
    document.getElementById('report').scrollIntoView({ behavior: 'smooth' });
  });
}

function initModals() {
  document.getElementById('close-details-modal').addEventListener('click', closeDetailsModal);
  document.getElementById('modal-close-btn').addEventListener('click', closeDetailsModal);
  detailsModal.querySelector('.modal-backdrop').addEventListener('click', closeDetailsModal);

  modalMarkReturnedBtn.addEventListener('click', () => {
    if (state.activeDetailsId) {
      requestMarkAsReturned(state.activeDetailsId);
    }
  });

  document.getElementById('close-confirm-modal').addEventListener('click', closeConfirmModal);
  document.getElementById('cancel-return-btn').addEventListener('click', closeConfirmModal);
  confirmModal.querySelector('.modal-backdrop').addEventListener('click', closeConfirmModal);

  document.getElementById('confirm-return-btn').addEventListener('click', () => {
    if (state.pendingReturnId) {
      const id = state.pendingReturnId;
      closeConfirmModal();
      markAsReturned(id);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (!confirmModal.classList.contains('hidden')) {
        closeConfirmModal();
      } else if (!detailsModal.classList.contains('hidden')) {
        closeDetailsModal();
      }
    }
  });
}

function initFilters() {
  searchInput.addEventListener('input', (event) => {
    state.searchQuery = event.target.value;
    renderApp();
  });

  categorySelect.addEventListener('change', (event) => {
    state.category = event.target.value;
    renderApp();
  });

  statusSelect.addEventListener('change', (event) => {
    syncStatusSelection(event.target.value);
    renderApp();
  });

  locationSelect.addEventListener('change', (event) => {
    state.location = event.target.value;
    renderApp();
  });

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      syncStatusSelection(btn.dataset.tab);
      renderApp();
    });
  });

  clearFiltersBtn.addEventListener('click', clearAllFilters);
  emptyClearBtn.addEventListener('click', clearAllFilters);
}

function initApp() {
  state.items = loadFromLocalStorage();

  const { setReportType } = initReportForm({
    onAddItem: addItem,
    showToast
  });

  initNavigation(setReportType);
  initFilters();
  initModals();

  document.getElementById('footer-year').textContent = String(new Date().getFullYear());
  renderApp();
}

document.addEventListener('DOMContentLoaded', initApp);
