<!-- 用户管理 -->
<!-- views：编写页面 -->
<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage, ElMessageBox, ElNotification } from 'element-plus'
import { users } from '@/data/data-users'  // 导入用户数据
import type { User } from '@/types/types-users'  // 导入用户类型定义
/// 用 Omit<User, 'id'> 表示：除了 id 之外，包含 User 的所有字段
type type_UserForm = Omit<User, 'id'>


//----------
// 数据区  表格数据
//----------
// 1. 转成响应式数组，后续增删改都操作 my_tableUsers.value
// 复制一份用户数据，放到my_tableUsers.value中，这个有响应式数据，后续增删改都操作这个数组
const my_tableUsers = ref<User[]>([...users])


// 搜索用户姓名
const searchName = ref('')  // 搜索用户姓名的绑定值
function handleSearch() {
  console.log('搜索用户:', searchName.value)
  ElMessage.success('搜索用户成功：' + searchName.value)
}


// 被选中的用户id数组
// 多选列 选中的行
let idArr: number[] = [] // 选中的行的id数组, 类型是number数组
const selectedUsers = (val: User[]) => {
  console.log("选中的行为selectedUsers,里面的数据：", val)
  idArr = [] // 清空重置 选中的行的id数组
  // 遍历选中的行，将选中的行的id添加到idArr数组
  val.forEach((item: User) => {
    // forEach遍历选中的行，每一个行都是item，然后将item.id添加到idArr数组
    idArr.push(item.id)  // 例如：[1,2,3]，push追加到idArr数组中
  })
  console.log("选中的行的id数组idArr:", idArr)
}

//----------
// 添加用户
//----------
// 新增用户表单数据 存放到formUser.value 首先初始化为空字符串
const formUser = ref<type_UserForm>({
  name: '',
  age: 0,
  email: '',
  role: '普通用户',  // 默认角色是普通用户
  status: true,  // 默认状态是启用
})
// 新增用户弹窗对话框是否显示 默认false关闭
const addUser_dialog_isOpen = ref(false)
// 新增用户 弹窗对话框 显示并填写表单
function handleAddUser() {
  console.log('打开添加用户弹窗对话框，前，弹窗对话框状态值：', addUser_dialog_isOpen.value)
  // 新增用户 弹窗对话框 显示并填写表单
  addUser_dialog_isOpen.value = true
  console.log('打开添加用户弹窗对话框，后，弹窗对话框状态值：', addUser_dialog_isOpen.value)
  ElMessage.info('已打开添加用户弹窗对话框')
}
// 新增用户弹窗对话框关闭时，将addUser_dialog_isOpen.value设置为false
function dialogClose() {
  addUser_dialog_isOpen.value = false  // 将弹窗对话框关闭状态设置为false
  console.log('关闭添加用户弹窗对话框，后，弹窗对话框状态值：', addUser_dialog_isOpen.value)
}
// 重置表单
function resetForm() {
  formUser.value = {
    name: '', // 只需要把formUser.value赋值为空对象，即可重置表单数据
    age: 0,
    email: '',
    role: '普通用户',  // 默认角色是普通用户
    status: true,  // 默认状态是启用
  }
  ElMessage.info('已重置表单')
}
// 新增用户 提交表单数据
function handleAddUserSubmit() {
  console.log('提交表单数据:', formUser.value)
  // 
  // 生成新的用户id，用当前最大id+1，比length+1不容易出错，因为length可能会有重复的id
  // 用reduce方法，遍历my_tableUsers.value数组，找到最大的id
  // 初始值max=0，将数组中的每个元素item的id与max进行比较，取较大的那个值作为max
  // 最后返回max，就是数组中最大的id
  // 如果数组为空，返回0
  const maxId = my_tableUsers.value.reduce((max, item) => Math.max(max, item.id), 0)
  const newUser: User = {
    id: maxId + 1,
    // name: formUser.value.name,
    // age: formUser.value.age,
    // email: formUser.value.email,
    // role: formUser.value.role,
    // status: formUser.value.status,
    ...formUser.value,  // 直接展开formUser.value对象，将所有属性添加到newUser对象中，和上面的注释属性相同
  }
  // 新增用户表单数据 存放到users数组中 将newUser对象添加到users数组中
  my_tableUsers.value.push(newUser)
  console.log('新增用户表单数据 存放到users数组中 将newUser对象添加到users数组中：', my_tableUsers.value)
  // 重置表单
  resetForm()
  // 关闭弹窗对话框
  dialogClose()
  ElMessage.success('新增用户成功')
  // 刷新用户列表表格后，将选中的行的id数组清空
  idArr = []
}

