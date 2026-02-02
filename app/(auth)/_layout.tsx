import { Redirect, Stack } from 'expo-router'
import { useAuth } from '../../src/auth/AuthContext'

export default function AuthLayout() {
  const { isAuthenticated, isLoading } = useAuth()

  if (!isLoading && isAuthenticated) {
    return <Redirect href="/dashboard" />
  }

  return <Stack />
}
