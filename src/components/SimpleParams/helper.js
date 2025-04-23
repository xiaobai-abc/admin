/**
 *  @Description 处理表格头数据
 *  @param {Array} data pick 返回的数组
 *  @param {Array} originData 源表格头数据
 */
export function filterFun(data, originData) {
  const tempData = data.map((key) => {
    const obj = originData.find((item) => item.dataIndex == key);
    if (obj) return Object.assign({}, obj);
  });
  return tempData;
}

/**
 *  @Description 处理表格头数据 获取的数组生成对象类型的参数进行合并
 *  @param {Array} items 接收的数组
 *  @returns {Object}
 */
export function convertArrayToObject(
  array,
  keyProperty = "key",
  valueProperty = "value"
) {
  return array.reduce((obj, item) => {
    obj[item[keyProperty]] = item[valueProperty];
    return obj;
  }, {});
}
