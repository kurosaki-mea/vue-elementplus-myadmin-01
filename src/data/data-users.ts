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
    status: true // 状态：true表示正常，false表示禁用
  },
  {
    id: 2,
    name: 'Jerry',
    age: 22,
    email: 'jerry@example.com',
    role: '普通用户',
    status: true 
  },
  {
    id: 3,
    name: 'Lily',
    age: 28,
    email: 'lily@example.com',
    role: '普通用户',
    status: true
  },
  {
    id: 4,
    name: 'Mike',
    age: 30,
    email: 'mike@example.com',
    role: '普通用户',
    status: true
  },
  {
    id: 5,
    name: 'Nancy',
    age: 26,
    email: 'nancy@example.com',
    role: '普通用户',
    status: true
  },
  {
    id: 6,
    name: 'Tom222',
    age: 25,
    email: 'tom222@example.com',
    role: '普通用户',
    status: true
  }
]
