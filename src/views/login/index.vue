<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElButton, ElForm, ElFormItem, ElInput, ElMessage } from 'element-plus'
import DefaultLayout from '@/layouts/default-layout.vue'
import { useAuthStore } from '@/stores/auth'

defineOptions({
  name: 'LoginView',
})

const authStore = useAuthStore()
const route = useRoute()
const router = useRouter()
const loading = ref(false)
const errorMessage = ref('')
const form = reactive({
  username: 'admin',
  password: '123456',
})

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
  <DefaultLayout title="后台登录" description="Mock 环境可使用 admin 或 editor 登录。">
    <section class="mx-auto max-w-xl rounded-4xl border border-white/10 bg-white p-8 text-ink shadow-panel">
      <el-form label-position="top" @submit.prevent="handleSubmit">
        <el-form-item label="账号">
          <el-input v-model="form.username" placeholder="admin / editor" />
        </el-form-item>

        <el-form-item label="密码">
          <el-input v-model="form.password" type="password" show-password placeholder="至少 6 位" />
        </el-form-item>

        <p v-if="errorMessage" class="mb-4 text-sm text-rose-500">{{ errorMessage }}</p>

        <div class="flex flex-wrap gap-3">
          <el-button type="primary" :loading="loading" @click="handleSubmit">登录</el-button>
          <el-button @click="$router.push('/')">返回首页</el-button>
        </div>
      </el-form>
    </section>
  </DefaultLayout>
</template>
