// 用户类型定义
// types：规定数据长什么样
export interface User {
    id: number
    name: string
    age: number
    email: string
    role: string       // 角色 admin/user
    status: boolean   // 是否启用
}