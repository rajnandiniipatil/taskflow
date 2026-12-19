// Display a date like "31 Dec 2026". Dates are stored as UTC midnight,
// so we format in UTC to avoid showing the previous day in some timezones.
export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  });

// Convert a stored date to the "YYYY-MM-DD" text an <input type="date"> needs
export const toDateInputValue = (iso) => (iso ? iso.slice(0, 10) : '');

// "In Progress" -> "in-progress" (used for CSS badge class names)
export const toClassName = (text) => text.toLowerCase().replace(/\s+/g, '-');

// Past due date and not finished?
export const isOverdue = (task) => {
  if (!task.dueDate || task.status === 'Completed') return false;
  const today = new Date().toISOString().slice(0, 10);
  return task.dueDate.slice(0, 10) < today;
};