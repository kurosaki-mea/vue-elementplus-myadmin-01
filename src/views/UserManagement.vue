<!-- 准备router版本 -->


<!-- 用户管理 -->
<!-- views：编写页面 -->
<script setup lang="ts">
// 导入vue的ref和computed函数
// ref：响应式数据，用于存储数据
// computed：计算属性，根据其他响应式数据，计算出新的响应式数据
import { ref, computed } from 'vue'
import { ElMessage, ElMessageBox, ElNotification } from 'element-plus'
import { users } from '@/data/data-users'  // 导入用户数据
import type { User } from '@/types/types-users'  // 导入用户类型定义
/// 【id限制相关】用 Omit<User, 'id'> 表示：除了 id 之外，包含 User 的所有字段
type type_UserForm = Omit<User, 'id'>
////// type type_UserForm = User // 起一个别名，叫type_UserForm，表示用户表单数据的类型

//----------
// 正则表达式 校验用户名和邮箱是否符合要求
// 用户名：只能包含字母、数字、下划线、中划线、中文字符和点.，长度在3-12之间
// 【中文字符】：\p{Script=Han}/u，表示中文字符，u表示开启unicode模式，p表示匹配unicode字符，Script=Han表示匹配中文字符集
// 邮箱：符合邮箱格式，例如：[a-zA-Z0-9_.]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,6}$
const userNameReg = /^[-_.a-zA-Z0-9\p{Script=Han}]{3,12}$/u
// const userEmailReg = /^[a-zA-Z0-9_.]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,6}$/
// 末尾加一个 i（ignoreCase，忽略大小写）：表示忽略大小写，例如：QQ.com、QQ.COM等都表示qq.com
const userEmailReg = /^[-_.a-zA-Z0-9]+@(qq|email|outlook)\.(com|net)$/i
//----------
// 数据区  表格数据
//----------
// 1. 转成响应式数组，后续增删改都操作 my_tableUsers.value
// 复制一份用户数据，放到my_tableUsers.value中，这个有响应式数据，后续增删改都操作这个数组
const my_tableUsers = ref<User[]>([...users])


// 被选中的用户id数组
// 多选列 选中的行
let idArr: number[] = [] // 选中的行的id数组, 类型是number数组
// el-table组件的@selection-change ‘当有行被选中时’ 事件回调函数
const selectedUsers = (val: User[]) => {
  console.log("选中的行为selectedUsers,里面的数据都是被选中的行数据：", val)
  idArr = [] // 清空重置 选中的行的id数组
  // 遍历选中的行，将选中的行的id添加到idArr数组
  val.forEach((item: User) => {
    // forEach遍历选中的行，每一个行都是item，然后将item.id添加到idArr数组
    idArr.push(item.id)  // 例如：[1,2,3]，push追加到idArr数组中
  })
  console.log("选中的行的id数组idArr:", idArr)
}
// 【正则表达式】校验用户名和邮箱是否符合要求
const validateUserNameAndEmail = (userName: string, userEmail: string) => {
  // 先去掉用户名和邮箱的首尾空格，以防用户输入了空格导致校验失败
  const cleanName = userName.trim()
  const cleanEmail = userEmail.trim()

  if (!userNameReg.test(cleanName)) {
    ElMessage.warning('用户名只能包含字母、数字、下划线、中划线、中文字符，长度在3-12之间')
    return false
  }
  if (!userEmailReg.test(cleanEmail)) {
    ElMessage.warning('邮箱格式错误')
    return false
  }
  return true
}

