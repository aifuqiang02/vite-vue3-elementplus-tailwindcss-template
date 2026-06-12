import type { RouteRecordRaw } from 'vue-router'

const adminChildren: RouteRecordRaw[] = [
  {
    path: 'dashboard',
    name: 'dashboard',
    component: () => import('@/views/dashboard/index.vue'),
    meta: {
      title: '工作台',
      roles: ['admin', 'editor', 'viewer'],
    },
  },
  {
    path: 'admin',
    name: 'admin',
    component: () => import('@/views/admin/index.vue'),
    meta: {
      title: '管理页',
      roles: ['admin'],
    },
  },
  {
    path: 'system/users',
    name: 'system-users',
    component: () => import('@/views/system/user/index.vue'),
    meta: {
      title: '用户列表',
      roles: ['admin'],
    },
  },
  {
    path: 'system/role-menus',
    name: 'system-role-menus',
    component: () => import('@/views/system/role-menu/index.vue'),
    meta: {
      title: '角色菜单',
      roles: ['admin'],
    },
  },
  {
    path: 'system/orgs',
    name: 'system-orgs',
    component: () => import('@/views/system/org/index.vue'),
    meta: {
      title: '组织机构',
      roles: ['admin'],
    },
  },
  {
    path: 'system/positions',
    name: 'system-positions',
    component: () => import('@/views/system/position/index.vue'),
    meta: {
      title: '岗位管理',
      roles: ['admin'],
    },
  },
  {
    path: 'config/basic',
    name: 'config-basic',
    component: () => import('@/views/system/config/basic/index.vue'),
    meta: {
      title: '基本设置',
      roles: ['admin'],
    },
  },
  {
    path: 'config/security-audit',
    name: 'config-security-audit',
    component: () => import('@/views/system/config/security-audit/index.vue'),
    meta: {
      title: '安全审计',
      roles: ['admin'],
    },
  },
]

export const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/login/index.vue'),
    meta: {
      title: '登录',
      guestOnly: true,
    },
  },
  {
    path: '/',
    component: () => import('@/layouts/default-layout.vue'),
    redirect: '/dashboard',
    meta: {
      requiresAuth: true,
    },
    children: adminChildren,
  },
  {
    path: '/',
    component: () => import('@/layouts/default-layout.vue'),
    meta: {
      requiresAuth: true,
    },
    children: [
      {
        path: 'forbidden',
        name: 'forbidden',
        component: () => import('@/views/forbidden/index.vue'),
        meta: {
          title: '无权限访问',
        },
      },
      {
        path: ':pathMatch(.*)*',
        name: 'not-found',
        component: () => import('@/views/not-found/index.vue'),
        meta: {
          title: '页面未找到',
        },
      },
    ],
  },
]
