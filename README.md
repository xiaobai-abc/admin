# 淫羊藿信息化服务管理平台

## 备注

```
git 提交禁止提交 除 bun 配置其他文件
```

## 在线地址

```
暂无
```

## 稿图地址

- [figma](https://www.figma.com/design/oTqutIzzJyb0PP7CxrI4Rf/%E6%B7%AB%E7%BE%8A%E8%97%BF%E4%BF%A1%E6%81%AF%E5%8C%96%E7%AE%A1%E7%90%86%E6%9C%8D%E5%8A%A1%E7%B3%BB%E7%BB%9F?node-id=0-1&p=f&t=1NiFb6ZySRB3TEkt-0)
- 
- 

## 📦 Technology

- Vue3
- arco-design [地址](https://arco.design/vue/component/message)
- vue-router@4
- pinia
- vite
- multiavatar 个性化头像

## 🔨Structure

```
├── public                  静态资源
    ├── font                全局字体文件
├── src
    ├── components          全局组件
    ├── api
        ├── config.js       请求配置   
        ├── http.js         axios配置
        ├── helper.js       处理路径返回结果
        └── index.js        接口使用
    ├── hooks		    hooks
    ├── router              路由文件
            ├── guard       角色权限拦截
            ├── modules     所有路由
            ├── routes
                ├── basic   其他路由
                └── index   根路由配置
            ├── util
                └── index   路由处理辅助
        ├── constant.js    基本布局导出
        └── index.js	    路由处理(包含权限管理)
    ├── stores              数据共享
        ├── modules.js      store 模块
        └── index.js        pinia 主入口安装
    ├── style               样式目录
        └── index.less      全局样式
    ├── layout              布局文件
        └──  defautl        布局文件
    ├── pages
        ├── login / index     登录
    ├── plugin		    插件
    ├── utils		    辅助库
        ├── auth / index    存储功能
        ├── auth / permissions     配置角色权限 *****
        └── lib   	    辅助库
    ├── main.js             入口文件
    └── App.vue
```

## 🚀 Development

```
# bun
# 安装依赖
bun install

# 启动
bun run dev

# 打包
bun run build
```

## 🤝 Developer

<a href=http://git.meseeagro.com/MoreTime> 
<img src=http://git.meseeagro.com/avatars/49e29f2c9c4416de827e51e3026a6d2d227635e60a40aa182fa88d8f7cf6f81c width=100 border />
</a>

```

```
