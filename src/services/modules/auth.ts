import { httpClient } from '@/services/http'
import type { LoginPayload, LoginResponse, RefreshTokenPayload } from '@/types/auth'
import { mockRefreshTokens, mockUsers } from './auth-mock'

interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

const shouldUseMockAuth = import.meta.env.MODE === 'test'

export const login = async (payload: LoginPayload) => {
  if (shouldUseMockAuth) {
    await new Promise((resolve) => window.setTimeout(resolve, 300))

    const user = mockUsers[payload.username]

    if (!user || payload.password.length < 6) {
      throw new Error('用户名或密码错误，Mock 环境可使用 admin/editor + 任意 6 位以上密码登录')
    }

    return user
  }

  const response = await httpClient.post<ApiResponse<LoginResponse>>('/auth/login', payload)

  return response.data
}

export const refreshAccessToken = async (payload: RefreshTokenPayload) => {
  if (shouldUseMockAuth) {
    await new Promise((resolve) => window.setTimeout(resolve, 150))

    const session = mockRefreshTokens[payload.refreshToken]

    if (!session) {
      throw new Error('刷新登录态失败，请重新登录')
    }

    return session
  }

  const response = await httpClient.post<ApiResponse<LoginResponse>>('/auth/refresh', payload, {
    headers: {
      Authorization: undefined,
    },
  })

  return response.data
}
