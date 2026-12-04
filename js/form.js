/**
 * form.js
 * Author: Ganesh (24SCSE1010229)
 * Module: Forms & Validation
 * Responsibility: Lost/Found reporting forms and input validation.
 */

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validate all report form fields and optional uploaded image.
 * @param {Object} data
 * @param {File|null} imageFile
 * @returns {{ isValid: boolean, errors: Object<string, string> }}
 */
export function validateForm(data, imageFile = null) {
  const errors = {};

  if (!data.itemName || data.itemName.trim().length < 2) {
    errors.itemName = 'Please enter an item name (at least 2 characters).';
  }

  if (!data.category) {
    errors.category = 'Please select a category.';
  }

  if (!data.description || data.description.trim().length < 10) {
    errors.description = 'Please provide a helpful description (at least 10 characters).';
  }

  if (!data.location || data.location.trim().length < 2) {
    errors.location = 'Please enter the campus location.';
  }

  if (!data.date) {
    errors.date = 'Please select the date.';
  }

  if (!data.contactName || data.contactName.trim().length < 2) {
    errors.contactName = 'Please enter your full name.';
  }

  if (!data.contactEmail || !EMAIL_REGEX.test(data.contactEmail.trim())) {
    errors.contactEmail = 'Please enter a valid email address.';
  }

  const digitsOnly = (data.contactPhone || '').replace(/[\s\-()+]/g, '');
  if (!/^\d{10,15}$/.test(digitsOnly)) {
    errors.contactPhone = 'Please enter a valid 10 to 15 digit phone number.';
  }

  if (imageFile) {
    if (!ALLOWED_IMAGE_TYPES.includes(imageFile.type)) {
      errors.itemImage = 'Only JPG, PNG, WebP, or GIF images are allowed.';
    } else if (imageFile.size > MAX_IMAGE_BYTES) {
      errors.itemImage = 'Image size must be 2 MB or smaller.';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

/**
 * Convert an image File into a Base64 Data URL for LocalStorage persistence.
 * @param {File} file
 * @returns {Promise<string>}
 */
function readImageAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

/**
 * Initialize the reusable Lost/Found report form and return a mode setter.
 * @param {Object} options
 * @param {Function} options.onAddItem
 * @param {Function} options.showToast
 * @returns {{ setReportType: Function }}
 */
export function initReportForm({ onAddItem, showToast }) {
  const form = document.getElementById('report-form');
  const reportTypeInput = document.getElementById('report-type');
  const formHeading = document.getElementById('form-heading');
  const submitBtn = document.getElementById('submit-report-btn');
  const switchLostBtn = document.getElementById('switch-lost-btn');
  const switchFoundBtn = document.getElementById('switch-found-btn');

  const imageInput = document.getElementById('item-image');
  const previewWrap = document.getElementById('image-preview-wrap');
  const previewImg = document.getElementById('image-preview');
  const removeImageBtn = document.getElementById('remove-image-btn');
  const dateInput = document.getElementById('item-date');

  // Default date to today
  const today = new Date().toISOString().split('T')[0];
  dateInput.value = today;

  const fieldMap = {
    itemName: { input: document.getElementById('item-name'), error: document.getElementById('error-item-name') },
    category: { input: document.getElementById('item-category'), error: document.getElementById('error-item-category') },
    description: { input: document.getElementById('item-description'), error: document.getElementById('error-item-description') },
    location: { input: document.getElementById('item-location'), error: document.getElementById('error-item-location') },
    date: { input: dateInput, error: document.getElementById('error-item-date') },
    contactName: { input: document.getElementById('contact-name'), error: document.getElementById('error-contact-name') },
    contactEmail: { input: document.getElementById('contact-email'), error: document.getElementById('error-contact-email') },
    contactPhone: { input: document.getElementById('contact-phone'), error: document.getElementById('error-contact-phone') },
    itemImage: { input: imageInput, error: document.getElementById('error-item-image') }
  };

  function clearErrors() {
    Object.values(fieldMap).forEach(({ input, error }) => {
      input.classList.remove('is-invalid');
      error.textContent = '';
    });
  }

  function renderErrors(errors) {
    Object.entries(errors).forEach(([key, message]) => {
      const target = fieldMap[key];
      if (target) {
        target.input.classList.add('is-invalid');
        target.error.textContent = message;
      }
    });
  }

  function clearImagePreview() {
    imageInput.value = '';
    previewImg.src = '';
    previewWrap.classList.add('hidden');
  }

  function setReportType(type) {
    const normalizedType = type === 'Found' ? 'Found' : 'Lost';
    reportTypeInput.value = normalizedType;

    switchLostBtn.classList.toggle('active', normalizedType === 'Lost');
    switchFoundBtn.classList.toggle('active', normalizedType === 'Found');

    formHeading.textContent =
      normalizedType === 'Lost' ? 'Report a Lost Item' : 'Report a Found Item';
    submitBtn.textContent =
      normalizedType === 'Lost' ? 'Submit Lost Report' : 'Submit Found Report';
  }

  switchLostBtn.addEventListener('click', () => setReportType('Lost'));
  switchFoundBtn.addEventListener('click', () => setReportType('Found'));

  // Clear individual error when user edits a field
  Object.values(fieldMap).forEach(({ input, error }) => {
    input.addEventListener('input', () => {
      input.classList.remove('is-invalid');
      error.textContent = '';
    });
  });

  // Preview image and validate immediately on selection
  imageInput.addEventListener('change', async () => {
    const file = imageInput.files[0] || null;
    fieldMap.itemImage.input.classList.remove('is-invalid');
    fieldMap.itemImage.error.textContent = '';

    if (!file) {
      clearImagePreview();
      return;
    }

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      fieldMap.itemImage.input.classList.add('is-invalid');
      fieldMap.itemImage.error.textContent = 'Only JPG, PNG, WebP, or GIF images are allowed.';
      clearImagePreview();
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      fieldMap.itemImage.input.classList.add('is-invalid');
      fieldMap.itemImage.error.textContent = 'Image size must be 2 MB or smaller.';
      clearImagePreview();
      return;
    }

    try {
      const dataUrl = await readImageAsDataURL(file);
      previewImg.src = dataUrl;
      previewWrap.classList.remove('hidden');
    } catch {
      clearImagePreview();
    }
  });

  removeImageBtn.addEventListener('click', clearImagePreview);

  form.addEventListener('reset', () => {
    setTimeout(() => {
      clearErrors();
      clearImagePreview();
      dateInput.value = today;
    }, 0);
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearErrors();

    const imageFile = imageInput.files[0] || null;
    const formData = {
      itemName: fieldMap.itemName.input.value,
      category: fieldMap.category.input.value,
      description: fieldMap.description.input.value,
      location: fieldMap.location.input.value,
      date: fieldMap.date.input.value,
      contactName: fieldMap.contactName.input.value,
      contactEmail: fieldMap.contactEmail.input.value,
      contactPhone: fieldMap.contactPhone.input.value
    };

    const { isValid, errors } = validateForm(formData, imageFile);
    if (!isValid) {
      renderErrors(errors);
      const firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    let imageData = '';
    if (imageFile) {
      try {
        imageData = await readImageAsDataURL(imageFile);
      } catch {
        fieldMap.itemImage.input.classList.add('is-invalid');
        fieldMap.itemImage.error.textContent = 'Could not process the selected image.';
        return;
      }
    }

    const reportType = reportTypeInput.value === 'Found' ? 'Found' : 'Lost';
    const newItem = {
      id: `item-${Date.now()}`,
      name: formData.itemName.trim(),
      category: formData.category,
      description: formData.description.trim(),
      location: formData.location.trim(),
      date: formData.date,
      contactName: formData.contactName.trim(),
      contactEmail: formData.contactEmail.trim(),
      contactPhone: formData.contactPhone.trim(),
      image: imageData,
      type: reportType,
      status: reportType,
      createdAt: new Date().toISOString()
    };

    onAddItem(newItem);
    form.reset();
    clearImagePreview();
    dateInput.value = today;
    showToast(`${reportType} item "${newItem.name}" reported successfully!`, 'success');
  });

  setReportType('Lost');

  return { setReportType };
}
