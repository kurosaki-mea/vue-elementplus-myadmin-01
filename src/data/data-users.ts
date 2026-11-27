// 用户数据
// data：准备数据

// 导入用户类型定义
import type { User } from '@/types/types-users'

// 用户数据
export const users: User[] = [
  {
    id: 1,
    name: 'Tom',
    age: 24,
    email: 'tom@example.com',
    role: '管理员',
    status: true
  },
  {
    id: 2,
    name: 'Jerry',
    age: 22,
    email: 'jerry@example.com',
    role: '普通用户',
    status: true
  }
]
