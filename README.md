# AI 能力等级测评

## 本地运行

先通过环境变量设置后台密码，再启动服务：

```bash
AI_ASSESSMENT_ADMIN_PASSWORD='请替换为强密码' python3 server.py
```

然后打开：

- 测评页：http://localhost:8765/
- 记录后台：http://localhost:8765/admin.html

测评完成后，记录会自动保存到 `data/assessment.db`。数据库由服务首次启动时创建。

## 测试

```bash
node --test tests/*.test.mjs
python3 -m unittest tests/test_server.py
```

本地服务默认只监听 `127.0.0.1`。如需部署到公网，请在部署层增加管理员登录、HTTPS、备份和隐私说明。

## 生产部署

生产站点运行在 `https://evaluation.onex.plus/`，由 Nginx 终止 HTTPS，并反向代理到仅监听回环地址的 Python 服务。持久化数据位于服务器的 `/var/lib/ai-assessment/assessment.db`。

- 测评页：`https://evaluation.onex.plus/`
- 记录后台：`https://evaluation.onex.plus/admin.html`
- 服务定义：`deploy/ai-assessment.service`
- Nginx 配置：`deploy/evaluation.onex.plus.https.conf`

管理后台使用独立的密码登录页和签名会话 Cookie；密码与会话密钥只保存在服务器的 `/etc/ai-assessment.env`，不要提交到代码仓库。测评提交接口保持公开，并通过 Nginx 限流。发布时应继续保留旧 release 和数据库备份。
