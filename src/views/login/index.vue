<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'

defineOptions({
  name: 'LoginView',
})

const authStore = useAuthStore()
const route = useRoute()
const router = useRouter()
const loading = ref(false)
const errorMessage = ref('')
const showPassword = ref(false)
const remember = ref(true)
const form = reactive({
  username: 'admin',
  password: '123456',
})

/**
 * 提交登录表单
 */
const handleSubmit = async () => {
  loading.value = true
  errorMessage.value = ''

  try {
    await authStore.signIn(form)
    ElMessage.success('登录成功')
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : authStore.redirectAfterLogin
    await router.push(redirect)
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : '登录失败'
    ElMessage.error(errorMessage.value)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-[#f0f2f5] px-6 text-[#1b1c1c]">
    <main class="relative z-10 w-full max-w-[440px]">
      <div class="mb-8 text-center">
        <div class="mb-4 inline-flex items-center justify-center border border-[#d9d9d9] bg-white p-3">
          <span
            class="material-symbols-outlined text-[32px] text-[#1890ff]"
            style="font-variation-settings: 'FILL' 1"
          >admin_panel_settings</span>
        </div>
        <h1 class="mb-1 font-['Inter'] text-[30px] font-bold leading-[38px] tracking-[-0.02em] text-[#1b1c1c]">
          管理控制台
        </h1>
        <p class="font-['Inter'] text-[14px] leading-[22px] text-[#404753]">企业管理系统安全登录</p>
      </div>

      <div class="border border-[#d9d9d9] bg-white p-8 md:p-10">
        <form class="space-y-6" @submit.prevent="handleSubmit">
          <div class="space-y-2">
            <label class="block font-['Inter'] text-[14px] font-medium leading-5 text-[#404753]" for="username">
              用户名 / 邮箱
            </label>
            <div class="group relative">
              <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <span class="material-symbols-outlined text-[20px] text-[#d9d9d9] transition-colors group-focus-within:text-[#1890ff]">
                  person
                </span>
              </div>
              <input
                id="username"
                v-model="form.username"
                class="block w-full rounded-[4px] border border-[#d9d9d9] bg-white py-2.5 pl-10 pr-4 font-['Inter'] text-[14px] leading-[22px] text-[#1b1c1c] transition-all placeholder:text-[#d9d9d9] focus:border-[#1890ff] focus:outline-none focus:ring-0"
                name="username"
                placeholder="请输入用户名"
                type="text"
              />
            </div>
          </div>

          <div class="space-y-2">
            <div class="flex items-center justify-between">
              <label class="block font-['Inter'] text-[14px] font-medium leading-5 text-[#404753]" for="password">
                密码
              </label>
              <button
                class="font-['Inter'] text-[12px] font-semibold leading-4 text-[#1890ff] transition-colors hover:text-[#40a9ff]"
                type="button"
              >
                忘记密码？
              </button>
            </div>
            <div class="group relative">
              <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <span class="material-symbols-outlined text-[20px] text-[#d9d9d9] transition-colors group-focus-within:text-[#1890ff]">
                  lock
                </span>
              </div>
              <input
                id="password"
                v-model="form.password"
                class="block w-full rounded-[4px] border border-[#d9d9d9] bg-white py-2.5 pl-10 pr-12 font-['Inter'] text-[14px] leading-[22px] text-[#1b1c1c] transition-all placeholder:text-[#d9d9d9] focus:border-[#1890ff] focus:outline-none focus:ring-0"
                name="password"
                placeholder="请输入密码"
                :type="showPassword ? 'text' : 'password'"
              />
              <button
                class="absolute inset-y-0 right-0 flex items-center pr-3 text-[#d9d9d9] transition-colors hover:text-[#1b1c1c]"
                type="button"
                @click="showPassword = !showPassword"
              >
                <span class="material-symbols-outlined text-[20px]">{{ showPassword ? 'visibility_off' : 'visibility' }}</span>
              </button>
            </div>
          </div>

          <div class="flex items-center">
            <input
              id="remember"
              v-model="remember"
              class="h-4 w-4 rounded border-[#d9d9d9] bg-white text-[#1890ff] transition-all focus:ring-0 focus:ring-offset-0"
              name="remember"
              type="checkbox"
            />
            <label class="ml-2 cursor-pointer font-['Inter'] text-[12px] leading-5 text-[#404753]" for="remember">记住我</label>
          </div>

          <p v-if="errorMessage" class="text-sm text-[#F56C6C]">{{ errorMessage }}</p>

          <button
            class="flex w-full items-center justify-center gap-2 rounded-[2px] bg-[#1890ff] px-4 py-3 font-['Inter'] text-[14px] font-medium leading-5 text-white transition-all duration-200 hover:bg-[#40a9ff] active:bg-[#1890ff] disabled:cursor-not-allowed disabled:opacity-70"
            :disabled="loading"
            type="submit"
          >
            <svg v-if="loading" class="h-5 w-5 animate-spin text-white" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
              <path
                class="opacity-75"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                fill="currentColor"
              />
            </svg>
            <span>{{ loading ? '登录中...' : '登录' }}</span>
            <span v-if="!loading" class="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </form>

        <div class="mt-8 flex flex-col gap-4 border-t border-[#e8e8e8] pt-6">
          <div class="flex items-center justify-center gap-2 text-[#404753]">
            <span class="font-['Inter'] text-[12px] leading-5">需要协助？请联系</span>
            <span class="font-['Inter'] text-[12px] font-semibold leading-4 text-[#1890ff]">系统管理员</span>
          </div>
        </div>
      </div>

      <footer class="mt-8 text-center">
        <p class="font-['Inter'] text-[12px] font-semibold leading-4 text-[#404753]/70">
          © 2024 管理控制台. 保留所有权利。
        </p>
      </footer>
    </main>
  </div>
</template>
