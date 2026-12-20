# 自己部署研象科学园

选科、数学、英语、自然科学、信息竞赛、注册登录、成长记录、连续休息和运营后台来自同一份源码。以下命令均从仓库根目录执行。

## 先在本机运行

```sh
node start.cjs
```

浏览器打开 [http://127.0.0.1:41738/](http://127.0.0.1:41738/)。使用 Node.js 22 及以上版本、Python 3.11 及以上版本。Windows 默认查找 `python`，其他系统默认查找 `python3`，也可以用 `ISLAND_PYTHON` 指定解释器。端口被占用时可改 `ISLAND_PORT`。

网页和接口都在本机。播放器会从同一位置按需读取 MP3，不必接入配音服务。账号和统计由同一个 Python 服务、一个 SQLite 数据目录维护。首次启动自动建库。默认目录是 `game-harbor/.local-data/`，也可以用 `ISLAND_DATA` 设置私有目录的绝对路径。

## 统计后台

先运行 `python game-harbor/server/admin.py`，私下保存终端显示的管理密钥，随后用它登录本站的 `/admin/`。普通玩家无需设置。没有创建管理密钥时，后台登录默认关闭。要更换密钥时运行 `python game-harbor/server/admin.py --rotate`，旧密钥和旧后台会话都会失效。

后台汇总访问趋势、注册与登录、留存、科目与知识点、游戏路径、设备和异常情况，支持导出 CSV。

## 部署到自己的域名

以下以 Linux、已有 HTTPS 站点和反向代理为例。个人电脑试玩可跳过本节。

1. 把下方示例的 `https://game.example.org` 换为自己的首选网址，运行 `ISLAND_PUBLIC_ORIGIN=https://game.example.org node game-harbor/build.cjs`。网页文件在 `game-harbor/site/`，服务端读取的知识点字典在 `game-harbor/server/topics.json`。重新构建后两者一起更新。
2. 把站点的静态根目录指向 `site/`，其余目录留在网页根目录之外。前端使用站点根路径和同域 `/api/`。部署者提供自己的域名、证书和私有数据目录。
3. 使用运行服务的系统账号启动 API。把下面示例里的两个值换成自己的 HTTPS 地址与数据目录。域名末尾不要带斜杠。

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install waitress
export ISLAND_ORIGIN=https://games.example.org
export ISLAND_DATA="$HOME/island-data"
python game-harbor/server/admin.py
python game-harbor/server/service.py
```

4. 让网站代理将 `/api/` 转发给同机的 `127.0.0.1:41739`，原样保留路径和请求来源，覆盖客户端传入的 `X-Harbor-IP`。以下示例放在已经配置 HTTPS 的 Nginx 站点中。服务长期运行时，用自己的服务管理器保留上述环境变量。

```nginx
location ^~ /api/ {
    client_max_body_size 2m;
    proxy_set_header Host $host;
    proxy_set_header X-Harbor-IP $remote_addr;
    proxy_set_header X-Forwarded-For "";
    proxy_pass http://127.0.0.1:41739;
    access_log off;
}
```

5. 打开新站并访问 `/api/session`，未登录应得到 `{"user":null}`。用测试账号注册、玩一局、刷新、换浏览器登录，再查看自己的 `/admin/`。用完可从账号页注销测试账号。

`ISLAND_API_PORT` 可修改 API 端口。若由 systemd 提供 `STATE_DIRECTORY` 和 `RUNTIME_DIRECTORY`，服务使用其私有数据目录和 `accounts.sock` 套接字。普通新站不需要旧站迁移。如果你自己运营的旧数学站需要迁移，构建时才同时指定新站 `ISLAND_ORIGIN` 和旧站 `ISLAND_LEGACY_ORIGIN`，并在旧域名部署配套的 `redirect/`。默认不连接任何旧域名。

## 找游戏、搜索引擎与分享

首页的“找游戏”打开 `/games/`。每款游戏都有独立页面，包含玩法、热身题、游戏入口和推荐游戏。无需登录。年级和难度留空时，优先沿用接收者的未完进度。点分享可调用手机的分享菜单、复制链接或保存邀请卡。图片由网页在本机生成。

构建时的 `ISLAND_PUBLIC_ORIGIN` 用于规范网址、结构化数据、分享预览和站点地图。多个入口可共用同一个首选网址，不会跳转或迁移浏览器存档。它和旧数学站的迁移配置相互独立。未配置公开域名时，分享沿用当前网址，不生成指向其他站点的地图。本机回环地址只供这台电脑试玩。

```sh
export ISLAND_PUBLIC_ORIGIN=https://game.example.org
node game-harbor/build.cjs
node game-harbor/qa/search.cjs
```

部署后，确认 `/robots.txt`、`/sitemap.xml` 和 `/covers/home.jpg` 可公开读取。可在已验证域名的搜索站长工具中提交站点地图。系统分享和复制链接用 `utm_source=share`，二维码用 `utm_source=qr`，可在已有访问来源统计中查看。分享地址不附带账号、年级、成绩、搜索词或存档。

游戏示例在 [challenges.cjs](discover/challenges.cjs)，标题和插画映射在 [catalog.cjs](discover/catalog.cjs)。封面和目录小图随源码提供。更新插画或游戏名称后，可用 Playwright 和带中文字体的 Edge 运行 `node game-harbor/discover/covers.cjs`，再重新构建。只改一张可在命令末尾追加标识，例如 `science-sonar`。

## 数据说明

| 使用方式 | 保存位置和内容 |
|---|---|
| 游客 | 进度、个人成长记录和休息设置留在浏览器。可用本地存储或 Cookie。注册时可以自行决定是否复制游客进度 |
| 注册、登录 | 将手机号和密码提交给当前站点。账号表用加密钥的摘要查找手机号，另存尾号四位。密码用独立随机盐和 scrypt 派生后保存。手机号作为用户名，未验证号码归属，没有短信找回 |
| 已登录 | 同步进度、休息设置和个人使用记录。个人使用记录保留近 30 天，最多 4 万条。可清除游玩历史或注销账号 |
| 网站统计 | 当前站点自动汇总访问量、时长、游戏、知识点、提示和判题结果。统计事件不含手机号、密码或具体答案。浏览器标记按天更换，保留今天和昨天的事件，日汇总保留 180 天。浏览器的 DNT、GPC 和旧版已保存的停用选择继续生效。账号操作按成功次数单独计算 |

备份时请保留完整数据目录，包括数据库与同一套 `server.key`。运行中可使用 SQLite 的备份接口，也可先停止服务再备份。切勿把数据目录放到网页根目录或提交到仓库。

## 修改与测试

[用 AI 修改游戏](../用AI修改.md)列出了四科题目和玩法的源文件。运行 `node check.cjs --all` 可在本机检查四科规则、语音覆盖、计时和账号服务。若要运行浏览器测试，还需安装 Playwright 和 Edge。关闭正在占用默认端口的本机试玩服务后，运行 `node game-harbor/qa/stats-browser.cjs`、`node game-harbor/qa/about.cjs` 或 `node game-harbor/qa/stats-regression.cjs`。这些测试使用独立的本地数据目录。

运行 `node game-harbor/qa/discover.cjs --all` 可在本机逐款打开游戏、通关四科代表关卡并测试分享取消与复制失败的处理。测试使用隔离的浏览器数据，模拟系统分享接口和剪贴板。

可参考 [Waitress 服务参数](https://docs.pylonsproject.org/projects/waitress/en/stable/arguments.html)和 [Nginx 反向代理配置](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)。
