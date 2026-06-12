/**
 * 后台菜单树节点
 */
export interface MenuTreeNode {
  /** 菜单 ID */
  id: string
  /** 上级菜单 ID */
  parentId?: string | null
  /** 菜单类型：目录、菜单、按钮 */
  menuType: string
  /** 菜单编码 */
  code: string
  /** 菜单名称 */
  name: string
  /** 路由路径 */
  routePath?: string | null
  /** 页面组件路径 */
  componentPath?: string | null
  /** 权限标识 */
  permissionCode?: string | null
  /** 菜单图标 */
  icon?: string | null
  /** 排序号 */
  sortOrder?: number | null
  /** 子菜单 */
  children: MenuTreeNode[]
}
