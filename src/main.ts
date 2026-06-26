import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import ElementPlus from 'element-plus'
// 这里引入了 Element Plus 的样式文件
import 'element-plus/dist/index.css'
import { zhCn } from 'element-plus/es/locales.mjs'

const fun = () => {
  console.log('nihoa1')
}
fun()
const app = createApp(App)
app.use(ElementPlus, {
  locale: zhCn, //设置语言为中文
})
app.mount('#app')
