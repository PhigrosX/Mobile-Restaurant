# 🍕 Restaurant Ordering App# 🍕 Restaurant Ordering App# 🍕 Restaurant Ordering App



A modern restaurant ordering application built with vanilla JavaScript.



## 📸 PreviewA modern restaurant ordering application built with vanilla JavaScript.A modern restaurant ordering application built with vanilla JavaScript.



![Restaurant App Screenshot](./images/title.png)



## ✨ Features## 📸 Preview## 📸 Preview



- 🍔 **Menu Display** - Showcase delicious food options (Pizza, Burger, Beer)

- ➕ **Add Items** - Click buttons to add items to your cart

- 🗑️ **Remove Items** - Remove unwanted items from your order![Restaurant App Screenshot](./images/title.png)![Restaurant App Screenshot](./images/title.png)

- 💰 **Real-time Pricing** - Automatically calculate order total

- 💳 **Checkout Process** - Complete payment form and order confirmation

- 🎨 **Responsive Design** - Beautiful UI with smooth animations

- ✅ **Order Confirmation** - Success page after payment completion## ✨ Features## ✨ Features



## 🛠️ Tech Stack



- **HTML5** - Semantic markup and forms- 🍔 **Menu Display** - Showcase delicious food options (Pizza, Burger, Beer)- 🍔 **Menu Display** - Showcase delicious food options (Pizza, Burger, Beer)

- **CSS3** - Flexbox layout, animations, responsive design

- **JavaScript (ES6+)** - Modules, event handling, DOM manipulation- ➕ **Add Items** - Click buttons to add items to your cart- ➕ **Add Items** - Click buttons to add items to your cart

- **Vite** - Modern build tool

- 🗑️ **Remove Items** - Remove unwanted items from your order- 🗑️ **Remove Items** - Remove unwanted items from your order

## 📁 Project Structure

- 💰 **Real-time Pricing** - Automatically calculate order total- 💰 **Real-time Pricing** - Automatically calculate order total

```

Scrim-s02tj66/- 💳 **Checkout Process** - Complete payment form and order confirmation- 💳 **Checkout Process** - Complete payment form and order confirmation

├── images/           # Image assets

│   ├── title.png    # Title image- 🎨 **Responsive Design** - Beautiful UI with smooth animations- 🎨 **Responsive Design** - Beautiful UI with smooth animations

│   ├── addBtn.png   # Add button icon

│   ├── beer.png     # Beer image- ✅ **Order Confirmation** - Success page after payment completion- ✅ **Order Confirmation** - Success page after payment completion

│   ├── ham.png      # Burger image

│   └── pizaa.png    # Pizza image

├── data.js          # Menu data

├── index.html       # Main page## 🛠️ Tech Stack## 🛠️ Tech Stack

├── index.css        # Stylesheet

├── index.js         # Main logic

├── package.json     # Project config

├── vite.config.js   # Vite config- **HTML5** - Semantic markup and forms- **HTML5** - Semantic markup and forms

└── README.md        # Project documentation

```- **CSS3** - Flexbox layout, animations, responsive design- **CSS3** - Flexbox 布局、动画效果、响应式设计



## 🚀 Getting Started- **JavaScript (ES6+)** - Modules, event handling, DOM manipulation- **JavaScript (ES6+)** - 模块化、事件处理、DOM 操作



### Install Dependencies- **Vite** - Modern build tool- **Vite** - 现代化的构建工具



```bash

npm install

```## 📁 Project Structure## 📁 项目结构



### Start Development Server



```bash``````

npm run dev

```Scrim-s02tj66/Scrim-s02tj66/



### Build for Production├── images/           # Image assets├── images/           # 图片资源



```bash│   ├── title.png    # Title image│   ├── title.png    # 标题图片

npm run build

```│   ├── addBtn.png   # Add button icon│   ├── addBtn.png   # 添加按钮图标



### Preview Production Build│   ├── beer.png     # Beer image│   ├── beer.png     # 啤酒图片



```bash│   ├── ham.png      # Burger image│   ├── ham.png      # 汉堡图片

npm run preview

```│   └── pizaa.png    # Pizza image│   └── pizaa.png    # 披萨图片



## 🎯 Core Functionality├── data.js          # Menu data├── data.js          # 菜单数据



### Menu System├── index.html       # Main page├── index.html       # 主页面

- Dynamically loads menu data from `data.js`

- Supports different food type icons├── index.css        # Stylesheet├── index.css        # 样式文件

- Real-time price display

├── index.js         # Main logic├── index.js         # 主要逻辑

### Shopping Cart

- Click add buttons to add items to cart├── package.json     # Project config├── package.json     # 项目配置

- Display order list and total price

- Support removing individual items├── vite.config.js   # Vite config├── vite.config.js   # Vite 配置



