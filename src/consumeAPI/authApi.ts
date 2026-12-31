import axios from 'axios'
import type { AxiosError } from 'axios'
import { createStore, useStoreValue } from '@/stores/createStore'

const BASE_URL = import.meta.env.VITE_API_URL

const headerApi = {
  headers: {
    Accept: 'application/json',
  },
}

interface LoginPayload {
  email: string
  password: string
  remember_me?: boolean
}

interface RegisterPayload {
  name: string
  email: string
  password: string
  c_password: string
}

interface LoginResponse {
  data?: { token?: string; name?: string } | null
}

interface RegisterResponse {
  status: number
  message: string
  data?: unknown
}

type LoginResult = { success: true; data: LoginResponse } | { success: false; message: string }

export const tokenStore = createStore<{ token: string | null }>({ token: localStorage.getItem('token') || null })
export const userStore = createStore<{ user: string | null | undefined }>({
  user: localStorage.getItem('name') || null,
})
export const loadingStore = createStore({ loading: false })
export const errorStore = createStore<{ error: string | null }>({ error: null })

export function getToken(): string | null {
  return tokenStore.getState().token
}

export function useToken(): string | null {
  return useStoreValue(tokenStore, (state) => state.token)
}

export function getUser(): string | null | undefined {
  return userStore.getState().user
}

export function useUser(): string | null | undefined {
  return useStoreValue(userStore, (state) => state.user)
}

export function getLoading(): boolean {
  return loadingStore.getState().loading
}

export function useLoading(): boolean {
  return useStoreValue(loadingStore, (state) => state.loading)
}

export function getError(): string | null {
  return errorStore.getState().error
}

export function useError(): string | null {
  return useStoreValue(errorStore, (state) => state.error)
}

function handleError(error: AxiosError<{ message?: string }>): RegisterResponse {
  if (error.response) {
    const { status, statusText, data } = error.response
    errorStore.setState({ error: `Error ${status}: ${data?.message || statusText}` })
    return {
      status,
      message: data?.message || 'Terjadi kesalahan server',
      data: null,
    }
  }
  if (error.request) {
    const message = 'Server tidak merespon. Coba lagi nanti.'
    errorStore.setState({ error: message })
    return { status: 503, message, data: null }
  }
  const message = 'Terjadi kesalahan: ' + error.message
  errorStore.setState({ error: message })
  return { status: 500, message, data: null }
}

export const login = async (payload: LoginPayload): Promise<LoginResult> => {
  loadingStore.setState({ loading: true })
  errorStore.setState({ error: null })

  try {
    const response = await axios.post<LoginResponse>(
      `${BASE_URL}/api/v1/app/auth/login`,
      { remember_me: true, ...payload },
      headerApi,
    )

    if (response.data?.data?.token) {
      const { token, name } = response.data.data
      tokenStore.setState({ token })
      userStore.setState({ user: name })
      localStorage.setItem('token', token)
      localStorage.setItem('name', String(name))
    }

    return {
      success: true,
      data: response.data,
    }
  } catch (error) {
    const requestError = error as AxiosError
    if (requestError.response?.status === 401) {
      return { success: false, message: 'Email atau password salah' }
    }
    return { success: false, message: requestError.message || 'Terjadi kesalahan saat login' }
  } finally {
    loadingStore.setState({ loading: false })
  }
}

export const register = async (payload: RegisterPayload): Promise<RegisterResponse> => {
  loadingStore.setState({ loading: true })
  errorStore.setState({ error: null })

  try {
    const response = await axios.post<RegisterResponse>(`${BASE_URL}/api/v1/app/auth/register`, payload, headerApi)
    return response.data
  } catch (error) {
    return handleError(error as AxiosError<{ message?: string }>)
  } finally {
    loadingStore.setState({ loading: false })
  }
}

export const clearSession = (): void => {
  tokenStore.setState({ token: null })
  userStore.setState({ user: null })
  localStorage.removeItem('token')
  localStorage.removeItem('name')
}

export const logout = async (): Promise<void> => {
  const sessionToken = getToken()
  clearSession()
  if (!sessionToken) return

  await axios
    .post(
      `${BASE_URL}/api/v1/app/auth/logout`,
      {},
      {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${sessionToken}`,
        },
        timeout: 5000,
      },
    )
    .catch(() => null)
}
