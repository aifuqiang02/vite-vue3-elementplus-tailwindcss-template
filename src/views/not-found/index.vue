<script setup lang="ts">
import { ElButton, ElResult } from 'element-plus'

defineOptions({
  name: 'NotFoundView',
})
</script>

<template>
  <section class="rounded border border-[#E4E7ED] bg-white p-5">
    <el-result icon="info" title="404" sub-title="请检查地址是否正确，或返回首页继续浏览。">
      <template #extra>
        <el-button type="primary" @click="$router.push('/')">返回首页</el-button>
      </template>
    </el-result>
  </section>
</template>
