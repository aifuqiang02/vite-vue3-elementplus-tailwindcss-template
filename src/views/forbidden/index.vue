<script setup lang="ts">
import { ElButton, ElResult } from 'element-plus'

defineOptions({
  name: 'ForbiddenView',
})
</script>

<template>
  <section class="rounded border border-[#E4E7ED] bg-white p-5">
    <el-result icon="warning" title="没有权限" sub-title="请切换到管理员账号，或联系系统管理员分配权限。">
      <template #extra>
        <el-button type="primary" @click="$router.push('/dashboard')">回到工作台</el-button>
      </template>
    </el-result>
  </section>
</template>
