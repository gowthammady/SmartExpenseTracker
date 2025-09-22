import Expense from '../models/Expense.js';

// Create a new expense
export const createExpense = async (req, res) => {
    const { description, amount, sharedWith } = req.body;

    try {
        const expense = await Expense.create({
            description,
            amount,
            paidBy: req.user._id,
            sharedWith
        });

        res.status(201).json(expense);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

// Get all expenses
export const getExpenses = async (req, res) => {
    try {
        const expenses = await Expense.find()
            .populate('paidBy', 'name email')
            .populate('sharedWith', 'name email');
        res.json(expenses);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};
