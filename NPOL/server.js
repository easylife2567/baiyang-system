const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");
const app = express();
const port = Number(process.env.PORT || 3001);
//这一句是标明项目的入口，即index.html的位置，我这里位置就是./static/index.html
app.use(express.static("./"));
//  /yuqing-Toolkits是匹配规则  target是代理服务器位置
app.use(
  "/yuqing-Toolkits-New",
  createProxyMiddleware({
    target: "https://mcc.cuc.edu.cn/",
    changeOrigin: true,
  })
);

app.listen(port, (_) => {
  //服务启动成功的回调，也可以不定义
  console.log(`服务启动成功！端口: ${port}`);
  console.log("代理启动成功！");
}); //端口自定义
