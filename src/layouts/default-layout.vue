<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { getMenuTree } from '@/services/modules/menu'
import type { MenuTreeNode } from '@/types/menu'

defineOptions({
  name: 'DefaultLayout',
})

defineProps<{
  title?: string
  description?: string
}>()

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const collapsed = ref(false)
const menuTree = ref<MenuTreeNode[]>([])
const activeTopKey = ref('')
const activeMenuKey = ref('')
const openMenuKeys = ref<string[]>([])

const currentTitle = computed(() => String(route.meta.title ?? '仪表盘'))
const sidebarWidthClass = computed(() => (collapsed.value ? 'w-16' : 'w-[240px]'))
const contentOffsetClass = computed(() => (collapsed.value ? 'ml-16' : 'ml-[240px]'))
const topMenus = computed(() => menuTree.value)
const activeTopMenu = computed<MenuTreeNode | null>(() => {
  return topMenus.value.find((item) => item.id === activeTopKey.value) ?? topMenus.value[0] ?? null
})
const sidebarMenus = computed(() => activeTopMenu.value?.children ?? [])

/**
 * 判断左侧菜单是否展开
 */
const isMenuOpen = (key: string) => openMenuKeys.value.includes(key)

/**
 * 切换顶部菜单
 */
const handleTopMenuClick = (menu: MenuTreeNode) => {
  activeTopKey.value = menu.id

  const firstLeaf = findFirstLeaf(menu.children)
  if (firstLeaf) {
    handleLeafMenuClick(firstLeaf)
  }
}

/**
 * 切换左侧二级菜单展开状态
 */
const toggleGroupMenu = (menu: MenuTreeNode) => {
  activeMenuKey.value = menu.id
  if (isMenuOpen(menu.id)) {
    openMenuKeys.value = openMenuKeys.value.filter((key) => key !== menu.id)
    return
  }
  openMenuKeys.value = [...openMenuKeys.value, menu.id]
}

/**
 * 点击叶子菜单并跳转页面
 */
const handleLeafMenuClick = async (menu: MenuTreeNode) => {
  activeMenuKey.value = menu.id
  if (menu.routePath) {
    await router.push(menu.routePath)
  }
}

/**
 * 查找当前菜单组第一个叶子菜单
 */
const findFirstLeaf = (menus: MenuTreeNode[]): MenuTreeNode | null => {
  for (const menu of menus) {
    if (menu.routePath && menu.menuType === '菜单') {
      return menu
    }
    if (menu.children.length > 0) {
      const child = findFirstLeaf(menu.children)
      if (child) {
        return child
      }
    }
  }
  return null
}

/**
 * 查找当前路由对应菜单
 */
const findByRoute = (menus: MenuTreeNode[], path: string): MenuTreeNode | null => {
  for (const menu of menus) {
    if (menu.routePath === path) {
      return menu
    }
    const child = findByRoute(menu.children, path)
    if (child) {
      return child
    }
  }
  return null
}

/**
 * 根据子菜单查找顶层菜单
 */
const findTopByChildId = (menus: MenuTreeNode[], id: string): MenuTreeNode | null => {
  for (const top of menus) {
    if (top.id === id || hasChild(top, id)) {
      return top
    }
  }
  return null
}

/**
 * 判断菜单是否包含指定子节点
 */
const hasChild = (menu: MenuTreeNode, id: string): boolean => {
  return menu.children.some((child) => child.id === id || hasChild(child, id))
}

/**
 * 初始化当前选中菜单
 */
const syncActiveMenu = () => {
  const routeMenu = findByRoute(menuTree.value, route.path)
  if (routeMenu) {
    activeMenuKey.value = routeMenu.id
    const top = findTopByChildId(menuTree.value, routeMenu.id)
    activeTopKey.value = top?.id ?? menuTree.value[0]?.id ?? ''
    openMenuKeys.value = collectParentIds(menuTree.value, routeMenu.id)
    return
  }

  const firstTop = menuTree.value[0]
  activeTopKey.value = firstTop?.id ?? ''
  const firstLeaf = firstTop ? findFirstLeaf(firstTop.children) : null
  activeMenuKey.value = firstLeaf?.id ?? ''
}

/**
 * 收集当前菜单的父级目录 ID
 */
const collectParentIds = (menus: MenuTreeNode[], id: string, parents: string[] = []): string[] => {
  for (const menu of menus) {
    if (menu.id === id) {
      return parents
    }
    const result = collectParentIds(menu.children, id, [...parents, menu.id])
    if (result.length > 0) {
      return result
    }
  }
  return []
}

onMounted(async () => {
  menuTree.value = await getMenuTree()
  syncActiveMenu()
})

/**
 * 退出当前登录账号
 */
const handleSignOut = async () => {
  authStore.signOut()
  await router.push('/login')
}
</script>

