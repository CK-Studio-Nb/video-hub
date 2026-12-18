# 视频中心 (video-hub)
纯静态网盘视频聚合观看站 + 管理后台，托管于 GitHub Pages。

## 页面
- `index.html` — 观看页：展示视频列表，点击弹出播放器（支持 mp4 / m3u8）。
- `admin.html` — 管理后台：密码登录后可增删改视频、分类，保存后写回仓库 `videos.json`。
- `videos.json` — 视频数据源。
- `config.js` — 密码哈希与仓库信息。

## 访问地址
- 前台：https://CK-Studio-Nb.github.io/video-hub/
- 后台：https://CK-Studio-Nb.github.io/video-hub/admin.html

## 使用
1. 打开后台，输入管理员密码登录。
2. 在「GitHub Token 设置」填入有 repo 权限的 Personal Access Token（仅存本地浏览器）。
3. 添加/编辑视频并保存，数据写入仓库 videos.json，前台刷新即可看到。

## 安全说明
- 前端只保存密码的 SHA-256 哈希，不存明文。
- GitHub Token 只存在管理员自己的浏览器 localStorage，用于调用 GitHub Contents API。
- 观看页为纯静态页面任何人可见；后台有密码保护。
