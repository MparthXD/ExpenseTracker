import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import {
  getUserExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
} from "../lib/database";

const ExpenseContext = createContext(null);

export const ExpenseProvider = ({ children }) => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);

  // Always load when user changes
  useEffect(() => {
    if (!user) {
      setTransactions([]);
      return;
    }

    loadExpenses(user.$id);
  }, [user]);

  const loadExpenses = async (userId) => {
    const res = await getUserExpenses(userId);
    setTransactions(res.documents); // REPLACE, not merge
  };

  const addTransaction = async (txn) => {
    await createExpense(user.$id, txn);
    await loadExpenses(user.$id);
  };

  const deleteTransaction = async (id) => {
    await deleteExpense(id);
    await loadExpenses(user.$id);
  };

  const editTransaction = async (id, updateTxn) => {
    const cleanData = {
      title: updateTxn.title,
      amount: Number(updateTxn.amount),
      type: "expense",
    };

    await updateExpense(id, cleanData);
    await loadExpenses(user.$id);   // <-- THIS WAS BROKEN
  };

  const summary = {
    expense: transactions.reduce((a, b) => a + Math.abs(b.amount), 0),
  };

  return (
    <ExpenseContext.Provider
      value={{
        transactions,
        addTransaction,
        deleteTransaction,
        editTransaction,
        summary,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpense = () => useContext(ExpenseContext);
