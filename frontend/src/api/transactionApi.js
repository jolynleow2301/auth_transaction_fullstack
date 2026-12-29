import api from "./client";

export const getTransactions = () => {
  return api.get("/transactions");
};

export const createTransaction = (payload) => {
  return api.post("/transactions", payload);
};

export const updateTransaction = (id, payload) => {
  return api.put(`/transactions/${id}`, payload);
};

export const deleteTransaction = (id) => {
  return api.delete(`/transactions/${id}`);
};