//----------
// 1、添加用户
//----------
// 新增用户表单数据 存放到formUser.value 首先初始化为空字符串
const formUser = ref<type_UserForm>({
  ////// id: 0,  // 【id限制相关】不隐藏id了，因为id是自增的，所以不需要手动填写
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
// 清空新增用户表单
function resetForm() {
  formUser.value = {
    ////// id: 0, // 【id限制相关】不隐藏id了，因为id是自增的，所以不需要手动填写
    name: '', // 只需要把formUser.value赋值为空对象，即可清空表单数据
    age: 0,
    email: '',
    role: '普通用户',  // 默认角色是普通用户
    status: true,  // 默认状态是启用
  }
  // ElMessage.info('已清空新增用户表单')
  ElNotification({
    title: '已清空新增用户表单',
    type: 'info',
    duration: 1000,
  })
}
// 新增用户 提交表单数据
function handleAddUserSubmit() {
  console.log('准备要提交的表单数据:', formUser.value)
  // 校验表单数据 如果输入为空，提示用户输入用户名、年龄、邮箱
  if (formUser.value.name === '' || formUser.value.age === 0 || formUser.value.email === '') {
    ElMessage.warning('请输入用户名、年龄、邮箱')
    return
  }

  /* // 集中到上面的validateUserNameAndEmail函数中，可以在其他地方调用===========
  // 【正则表达式】校验用户名是否符合要求
  // 正则规则Reg.test(要校验的字符串，返回值是boolean，符合要求返回true，不符合要求返回false)
  if (!userNameReg.test(formUser.value.name)) {
    ElMessage.warning('用户名只能包含字母、数字、下划线、中划线、中文字符，长度在3-12之间')
    return
  }
  // 【正则表达式】校验邮箱是否符合要求
  if (!userEmailReg.test(formUser.value.email)) {
    ElMessage.warning('邮箱格式错误')
    return
  }
  */
  // 【正则表达式】校验用户名和邮箱是否符合要求
  if (!validateUserNameAndEmail(formUser.value.name, formUser.value.email)) {
    return
  }

  // 校验用户名是否重复
  // 用some方法，遍历my_tableUsers.value数组，判断是否有用户名与formUser.value.name相同的用户
  // 如果有，提示用户用户名已存在，重要的是不区分大小写，将用户名转换为小写后进行比较
  const isDuplicate = my_tableUsers.value.some(
    (item: User) => item.name.toLowerCase() === formUser.value.name.toLowerCase())
  if (isDuplicate) {
    ElMessage.warning('用户名已存在')
    return
  }
  // 校验邮箱是否重复
  const isDuplicateEmail = my_tableUsers.value.some(
    (item:User) => item.email.toLowerCase() === formUser.value.email.toLowerCase())
  if (isDuplicateEmail) {
    ElMessage.warning('邮箱已存在')
    return
  }

  // 
  // 生成新的用户id，用当前最大id+1，比length+1不容易出错，因为length可能会有重复的id
  // 用reduce方法，遍历my_tableUsers.value数组，找到最大的id
  // 初始值max=0，将数组中的每个元素item的id与max进行比较，取较大的那个值作为max
  // 最后返回max，就是数组中最大的id
  // 如果数组为空，返回0
  const maxId = my_tableUsers.value.reduce((max, item) => Math.max(max, item.id), 0)
  const newUser: User = {
    // 【id限制相关】自增id
    id: maxId + 1,
    /*  
    // name: formUser.value.name,
    // age: formUser.value.age,
    // email: formUser.value.email,
    // role: formUser.value.role,
    // status: formUser.value.status,   */
    ...formUser.value,  // 直接展开formUser.value对象，将所有属性添加到newUser对象中，和上面的注释属性相同
  }
  // 【id限制相关】自增id
  ////// newUser.id = maxId + 1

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
// 2、删除用户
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
      duration: 1000,  // 1秒后自动关闭
    })
  }).catch(() => {
    ElMessage.info('已取消删除')
  })
}
// 删除用户 选中多行删除 根据id删除 直接删除选中用户id数组D_user  
function handleDeleteSelected() {
  console.log('【要删除的】被选中的 用户数组:')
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

//----------
// 3、编辑用户
//----------
// 编辑用户 编辑该行数据
// 编辑用户 弹窗显示开关
const editUser_dialog_isOpen = ref(false) // 编辑用户弹窗是否显示
// 记录当前正在编辑哪一条用户数据，存id，方便找位置
const edit_user_id = ref<number | null>(null)
// 编辑用户表单数据，带上id方便对照
const edit_form = ref<User>({
  id: 0,
  name: '',
  age: 0,
  email: '',
  role: '普通用户',
  status: true,
})
// 刚点“编辑”时的原始用户数据快照（只针对当前正在编辑的这一条）用于恢复默认表单数据
const originalEditUser = ref<User | null>(null)
function handleEdit(user: User) {
  console.log('当前要准备编辑的用户:', user)
  // 对话框 弹窗显示  
  editUser_dialog_isOpen.value = true
  // 弹窗开了，然后把当前要编辑的用户数据，赋值给edit_form，这样就会显示在弹窗中了
  edit_form.value = { ...user }  // 把当前数据，给edit_form.value，然后edit_form就把数据展示出来了
  // 把当前要编辑的用户id，赋值给edit_user_id，方便找位置
  edit_user_id.value = user.id
  // 把当前要编辑的用户数据，赋值给originalEditUser，方便恢复默认表单数据
  originalEditUser.value = { ...user }
}
// 编辑用户 提交表单数据
function handleEditUserSubmit() {
  console.log('要提交的表单数据:', edit_form.value)

  // 校验表单数据 如果输入为空，提示用户输入用户名、年龄、邮箱
  if (edit_form.value.name === '' || edit_form.value.age === 0 || edit_form.value.email === '') {
    ElMessage.warning('请输入用户名、年龄、邮箱')
    return
  }
  // 【正则表达式】校验用户名和邮箱是否符合要求
  if (!validateUserNameAndEmail(edit_form.value.name, edit_form.value.email)) {
    return
  }

  // 1. 拿到编辑后的完整用户对象（确保 id 保持不变）
  const newUser = {
    ...edit_form.value,
    id: edit_user_id.value ?? edit_form.value.id,
    // 如果edit_user_id.value为空，就用edit_form.value.id，否则用edit_user_id.value
  }
  // 2. 在 my_tableUsers.value 中查找 id 等于 edit_user_id.value 的元素下标
  const index = my_tableUsers.value.findIndex(
    // findIndex方法，遍历数组，返回符合【条件】的元素的下标
    // item为每个数组元素，用户数组中每一个用户对象
    // 然后，【条件】是依次判断每个用户对象的id是否等于edit_user_id.value,
    // 直到找到目标id，然后返回目标id的下标，例如id是001，下标是0，所以返回0
    (item: User) => item.id === edit_user_id.value
  )
  // 2.1 如果没有找到（index等于-1），提示用户不存在
  if (index === -1) {
    ElMessage.warning('用户不存在')
    return
  }
  // 3. 找到了（index 不等于 -1），直接整条替换
  if (index !== -1) {
    // 找到id了，就用newUser对象，替换my_tableUsers.value数组中的用户对象
    my_tableUsers.value[index] = newUser
    ElMessage.success('编辑用户成功')
  }

  console.log('编辑后的用户对象:', newUser)
  // 关闭弹窗对话框
  editUser_dialog_isOpen.value = false
}
// 清空编辑用户表单数据
function resetEditForm() {
  edit_form.value = {
    id: edit_user_id.value ?? 0,
    name: '',
    age: 0,
    email: '',
    role: '普通用户',
    status: true,
  }
  // ElNotification.info('编辑用户表单已清空')
}
// 恢复默认编辑用户表单数据
function resetDefaultForm() {
  if (originalEditUser.value){
    edit_form.value = { ...originalEditUser.value }
  }
  ElNotification.info('编辑用户表单已恢复默认值')
}

//----------
// 4、搜索用户
//----------
// 搜索用户姓名
const searchName = ref('')  // 输入框绑定的值
const activeSearchName = ref('')  // 点击“搜索”后生效的姓名关键词
// 过滤后的表格数据（只按姓名 name 模糊匹配）
//===================
// filteredUsers 是computed计算属性，它订阅了my_tableUsers.value数组的变化
//===================
const filteredUsers = computed(() => {
  const keyWord = activeSearchName.value.trim().toLowerCase()
  // trim()方法，去掉字符串首尾的空格
  // toLowerCase()方法，将字符串转换为小写
  // 如果关键词为空，就返回所有用户，因为还没输入关键词搜索，保持所有用户
  if (!keyWord) {
    return my_tableUsers.value   // 默认不搜索时，就返回所有用户，相当于单用my_tableUsers.value数组
  }
  return my_tableUsers.value.filter(item => {
    // filter方法，遍历数组，返回符合【条件】的元素
    // 过滤条件：姓名中包含关键词
    // item.name，每个用户对象的姓名，例如Tom、Ana...
    // item.name.toLowerCase()，将用户姓名转换为小写，例如Tom 变成 tom
    // item.name.toLowerCase().includes(keyWord)，判断用户姓名是否包含关键词
    // 如果包含关键词，就返回true，否则返回false
    return item.name.toLowerCase().includes(keyWord)
  })
})

function handleSearch() {
  // 点击“搜索”后，先判断输入框是否为空
  if (searchName.value.trim() === '') {
    ElMessage.warning('请输入用户姓名')
    return
  }
  // 点击“搜索”后，把输入框中的值，赋值给activeSearchName.value，这样就会在表格中显示出来
  activeSearchName.value = searchName.value
  console.log('搜索用户关键字：', activeSearchName.value)
  ElMessage.success('搜索用户关键字：' + activeSearchName.value)
}
// 清空搜索框，不触发搜索
function handleClearSearch() {
  searchName.value = ''                 
  // 仅仅清空搜索框，不清空activeSearchName.value，所以不会触发搜索
  // 这块代码，是为了在点击“搜索”后，清空搜索框，但是不触发搜索，绑定到@clear事件上
}

// 清空搜索
function handleResetSearch() {
  searchName.value = ''
  activeSearchName.value = ''
  ElMessage.success('清空搜索')
  // 【细节】当点击清空搜索后，上面的activeSearchName被清空，
  // 就触发了filteredUsers的重新计算，所以表格就会显示所有用户了
  // 响应式链条：改状态（activeSearchName.value）→ 触发计算属性（filteredUsers）→ 表格自动更新，不用靠手动调刷新函数
}

</script>
<template>
  <div class="user-management">
    <h1>用户管理</h1>
    <!-- 搜索按钮 -->
    <div class="search-button">
      <el-input placeholder="请输入用户姓名" 
        v-model="searchName" 
        clearable 
        @keyup.enter="handleSearch" 
        @clear="handleClearSearch"
        style="width:200px"
      ></el-input>
      <!-- 删除了@clear事件，因为清空后会自动搜索 -->
      <el-button type="primary" @click="handleSearch">搜索</el-button>
      <el-button type="primary" @click="handleResetSearch">清空搜索并显示所有用户</el-button>
    </div>
    <!-- 用户列表表格 -->
    <!-- 表格:data数据来源：user数组 
    @selection-change="selectedUsers" 选中行变化时触发,将选中的行的id添加到idArr数组
    -->
    <!-- <el-table :data="my_tableUsers" border @selection-change="selectedUsers" style="width: 800px"> -->
    <el-table :data="filteredUsers" border @selection-change="selectedUsers" style="width: 800px">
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
          <!-- scope 表示当前这一行的所有数据，包含当前行的所有属性，row、index、column、columns、rowIndex、columnIndex -->
          <!-- scope.row （row属性）表示当前这一整行的数据对象本身 -->
        </template>
      </el-table-column>
    </el-table>
    <!-- 操作按钮组：添加用户、删除选中用户 -->
    <div class="button-group">
      <el-button type="primary" @click="handleAddUser">添加用户</el-button>
      <el-button type="danger" @click="handleDeleteSelected">删除选中用户</el-button>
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
            <el-input-number v-model.number="formUser.age" placeholder="请输入年龄" :min="16" :max="120"></el-input-number>
            <!-- <el-input v-model.number="formUser.age" placeholder="请输入年龄" type="number"></el-input> -->
            <!-- //v-model.number和number的区别是, v-model.number可以自动将输入的字符串转换为数字类型, number是数字类型
              // 但是el-input-number组件可以设置最小值和最大值,而number不能设置最小值和最大值
            -->
          </el-form-item>
          <el-form-item label="邮箱" prop="email">
            <el-input v-model="formUser.email" placeholder="请输入邮箱"></el-input>
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="handleAddUserSubmit">提交</el-button>
            <el-button type="info" @click="resetForm">清空新增</el-button>
          </el-form-item>
        </el-form>
      </el-dialog>
      <!-- 编辑用户弹窗对话框 -->
      <div class="edit-user-dialog">
        <!-- 显示或隐藏编辑窗，关闭则设置为false并清空编辑edit_form表单数据 -->
        <el-dialog v-model="editUser_dialog_isOpen" title="编辑用户" width="30%"
          @close="editUser_dialog_isOpen = false; resetEditForm()">
          <!-- 编辑用户表单，绑定edit_form对象 -->
          <el-form :model="edit_form" label-width="50px" style="max-width: 460px">
            <!-- 表单项：姓名 -->
            <el-form-item label="姓名" prop="name">
              <el-input v-model="edit_form.name" placeholder="请输入姓名"></el-input>
            </el-form-item>
            <el-form-item label="年龄" prop="age">
              <el-input-number v-model.number="edit_form.age" placeholder="请输入年龄" :min="16"
                :max="120"></el-input-number>
            </el-form-item>
            <el-form-item label="邮箱" prop="email">
              <el-input v-model="edit_form.email" placeholder="请输入邮箱"></el-input>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleEditUserSubmit">提交编辑</el-button>
              <el-button type="info" @click="resetEditForm">清空编辑</el-button>
              <el-button type="info" @click="resetDefaultForm">恢复默认</el-button>
            </el-form-item>
          </el-form>
        </el-dialog>
      </div>

    </div>
  </div>
</template>
<style scoped>
h1 {
  color: red;
}
</style>
