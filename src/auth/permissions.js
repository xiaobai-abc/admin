// 权限列表
// 全部权限
const AllPermissions = ['dashboard'];

// 普通管理员
const Ordinary = ['dashboard'];

// 总管理员
const General = ['dashboard'];

// 用户权限列表生成 映射
export const PermissionsMap = {
  dashboard: AllPermissions, //首页列表
  

  // x : {
  //   a : [0],
  //   b : [1]
  // }

  // deviceGroup: AllPermissions, //设备组列表
  // scene: AllPermissions, //场景列表
  // farmer: AllPermissions, //农户管理
  // installer: AllPermissions, //安装员管理
  // personnel: AllPermissions, //人员管理
};
