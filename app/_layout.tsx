import { Stack } from 'expo-router'
import { AuthProvider } from '../src/auth/AuthContext'
import { useExpense } from '../../src/context/ExpenseContext'
import { ExpenseProvider } from '../src/context/ExpenseContext'



export default function RootLayout() {
  return (
    <AuthProvider>
      <ExpenseProvider>
        <Stack />
      </ExpenseProvider>
    </AuthProvider>
  )
}
