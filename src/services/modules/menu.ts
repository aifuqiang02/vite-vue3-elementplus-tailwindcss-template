import { httpClient } from '@/services/http'
import type { MenuTreeNode } from '@/types/menu'

interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

/**
 * 获取后台菜单树
 */
export const getMenuTree = async () => {
  const response = await httpClient.get<ApiResponse<MenuTreeNode[]>>('/system/menus/tree')

  return response.data
}
