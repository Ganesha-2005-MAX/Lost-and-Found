/**
 * storage.js
 * Author: Harshit Kumar (24SCSE1010440)
 * Module: State & Event Logic
 * Responsibility: LocalStorage state persistence and initial campus sample data seeding.
 */

const STORAGE_KEY = 'campus_lost_found_items_v1';

const SAMPLE_ITEMS = [
  {
    id: 'item-101',
    name: 'Black Wallet',
    category: 'Accessories',
    description: 'Black leather bifold wallet containing a metro card and library slip. Lost near the second-floor reading tables.',
    location: 'Central Library',
    date: '2026-11-26',
    contactName: 'Aarav Sharma',
    contactEmail: 'aarav.sharma@campus.edu',
    contactPhone: '9876543210',
    image: 'assets/images/wallet.svg',
    type: 'Lost',
    status: 'Lost',
    createdAt: '2026-11-26T10:15:00.000Z'
  },
  {
    id: 'item-102',
    name: 'College ID Card',
    category: 'Documents',
    description: 'University student ID card with blue lanyard found on a table near the main food counter.',
    location: 'Cafeteria',
    date: '2026-11-27',
    contactName: 'Priya Nair',
    contactEmail: 'priya.nair@campus.edu',
    contactPhone: '9823456712',
    image: 'assets/images/id-card.svg',
    type: 'Found',
    status: 'Found',
    createdAt: '2026-11-27T13:30:00.000Z'
  },
  {
    id: 'item-103',
    name: 'Wireless Earbuds',
    category: 'Electronics',
    description: 'White wireless earbuds in a compact charging case with a small scratch on the lid.',
    location: 'Academic Block',
    date: '2026-11-27',
    contactName: 'Rohan Verma',
    contactEmail: 'rohan.verma@campus.edu',
    contactPhone: '9811223344',
    image: 'assets/images/earbuds.svg',
    type: 'Lost',
    status: 'Lost',
    createdAt: '2026-11-27T16:05:00.000Z'
  },
  {
    id: 'item-104',
    name: 'Blue Water Bottle',
    category: 'Others',
    description: 'Insulated navy-blue stainless steel bottle (750 ml) left beside the basketball court bleachers.',
    location: 'Sports Ground',
    date: '2026-11-28',
    contactName: 'Sneha Patel',
    contactEmail: 'sneha.patel@campus.edu',
    contactPhone: '9765432109',
    image: 'assets/images/water-bottle.svg',
    type: 'Found',
    status: 'Found',
    createdAt: '2026-11-28T09:45:00.000Z'
  },
  {
    id: 'item-105',
    name: 'Mathematics Notebook',
    category: 'Books',
    description: 'Hardcover spiral notebook for Engineering Mathematics III with handwritten lecture notes and formulas.',
    location: 'Computer Lab',
    date: '2026-11-28',
    contactName: 'Kabir Mehta',
    contactEmail: 'kabir.mehta@campus.edu',
    contactPhone: '9898765432',
    image: 'assets/images/notebook.svg',
    type: 'Lost',
    status: 'Lost',
    createdAt: '2026-11-28T14:20:00.000Z'
  },
  {
    id: 'item-106',
    name: 'Laptop Charger',
    category: 'Electronics',
    description: '65W USB-C laptop power adapter found plugged in at Workstation 14 in Lab 2.',
    location: 'Computer Lab',
    date: '2026-11-29',
    contactName: 'Ananya Gupta',
    contactEmail: 'ananya.gupta@campus.edu',
    contactPhone: '9911223355',
    image: 'assets/images/charger.svg',
    type: 'Found',
    status: 'Found',
    createdAt: '2026-11-29T11:10:00.000Z'
  },
  {
    id: 'item-107',
    name: 'Smart Watch',
    category: 'Accessories',
    description: 'Black silicone-strap fitness smart watch lost near the running track entrance after evening practice.',
    location: 'Sports Ground',
    date: '2026-11-29',
    contactName: 'Vikram Singh',
    contactEmail: 'vikram.singh@campus.edu',
    contactPhone: '9845098450',
    image: 'assets/images/smartwatch.svg',
    type: 'Lost',
    status: 'Lost',
    createdAt: '2026-11-29T18:00:00.000Z'
  },
  {
    id: 'item-108',
    name: 'Backpack',
    category: 'Clothing',
    description: 'Navy-blue campus backpack with a laptop sleeve and keychain, safely returned to its owner.',
    location: 'Parking Area',
    date: '2026-11-25',
    contactName: 'Neha Joshi',
    contactEmail: 'neha.joshi@campus.edu',
    contactPhone: '9876012345',
    image: 'assets/images/backpack.svg',
    type: 'Found',
    status: 'Returned',
    createdAt: '2026-11-25T15:40:00.000Z'
  }
];

/**
 * Save items array to browser LocalStorage.
 * @param {Array<Object>} items
 */
export function saveToLocalStorage(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Failed to save items to LocalStorage:', error);
  }
}

/**
 * Load items array from browser LocalStorage.
 * Seeds realistic campus sample data on first launch only.
 * @returns {Array<Object>}
 */
export function loadFromLocalStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      const seeded = SAMPLE_ITEMS.map((item) => ({ ...item }));
      saveToLocalStorage(seeded);
      return seeded;
    }

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to load items from LocalStorage:', error);
    return [];
  }
}