<template>
  <div class="flex min-h-screen overflow-hidden bg-[#F2F3F5] text-[#303133]">
    <aside
      class="fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-[#E4E7ED] bg-white transition-[width] duration-200"
      :class="sidebarWidthClass"
    >
      <div class="flex h-[60px] items-center gap-3 border-b border-[#E4E7ED] px-5">
        <div class="flex h-8 w-8 items-center justify-center rounded bg-[#409EFF] text-white">
          <span class="material-symbols-outlined text-lg">shield</span>
        </div>
        <span v-if="!collapsed" class="text-[16px] font-bold text-[#409EFF]">智慧监管</span>
      </div>

      <div class="flex-1 overflow-y-auto py-2">
        <template v-for="menu in sidebarMenus" :key="menu.id">
          <button
            v-if="!menu.children"
            class="flex h-14 w-full cursor-pointer items-center gap-2 px-5 text-left text-[14px] leading-[56px] transition-colors hover:bg-[#f5f7fa]"
            :class="[
              activeMenuKey === menu.id ? 'bg-[#ecf5ff] text-[#409EFF]' : 'text-[#303133]',
              collapsed ? 'justify-center px-0' : '',
            ]"
            type="button"
            @click="handleLeafMenuClick(menu)"
          >
          <span class="material-symbols-outlined">{{ menu.icon }}</span>
          <span v-if="!collapsed">{{ menu.name }}</span>
          </button>

          <div v-else-if="!collapsed" class="space-y-0">
            <button
              class="flex h-14 w-full cursor-pointer items-center justify-between px-5 text-[14px] leading-[56px] transition-colors hover:bg-[#f5f7fa]"
              :class="activeMenuKey === menu.id ? 'text-[#409EFF]' : 'text-[#303133]'"
              type="button"
              @click="toggleGroupMenu(menu)"
            >
              <div class="flex items-center gap-2">
                <span class="material-symbols-outlined">{{ menu.icon }}</span>
                <span>{{ menu.name }}</span>
              </div>
              <span class="material-symbols-outlined text-[14px] opacity-50">
                {{ isMenuOpen(menu.id) ? 'expand_less' : 'expand_more' }}
              </span>
            </button>
            <div v-if="isMenuOpen(menu.id)" class="bg-[#f5f7fa]">
              <button
                v-for="child in menu.children"
                :key="child.id"
                class="flex h-14 w-full items-center pl-12 pr-5 text-sm transition-colors hover:text-[#409EFF]"
                :class="activeMenuKey === child.id ? 'bg-[#ecf5ff] text-[#409EFF]' : 'text-[#303133]'"
                type="button"
                @click="handleLeafMenuClick(child)"
              >
                {{ child.name }}
              </button>
            </div>
          </div>
        </template>
      </div>
    </aside>

    <main class="relative h-screen flex-1 overflow-y-auto bg-[#F2F3F5] transition-[margin-left] duration-200" :class="contentOffsetClass">
      <header class="sticky top-0 z-50 flex h-[60px] w-full items-center justify-between border-b border-[#E4E7ED] bg-white px-5">
        <div class="flex items-center gap-6">
          <button
            class="flex h-8 w-8 items-center justify-center rounded text-[#606266] transition-colors hover:bg-[#f5f7fa] hover:text-[#409EFF]"
            type="button"
            @click="collapsed = !collapsed"
          >
            <span class="material-symbols-outlined text-[20px]">{{ collapsed ? 'menu_open' : 'menu' }}</span>
          </button>

          <div class="flex items-center gap-2 text-sm">
            <span class="cursor-pointer text-[#606266] hover:text-[#409EFF]">管理后台</span>
            <span class="text-[#DCDFE6]">/</span>
            <span class="font-medium text-[#303133]">{{ currentTitle }}</span>
          </div>

          <div class="hidden items-center gap-4 xl:flex">
            <button
              v-for="menu in topMenus"
              :key="menu.id"
              class="text-sm transition-colors"
              :class="activeTopKey === menu.id ? 'font-medium text-[#409EFF]' : 'text-[#606266] hover:text-[#409EFF]'"
              type="button"
              @click="handleTopMenuClick(menu)"
            >
              {{ menu.name }}
            </button>
          </div>

          <div class="relative ml-4 hidden lg:block">
            <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#909399]">search</span>
            <input
              class="w-60 rounded border border-[#DCDFE6] bg-white py-1.5 pl-9 pr-4 text-sm transition-colors focus:border-[#409EFF] focus:outline-none"
              placeholder="搜索资源..."
              type="text"
            />
          </div>
        </div>

        <div class="flex items-center gap-4">
          <button class="relative p-2 text-[#606266] transition-colors hover:text-[#409EFF]" type="button">
            <span class="material-symbols-outlined">notifications</span>
            <span class="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#F56C6C]"></span>
          </button>
          <button class="p-2 text-[#606266] transition-colors hover:text-[#409EFF]" type="button">
            <span class="material-symbols-outlined">settings</span>
          </button>
          <div class="mx-1 h-4 w-px bg-[#DCDFE6]"></div>
          <button
            class="flex items-center gap-3 rounded px-2 py-1 transition-colors hover:bg-[#f5f7fa]"
            type="button"
            @click="handleSignOut"
          >
            <div class="hidden text-right sm:block">
              <p class="text-sm font-medium text-[#303133]">{{ authStore.profile?.name || '管理员 A' }}</p>
            </div>
            <div class="flex h-8 w-8 items-center justify-center rounded-full border border-[#E4E7ED] bg-[#ecf5ff] text-xs text-[#409EFF]">
              管
            </div>
          </button>
        </div>
      </header>

      <div class="space-y-5 p-5">
        <RouterView />
      </div>
    </main>
  </div>
</template>
