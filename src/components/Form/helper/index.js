/**
 *
 * @description 处理连续路径的操作索引问题 a.b.c
 * @author 杨鑫
 * @date 2024-04-11 09:44:09
 * @param {Object} 需要操作form对象
 * @param {String} 路径 eg: a.b.a
 */
export function dealWithValueByPath(obj, path) {
  if (!path) {
    return {
      set: () => {},
      get: () => void 0
    };
  }
  const pathArr = path.split(".");
  const upath = path.split(".").slice(0, -1);

  return {
    set: (value) => {
      const uobj = upath.reduce((acc, part) => acc && acc[part], obj);
      if (pathArr.length === 1) {
        uobj[path] = value;
      } else {
        const key = pathArr[pathArr.length - 1];
        uobj[key] = value;
      }
    },
    get: () => {
      return pathArr.reduce((acc, part) => acc && acc[part], obj);
    }
  };
}
