const path = require('path')
const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: true,
  chainWebpack: (config) => {
    // 一般建置與開發模式不受影響；只有 scripts/build.js 的第二階段會走下面的設定
    if (!process.env.BUILD_SSR) return

    config.entryPoints.delete('app')
    config.entry('server').add(path.resolve(__dirname, 'src/entry-server.js'))
    config.target('node')
    config.devtool(false)
    config.output.filename('server.js').libraryTarget('commonjs2')
    config.optimization.splitChunks(false).minimize(false)
    ;['html', 'copy', 'preload', 'prefetch'].forEach((name) => config.plugins.delete(name))
  }
})
