<script setup lang="ts">
import { ElButton, ElResult } from 'element-plus'

defineOptions({
  name: 'AdminView',
})
</script>

<template>
  <section class="rounded border border-[#E4E7ED] bg-white p-5">
    <el-result icon="success" title="管理员权限已生效" sub-title="当前账号具备访问后台控制能力。">
      <template #extra>
        <el-button type="primary" @click="$router.push('/dashboard')">返回工作台</el-button>
      </template>
    </el-result>
  </section>
</template>
