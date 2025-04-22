// 权限列表

const AllPermissions = [0, 1];

// 普通管理员
const Ordinary = [0];

// 总管理员
const General = [1];

// 用户权限列表生成 映射
export const PermissionsMap = {
  dashboard: AllPermissions, //首页列表
  device: AllPermissions, //设备列表
  product: AllPermissions, //产品管理
  inventory: AllPermissions, //库存管理
  customer: AllPermissions, //客户管理
  communication: AllPermissions, //通信管理
  interface: AllPermissions, //接口管理
  administrators: AllPermissions, //管理员管理
  oplog: AllPermissions, //操作日志

  traceability: AllPermissions, //溯源管理

  map: AllPermissions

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
