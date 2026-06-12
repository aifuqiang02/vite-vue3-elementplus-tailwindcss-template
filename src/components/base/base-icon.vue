<script setup lang="ts">
import {
  ArrowRight,
  Bell,
  Calendar,
  Check,
  Document,
  Download,
  Hide,
  Histogram,
  Key,
  Lock,
  Menu,
  MoreFilled,
  Search,
  Setting,
  TrendCharts,
  User,
  UserFilled,
  View,
  Warning,
} from '@element-plus/icons-vue'
import { computed } from 'vue'

defineOptions({
  name: 'BaseIcon',
})

const props = defineProps<{
  name: string
}>()

const iconMap = {
  admin: UserFilled,
  arrowRight: ArrowRight,
  assignment: Document,
  bell: Bell,
  calendar: Calendar,
  check: Check,
  dashboard: Histogram,
  document: Document,
  download: Download,
  group: User,
  hide: Hide,
  key: Key,
  lock: Lock,
  menu: Menu,
  more: MoreFilled,
  search: Search,
  setting: Setting,
  shield: Lock,
  trend: TrendCharts,
  user: User,
  view: View,
  warning: Warning,
}

const component = computed(() => iconMap[props.name as keyof typeof iconMap] ?? Document)
</script>

<template>
  <component :is="component" aria-hidden="true" />
</template>
