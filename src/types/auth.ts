export type UserRole = 'admin' | 'editor' | 'viewer'

export interface UserProfile {
  id: string
  name: string
  email: string
  roles: UserRole[]
}

export interface LoginPayload {
  username: string
  password: string
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

export interface LoginResponse extends AuthTokens {
  profile: UserProfile
}

export interface RefreshTokenPayload {
  refreshToken: string
}
