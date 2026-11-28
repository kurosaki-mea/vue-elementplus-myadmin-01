# vue-elementplus-myadmin-01
项目名：用户管理系统
技术栈：Vue3 + ElementPlus + TypeScript
项目介绍：这是一个基于Vue3 + ElementPlus + TypeScript的用户管理系统，用于管理用户信息。

# 项目建造流程
1. 文件夹规划（部分，非完整） - src/
   - src/components/ // 存放可以复用的组件
   - src/types/ // 存放数据类型定义
   - src/data/ // 存放数据
   - src/views/ // 存放页面组件
   - src/App.vue // 应用入口
2. 新建文件
首先在 `src/types/` 目录下新建一个文件 `types-users.ts`，用于定义用户数据类型。
其次在 `src/data/` 目录下新建一个文件 `data-users.ts`，用于准备用户数据。
接着在 `src/views/` 目录下新建一个文件 `UserManagement.vue`，用于编写用户管理页面。
3. 编写代码
3.0 安装element-plus组件库 并导入
```bash
npm install element-plus --save
```
```bash
// src/main.ts
import ElementPlus from 'element-plus'  // 1.引入element-plus组件库
import 'element-plus/dist/index.css'    // 2.引入element-plus的样式
  
const app = createApp(App)

app.use(router)
app.use(ElementPlus) // 3.使用element-plus组件库

app.mount('#app')
```

3.1 先定义用户数据类型，定义一个用户对象，放到 `src/types/` 目录下的 `types-users.ts` 文件中。
例如：
```ts
// src/types/types-users.ts
export interface User {
  id: number;
  name: string;
  age: number;
  email: string;
  role: string;
  status: boolean;
}
```
3.2 再准备用户数据，放到 `src/data/` 目录下的 `data-users.ts` 文件中。
例如：
```ts
// src/data/data-users.ts
export const users: User[] = [
  {
    id: 1,
    name: 'Tom',
    age: 24,
    email: 'tom@example.com',
    role: '管理员',
    status: true
  },...// 其他用户对象
]
```
3.3 最后，在 `src/views/UserManagement.vue` 文件中导入这些数据，用于渲染用户列表页面。
例如：
```ts
// src/views/UserManagement.vue
import { users } from '@/data/data-users' // 导入用户数据
```
***这样，不同的文件之间就建立了联系***
***这样，不同的文件之间就建立了联系***
***这样，不同的文件之间就建立了联系***
3.4 最后，在 `src/views/UserManagement.vue` 文件中编写用户列表页面的代码。
例如：
```ts
// src/views/UserManagement.vue
<template>
    <h1>用户管理</h1>
    <ul>
      <li v-for="user in users" :key="user.id">
        {{ user.name }} ({{ user.email }})
      </li>
    </ul>
</template>
```