### Payment Flow└── README.md        # Project documentation└── README.md        # 项目说明

1. Click "Complete Order" button

2. Fill in payment information (Name, Card Number, CVV)``````

3. Submit form to complete payment

4. Display order success confirmation



### Animations## 🚀 Getting Started## 🚀 快速开始

- Button hover and click animations

- Smooth transition effects

- Modal fade in/out

### Install Dependencies### 安装依赖

## 🎨 Design Features



- **Modern Interface** - Clean and beautiful design

- **Interactive Animations** - Rich user interaction feedback```bash```bash

- **Responsive Layout** - Adapts to different screen sizes

- **Brand Colors** - Consistent green themenpm installnpm install



## 📱 Browser Compatibility``````



- Chrome 60+

- Firefox 55+

- Safari 12+### Start Development Server### 启动开发服务器

- Edge 79+



## 🤝 Contributing

```bash```bash

Issues and Pull Requests are welcome!

npm run devnpm run dev

## 📄 License

``````

MIT License



## 🔧 Development Notes

### Build for Production### 构建生产版本

### Core Files



- **`data.js`** - Contains all menu item data

- **`index.js`** - Main JavaScript logic```bash```bash

- **`index.css`** - Complete style definitions

- **`index.html`** - Page structure and formsnpm run buildnpm run build



### Customization``````



To modify menu items, edit the `data.js` file:



```javascript### Preview Production Build### 预览生产版本

export default [

    {

        id: 1,

        name: "Pizza",```bash```bash

        ingredients: "pepperoni, mushroom, mozarella",

        price: 14,npm run previewnpm run preview

        emoji: "🍕"

    }``````

    // Add more menu items...

]

```

## 🎯 Core Functionality## 🎯 主要功能说明

---



⭐ If this project helps you, please give it a Star!
### Menu System### 菜单系统

- Dynamically loads menu data from `data.js`- 从 `data.js` 动态加载菜单数据

- Supports different food type icons- 支持不同类型的食物图标

- Real-time price display- 实时价格显示



### Shopping Cart### 购物车功能

- Click add buttons to add items to cart- 点击添加按钮将商品加入购物车

- Display order list and total price- 显示订单列表和总价

- Support removing individual items- 支持移除单个商品



### Payment Flow### 支付流程

1. Click "Complete Order" button1. 点击 "Complete Order" 按钮

2. Fill in payment information (Name, Card Number, CVV)2. 填写支付信息（姓名、卡号、CVV）

3. Submit form to complete payment3. 提交表单完成支付

4. Display order success confirmation4. 显示订单成功确认



### Animations### 动画效果

- Button hover and click animations- 按钮悬停和点击动画

- Smooth transition effects- 平滑的过渡效果

- Modal fade in/out- 模态框的淡入淡出



## 🎨 Design Features## 🎨 设计特色



- **Modern Interface** - Clean and beautiful design- **现代化界面** - 简洁美观的设计风格

- **Interactive Animations** - Rich user interaction feedback- **交互动画** - 丰富的用户交互反馈

- **Responsive Layout** - Adapts to different screen sizes- **响应式布局** - 适配不同设备屏幕

- **Brand Colors** - Consistent green theme- **品牌配色** - 统一的绿色主题色调



## 📱 Browser Compatibility## 📱 浏览器兼容性



- Chrome 60+- Chrome 60+

- Firefox 55+- Firefox 55+

- Safari 12+- Safari 12+

- Edge 79+- Edge 79+



## 🤝 Contributing## 🤝 贡献



Issues and Pull Requests are welcome!欢迎提交 Issue 和 Pull Request！



## 📄 License## � 许可证



MIT LicenseMIT License



## 🔧 Development Notes## 🔧 开发说明



### Core Files### 核心文件说明



- **`data.js`** - Contains all menu item data- **`data.js`** - 包含所有菜单项数据

- **`index.js`** - Main JavaScript logic- **`index.js`** - 主要的 JavaScript 逻辑

- **`index.css`** - Complete style definitions- **`index.css`** - 完整的样式定义

- **`index.html`** - Page structure and forms- **`index.html`** - 页面结构和表单



### Customization### 自定义配置



To modify menu items, edit the `data.js` file:要修改菜单项，请编辑 `data.js` 文件：



```javascript```javascript

export default [export default [

    {    {

        id: 1,        id: 1,

        name: "Pizza",        name: "Pizza",

        ingredients: "pepperoni, mushroom, mozarella",        ingredients: "pepperoni, mushroom, mozarella",

        price: 14,        price: 14,

        emoji: "🍕"        emoji: "🍕"

    }    }

    // Add more menu items...    // 添加更多菜单项...

]]

``````



------



⭐ If this project helps you, please give it a Star!⭐ 如果这个项目对你有帮助，请给它一个 Star！