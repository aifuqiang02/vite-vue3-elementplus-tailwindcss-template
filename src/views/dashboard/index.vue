<script setup lang="ts">
defineOptions({
  name: 'DashboardView',
})

const stats = [
  { label: '今日线索', value: '128', icon: 'person', tag: '+12%', color: 'primary' },
  { label: '本月任务', value: '342', icon: 'payments', tag: '+8.4%', color: 'warning' },
  { label: '在办案件', value: '1,204', icon: 'timer', tag: '-2.1%', color: 'primary' },
  { label: '待处理任务', value: '86', icon: 'assignment_late', tag: '24 紧急', color: 'danger' },
]

const activities = [
  { name: '李子豪', email: '执法一中队', action: '提交线索核查记录', status: '成功', time: '2分钟前', initials: 'LZ' },
  { name: '王美玲', email: '市场监管所', action: '导出统计报表', status: '处理中', time: '15分钟前', initials: 'WM' },
  { name: '张坤', email: '法制审核岗', action: '退回处罚审批', status: '失败', time: '1小时前', initials: 'ZK' },
]
</script>

<template>
  <div class="space-y-5">
    <div class="flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <h1 class="mb-1 text-[22px] font-semibold leading-[30px] text-[#303133]">仪表盘概览</h1>
        <p class="text-sm text-[#606266]">欢迎回来，这是您今天的系统运行状态。</p>
      </div>
      <div class="flex gap-3">
        <button class="flex items-center gap-2 rounded border border-[#DCDFE6] bg-white px-4 py-2 text-sm transition-colors hover:border-[#409EFF] hover:text-[#409EFF]">
          <span class="material-symbols-outlined text-[16px]">calendar_today</span>
          <span>过去 30 天</span>
        </button>
        <button class="flex items-center gap-2 rounded bg-[#409EFF] px-4 py-2 text-sm text-white shadow-sm transition-all hover:opacity-90">
          <span class="material-symbols-outlined text-[16px]">download</span>
          <span>导出数据</span>
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-4">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="rounded border border-[#E4E7ED] bg-white p-5 transition-shadow hover:shadow-md"
      >
        <div class="mb-4 flex items-start justify-between">
          <div
            class="flex h-10 w-10 items-center justify-center rounded"
            :class="{
              'bg-[#ecf5ff] text-[#409EFF]': stat.color === 'primary',
              'bg-[#fdf6ec] text-[#E6A23C]': stat.color === 'warning',
              'bg-[#fef0f0] text-[#F56C6C]': stat.color === 'danger',
            }"
          >
            <span class="material-symbols-outlined">{{ stat.icon }}</span>
          </div>
          <span
            class="rounded border px-2 py-0.5 text-[12px]"
            :class="{
              'border-[#d9ecff] bg-[#ecf5ff] text-[#409EFF]': stat.color === 'primary',
              'border-[#faecd8] bg-[#fdf6ec] text-[#E6A23C]': stat.color === 'warning',
              'border-[#fde2e2] bg-[#fef0f0] text-[#F56C6C]': stat.color === 'danger',
            }"
          >
            {{ stat.tag }}
          </span>
        </div>
        <p class="mb-1 text-sm text-[#606266]">{{ stat.label }}</p>
        <h3 class="text-2xl font-bold">{{ stat.value }}</h3>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-gutter xl:grid-cols-3">
      <div class="rounded border border-[#E4E7ED] bg-white xl:col-span-2">
        <div class="flex items-center justify-between border-b border-[#E4E7ED] px-5 py-4">
          <h2 class="text-[16px] font-bold text-[#303133]">最近活动记录</h2>
          <button class="text-sm text-[#409EFF] hover:opacity-80">查看全部</button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left">
            <thead class="bg-[#f5f7fa]">
              <tr>
                <th class="border-b border-[#E4E7ED] px-5 py-3 text-sm font-bold text-[#606266]">用户</th>
                <th class="border-b border-[#E4E7ED] px-5 py-3 text-sm font-bold text-[#606266]">操作类型</th>
                <th class="border-b border-[#E4E7ED] px-5 py-3 text-sm font-bold text-[#606266]">状态</th>
                <th class="border-b border-[#E4E7ED] px-5 py-3 text-sm font-bold text-[#606266]">操作时间</th>
                <th class="border-b border-[#E4E7ED] px-5 py-3 text-right text-sm font-bold text-[#606266]">管理</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#E4E7ED]">
              <tr v-for="item in activities" :key="item.name" class="transition-colors hover:bg-[#f5f7fa]">
                <td class="px-5 py-3">
                  <div class="flex items-center gap-3">
                    <div class="flex h-8 w-8 items-center justify-center rounded-full border border-[#DCDFE6] bg-[#f5f7fa] text-xs text-[#909399]">
                      {{ item.initials }}
                    </div>
                    <div>
                      <p class="text-sm font-medium text-[#303133]">{{ item.name }}</p>
                      <p class="text-[12px] text-[#606266]">{{ item.email }}</p>
                    </div>
                  </div>
                </td>
                <td class="px-5 py-3 text-sm text-[#303133]">{{ item.action }}</td>
                <td class="px-5 py-3">
                  <span
                    class="inline-flex rounded border px-2 py-0.5 text-[12px]"
                    :class="{
                      'border-[#e1f3d8] bg-[#f0f9eb] text-[#67C23A]': item.status === '成功',
                      'border-[#d9ecff] bg-[#ecf5ff] text-[#409EFF]': item.status === '处理中',
                      'border-[#fde2e2] bg-[#fef0f0] text-[#F56C6C]': item.status === '失败',
                    }"
                  >
                    {{ item.status }}
                  </span>
                </td>
                <td class="px-5 py-3 text-sm text-[#606266]">{{ item.time }}</td>
                <td class="px-5 py-3 text-right">
                  <button class="text-[#909399] transition-colors hover:text-[#409EFF]">
                    <span class="material-symbols-outlined">more_vert</span>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="space-y-gutter">
        <div class="rounded border border-[#E4E7ED] bg-white p-5">
          <div class="mb-6 flex items-center justify-between">
            <h2 class="text-[16px] font-bold text-[#303133]">系统运行状况</h2>
            <span class="material-symbols-outlined text-[#67C23A]">check_circle</span>
          </div>
          <div class="space-y-6">
            <div>
              <div class="mb-2 flex justify-between text-sm">
                <span class="text-[#606266]">CPU 使用率</span>
                <span class="font-bold">24%</span>
              </div>
              <div class="h-1.5 w-full overflow-hidden rounded-full bg-[#f5f7fa]">
                <div class="h-full bg-[#409EFF] transition-all duration-500" style="width: 24%"></div>
              </div>
            </div>
            <div>
              <div class="mb-2 flex justify-between text-sm">
                <span class="text-[#606266]">内存占用</span>
                <span class="font-bold">58%</span>
              </div>
              <div class="h-1.5 w-full overflow-hidden rounded-full bg-[#f5f7fa]">
                <div class="h-full bg-[#409EFF] transition-all duration-500" style="width: 58%"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="group relative overflow-hidden rounded bg-[#409EFF] p-6 text-white shadow-lg">
          <div class="relative z-10">
            <h3 class="mb-1 text-lg font-bold">风险趋势</h3>
            <p class="mb-6 text-[12px] opacity-80">根据当前数据，明日高风险任务预计增长 15%</p>
            <div class="flex h-16 items-end gap-1.5">
              <div class="h-[40%] flex-1 rounded-sm bg-white/20"></div>
              <div class="h-[60%] flex-1 rounded-sm bg-white/30"></div>
              <div class="h-[50%] flex-1 rounded-sm bg-white/40"></div>
              <div class="h-[80%] flex-1 rounded-sm bg-white/50"></div>
              <div class="h-[70%] flex-1 rounded-sm bg-white/60"></div>
              <div class="h-[95%] flex-1 rounded-sm bg-white"></div>
            </div>
          </div>
          <div class="absolute -bottom-4 -right-4 opacity-10">
            <span class="material-symbols-outlined text-[100px]">trending_up</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
