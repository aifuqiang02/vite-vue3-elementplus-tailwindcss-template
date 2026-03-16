<script setup lang="ts">
import { computed } from 'vue'
import { ElButton, ElMessage } from 'element-plus'
import DefaultLayout from '@/layouts/default-layout.vue'
import { useAuthStore } from '@/stores/auth'
import { useAppStore } from '@/stores/app'

defineOptions({
  name: 'HomeView',
})

const appStore = useAppStore()
const authStore = useAuthStore()

const metrics = computed(() => [
  { label: 'UI 方案', value: 'Element Plus + Tailwind CSS' },
  { label: '鉴权体系', value: '登录、权限路由、按钮权限、自动续期' },
  { label: '工程能力', value: 'Vitest、ESLint、Oxlint、Husky、CI' },
])

const toggleTheme = () => {
  appStore.setTheme(appStore.isDark ? 'light' : 'dark')
}

const notify = () => {
  ElMessage.success('PC 端模板已完成初始化')
}
</script>

<template>
  <DefaultLayout
    title="PC 端管理后台底座"
    description="适合作为中后台、运营系统和企业内部工具的起点，保留了稳定的工程能力和桌面端布局。"
  >
    <section class="grid gap-6 xl:grid-cols-[1.45fr_0.95fr]">
      <article class="rounded-4xl border border-white/10 bg-white p-6 text-ink shadow-panel">
        <div class="flex items-center justify-between gap-4">
          <div>
            <h2 class="text-xl font-semibold">核心特性</h2>
            <p class="mt-2 text-sm text-slate-500">保留通用底座能力，同时切成更适合后台的桌面端视觉。</p>
          </div>
          <el-button type="primary" @click="notify">消息提示</el-button>
        </div>

        <div class="mt-6 grid gap-4 md:grid-cols-3">
          <div
            v-for="metric in metrics"
            :key="metric.label"
            class="rounded-3xl bg-slate-50 p-4 ring-1 ring-slate-200"
          >
            <p class="text-sm text-slate-500">{{ metric.label }}</p>
            <strong class="mt-2 block text-base leading-7 text-slate-900">{{ metric.value }}</strong>
          </div>
        </div>
      </article>

      <article class="rounded-4xl border border-white/10 bg-ink p-6 text-slate-100 shadow-panel">
        <p class="text-sm text-teal-300">当前登录状态</p>
        <h2 class="mt-3 text-2xl font-semibold">{{ authStore.isAuthenticated ? '已登录' : '未登录' }}</h2>
        <p class="mt-3 text-sm leading-7 text-slate-300">当前角色：{{ authStore.roles.join(', ') || 'guest' }}</p>
        <div class="mt-6 flex flex-wrap gap-3">
          <el-button type="success" @click="toggleTheme">切换主题</el-button>
          <el-button plain @click="$router.push('/dashboard')">进入工作台</el-button>
          <el-button plain @click="$router.push('/login')">登录页</el-button>
        </div>
      </article>
    </section>
  </DefaultLayout>
</template>
