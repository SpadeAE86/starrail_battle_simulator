import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import Icons from 'unplugin-icons/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import IconsResolver from 'unplugin-icons/resolver'
// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(),
    // 自动导入 Vue API（如 ref, reactive, watch 等）
    AutoImport({
      imports: ['vue'],
      resolvers: [
        ElementPlusResolver(),   // 自动导入 Element Plus 相关函数
        IconsResolver()          // 自动导入图标组件
      ]
    }),

    // 自动注册组件
    Components({
      resolvers: [
        ElementPlusResolver(),    // 自动注册 Element Plus 组件
        IconsResolver({
          enabledCollections: ['ep'], // ep = Element Plus 图标集
        }),
      ],
    }),

    // 图标插件本体
    Icons({
      autoInstall: true, // 自动安装缺少的图标包
    }),
  ],
  server: {
    port: 4000
  },
  
})
