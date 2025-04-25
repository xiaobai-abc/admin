export const columnGetUp = [
  {
    title: "ID",
    dataIndex: "id",
    width: 230,
    fixed: "left",
    sortable: {
      sortDirections: ["descend", "ascend"]
    }
  },
  {
    title: "设备名称",
    dataIndex: "name",
    width: 120
  },

  {
    title: "设备类型",
    dataIndex: "device_type",
    slotName: "device_type",
    width: 150,
    align: "center"
  },

  {
    title: "价格",
    dataIndex: "price",
    align: "center",
    width: 100
  },

  {
    title: "创建时间",
    dataIndex: "created_at",
    width: 150,
    align: "center"
  },
  {
    title: "操作",
    slotName: "optional",
    fixed: "right",
    width: 80
  }
];

// 设备参数 搜索的参数
export const searchParams = {
  spname: "",
  scname: "",
  where: ""
};
