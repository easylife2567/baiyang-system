const path = require('path');
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const port = Number(process.env.PORT || 3001);
const staticRoot = process.env.STATIC_ROOT || 'public';
const staticDir = path.resolve(__dirname, staticRoot);

app.use(express.static(staticDir));
app.use(
  '/yuqing-Toolkits-New',
  createProxyMiddleware({
    target: 'https://mcc.cuc.edu.cn/',
    changeOrigin: true
  })
);

app.listen(port, () => {
  console.log(
    `NPOL v2.0 preview server running on port: ${port} (serving ${staticRoot})`
  );
  console.log('Proxy enabled for /yuqing-Toolkits-New');
});
