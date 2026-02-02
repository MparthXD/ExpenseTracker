import { databases } from "./appwrite";
import { Query ,ID} from "appwrite";



const DB_ID = "697b3052002d195f81af";
const PROFILE_COLLECTION = "profiles";


export async function getUserIncome(userId: string) {
  const res = await databases.listDocuments(DB_ID, PROFILE_COLLECTION, [
    Query.equal("userId", userId),
  ]);

  if (res.documents.length === 0) return 0;

  return res.documents[0].income ||0;
}


export async function setUserIncome(userId: string, income: number) {
  const res = await databases.listDocuments(DB_ID, PROFILE_COLLECTION, [
    Query.equal("userId", userId),
  ]);

   if (res.documents.length > 0) {
    const doc = res.documents[0]
    return databases.updateDocument(
      DB_ID,
      PROFILE_COLLECTION,
      doc.$id,
      { income }
    )
  }

  // else create new
  return databases.createDocument(
    DB_ID,
    PROFILE_COLLECTION,
    ID.unique(),
    { userId, income }
  )
}


const EXPENSE_COLLECTION = "expenses"

export async function getUserExpenses(userId: string) {
  return databases.listDocuments(DB_ID, EXPENSE_COLLECTION, [
    Query.equal("userId", userId),
  ])
}

export async function createExpense(userId: string, expense: any) {
  return databases.createDocument(DB_ID, EXPENSE_COLLECTION, ID.unique(), {
    userId,
    title: expense.title,
    amount: expense.amount,
    type: "expense",
  })
}


export async function updateExpense(expenseId: string, data: any) {
  return databases.updateDocument(DB_ID, EXPENSE_COLLECTION, expenseId, data)
}

export async function deleteExpense(expenseId: string) {
  return databases.deleteDocument(DB_ID, EXPENSE_COLLECTION, expenseId)
}

export async function addExpenseToDB(
  userId: string,
  title: string,
  amount: number
  
) {
  return databases.createDocument(DB_ID, EXPENSE_COLLECTION, ID.unique(), {
    userId,
    title,
    amount,
    type: "expense",
  });
}
