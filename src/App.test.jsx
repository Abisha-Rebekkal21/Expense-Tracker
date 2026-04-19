import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import React from 'react';
import App from './App';

// Mock localStorage
const localStorageMock = (() => {
  let store = {};
  return {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => { store[key] = value.toString(); },
    clear: () => { store = {}; }
  };
})();
Object.defineProperty(window, 'localStorage', { value: localStorageMock });

describe('Expense Tracker Integration', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('adds a new transaction and updates the balance', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Initial balance should be 0.00 in the main heading
    const balanceHeading = screen.getByRole('heading', { level: 1 });
    expect(balanceHeading.textContent).toBe('$0.00');

    // Fill the form
    const textInput = screen.getByPlaceholderText(/what was this for/i);
    const amountInput = screen.getByPlaceholderText(/0\.00/i);
    const addButton = screen.getByRole('button', { name: /add transaction/i });
    
    // Open category dropdown
    const categoryDropdown = screen.getByText(/select category/i);
    await user.click(categoryDropdown);
    
    // Select "Salary" from dropdown
    const salaryOption = await screen.findByText('Salary');
    await user.click(salaryOption);

    // Select Income type
    const incomeButton = screen.getByRole('button', { name: /income/i });
    await user.click(incomeButton);

    // Enter details
    await user.type(textInput, 'Part-time job');
    await user.type(amountInput, '1000');
    
    // Submit
    await user.click(addButton);

    // Check if transaction appears in history
    expect(await screen.findByText('Part-time job')).toBeDefined();
    expect(screen.getByText('Salary')).toBeDefined(); // Category label

    // Check if balance updated
    expect(balanceHeading.textContent).toBe('$1000.00');
  });

  it('deletes a transaction and updates the balance', async () => {
    const user = userEvent.setup();
    render(<App />);

    const balanceHeading = screen.getByRole('heading', { level: 1 });
    
    // Add a transaction first
    const textInput = screen.getByPlaceholderText(/what was this for/i);
    const amountInput = screen.getByPlaceholderText(/0\.00/i);
    const addButton = screen.getByRole('button', { name: /add transaction/i });
    
    await user.click(screen.getByText(/select category/i));
    await user.click(await screen.findByText('Food'));
    
    // Select Expense type
    const expenseButton = screen.getByRole('button', { name: /expense/i });
    await user.click(expenseButton);

    // Enter details
    await user.type(textInput, 'Groceries');
    await user.type(amountInput, '50');
    await user.click(addButton);

    // Verify it exists
    const transactionItem = await screen.findByText('Groceries');
    expect(transactionItem).toBeDefined();
    expect(balanceHeading.textContent).toBe('$-50.00');

    // The trash icon is now identifiable by aria-label
    const deleteButton = screen.getByLabelText(/delete transaction/i);
    await user.click(deleteButton);

    // Verify it's gone
    await waitFor(() => {
      expect(screen.queryByText('Groceries')).toBeNull();
    });
    
    // Balance should be back to 0
    expect(balanceHeading.textContent).toBe('$0.00');
  });
});
