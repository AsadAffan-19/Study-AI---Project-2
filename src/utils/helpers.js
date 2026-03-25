/**
 * @file helpers.js
 * @description Utility functions for formatting dates, generating IDs, and checking task status.
 */

import { format, differenceInDays, isPast, parseISO, addDays } from 'date-fns';

/**
 * Formats a date string into a readable format like "Jan 15, 2025"
 * @param {string} dateString - ISO date string
 * @returns {string}
 */
export function formatDate(dateString) {
  if (!dateString) return 'No date';
  return format(parseISO(dateString), 'MMM dd, yyyy');
}

/**
 * Calculates days remaining until a deadline
 * @param {string} dateString - ISO date string
 * @returns {number} - Negative if overdue
 */
export function getDaysUntil(dateString) {
  if (!dateString) return 0;
  return differenceInDays(parseISO(dateString), new Date());
}

/**
 * Generates a unique ID based on the current timestamp
 * @returns {string}
 */
export function generateId() {
  return Date.now().toString();
}

/**
 * Checks if a deadline has passed
 * @param {string} deadline - ISO date string
 * @returns {boolean}
 */
export function isOverdue(deadline) {
  if (!deadline) return false;
  return isPast(parseISO(deadline)) && getDaysUntil(deadline) < 0;
}

/**
 * Schedules a revision date (default 3 days from now)
 * @param {number} days - Number of days to add
 * @returns {string} - ISO date string
 */
export function scheduleRevision(days = 3) {
  return addDays(new Date(), days).toISOString();
}
