<!-- 用户管理 -->
<!-- views：编写页面 -->
<script setup lang="ts">
import { users } from '@/data/data-users'
</script>
<template>
  <div>
    <h1>用户管理</h1>
    <el-table :data="users" style="width: 100%">
      <el-table-column prop="name" label="姓名" />
      <el-table-column prop="age" label="年龄" />
      <el-table-column prop="email" label="邮箱" />
    </el-table>
  </div>
</template>
<style scoped>
  h1 {
    color: red;
  }
</style>
