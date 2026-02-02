import { Redirect, Stack } from 'expo-router'
import { useAuth } from '../../src/auth/AuthContext'

export default function ProtectedLayout() {
  const { isAuthenticated, isLoading } = useAuth()

  if (!isLoading && !isAuthenticated) {
    return <Redirect href="/login" />
  }

  return <Stack />
}