//----------
// 删除用户
//----------
// 删除用户 单独一行删除
function handleDelete(D_user: User) {
  console.log('删除用户:', D_user)
  ElMessageBox.confirm('确认删除用户吗？该用户名是：' + D_user.name, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    // 确认删除用户
    // 从my_tableUsers.value数组中删除选中用户
    my_tableUsers.value = my_tableUsers.value.filter((item: User) => item.id !== D_user.id)
    // filter方法，遍历数组，将数组中所有符合条件的元素返回，符合条件的元素是id不等于user.id的元素
    // 这里用item.id !== D_user.id，是因为item是数组中的每个元素，D_user是一个要被删除的用户
    // 所以，就可以将数组中所有id不等于D_user.id的元素返回，组成一个没有D_user的数组，就是删除选中用户
    ElNotification({
      title: '删除成功',
      message: '已删除用户：' + D_user.name,
      type: 'success',  // 成功提示
    })
  }).catch(() => {
    ElMessage.info('已取消删除')
  })
}
// 删除用户 选中多行删除 根据id删除 直接删除选中用户id数组selectedUsers
function handleDeleteSelected(selectedUsers: User[]) {
  console.log('【要删除的】被选中的 用户数组:', selectedUsers)
  console.log('【要删除的】被选中的 用户id数组：', idArr)
  // 检查是否选择了用户
  if (idArr.length === 0) {
    ElMessage.warning('请选择要删除的用户')
    return
  }
  // 确认删除用户
  ElMessageBox.confirm('确认删除选中的用户吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    // 确认删除用户
    // 从my_tableUsers.value数组中删除选中用户
    // filter方法遍历数组，把符合某种条件的元素返回，然后条件是由includes方法来判断的
    my_tableUsers.value = my_tableUsers.value.filter(
      // 参数 item 表示数组中的每个元素，用户数组中每一个用户对象
      // 条件是idArr数组中不包含item.id，说明item.id不是选中的用户id，所以返回true
      /////
      // 大白话就是，idArr数组中如果(包含includes)包含了当前用户id，就为真true，但是，
      // 但是我要!取反，有这个id的，为真true的，我不要，我只要没有被选中的，所以返回false不要它
      // 然后，没有这个id的，为假false的，我要，给它!取反变成真true，为true了就返回它
      // 最后，返回的都是没有被选中id的用户对象
      (item: User) => !idArr.includes(item.id)
    )
    // 清空选中的行的id数组
    idArr = []
    ElMessage.success('多选用户删除成功')
  }).catch(() => {
    ElMessage.info('已取消删除')
  })




}

// 编辑用户 编辑该行数据
function handleEdit(user: any) {
  console.log('编辑用户:', user)
  ElMessage.success('编辑用户成功')
}



</script>
<template>
  <div class="user-management">
    <h1>用户管理</h1>
    <!-- 搜索按钮 -->
    <div class="search-button">
      <el-input placeholder="请输入用户姓名" v-model="searchName" clearable style="width:200px"></el-input>
      <el-button type="primary" @click="handleSearch">搜索</el-button>
    </div>
    <!-- 用户列表表格 -->
    <!-- 表格:data数据来源：users数组 
    @selection-change="selectedUsers" 选中行变化时触发,将选中的行的id添加到idArr数组
    -->
    <el-table :data="my_tableUsers" border @selection-change="selectedUsers" style="width: 800px">
      <!-- 多选列 复选框列 -->
      <el-table-column type="selection" width="55" />
      <!-- 用户列表列 -->
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="name" label="姓名" />
      <el-table-column prop="age" label="年龄" width="80" />
      <el-table-column prop="email" label="邮箱" />
      <el-table-column label="操作" width="160">
        <!-- // 这个scope是表格的行数据，包含当前行的所有数据 -->
        <template #default="scope">
          <el-button type="primary" size="default" @click="handleEdit(scope.row)">编辑</el-button>
          <el-button type="danger" size="default" @click="handleDelete(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 操作按钮组：添加用户、删除选中用户 -->
    <div class="button-group">
      <el-button type="primary" @click="handleAddUser">添加用户</el-button>
      <el-button type="primary" @click="handleDeleteSelected">删除选中用户</el-button>
    </div>

    <!-- 新增用户弹窗对话框 -->
    <div class="add-user-dialog">
      <el-dialog v-model="addUser_dialog_isOpen" title="添加用户" width="30%" @close="dialogClose">
        <el-form :model="formUser" label-width="50px" style="max-width: 460px">
          <!-- 表单项：姓名 -->
          <el-form-item label="姓名" prop="name">
            <el-input v-model="formUser.name" placeholder="请输入姓名"></el-input>
          </el-form-item>
          <el-form-item label="年龄" prop="age">
            <el-input-number v-model.number="formUser.age" placeholder="请输入年龄" type="number" :min="16"
              :max="120"></el-input-number>
            <!-- <el-input v-model.number="formUser.age" placeholder="请输入年龄" type="number"></el-input> -->
            <!-- //v-model.number和number的区别是, v-model.number可以自动将输入的字符串转换为数字类型, number是数字类型
              // 但是el-input-number组件可以设置最小值和最大值,而number组件不能设置最小值和最大值
            -->


          </el-form-item>
          <el-form-item label="邮箱" prop="email">
            <el-input v-model="formUser.email" placeholder="请输入邮箱"></el-input>
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="handleAddUserSubmit">提交</el-button>
            <el-button type="info" @click="resetForm">重置</el-button>
          </el-form-item>
        </el-form>

      </el-dialog>
    </div>
  </div>
</template>
<style scoped>
h1 {
  color: red;
}
</style>
