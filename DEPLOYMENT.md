# 网站部署指南

作为新手，我们推荐使用 **GitHub Pages** 来部署你的小游戏网站。GitHub Pages 是免费的静态网站托管服务，非常适合个人项目。

## 部署步骤

### 1. 创建 GitHub 仓库

1. 访问 [GitHub](https://github.com/) 并登录你的账号
2. 点击右上角的 "+", 选择 "New repository"
3. 仓库名称填写你的域名或网站名称（例如：`game-site`）
4. 选择 "Public"（公开仓库，GitHub Pages 要求）
5. 勾选 "Add a README file"
6. 点击 "Create repository"

### 2. 上传网站文件

1. 在仓库页面，点击 "Add file" → "Upload files"
2. 选择你本地 `网站` 目录中的所有文件（index.html, css/, js/, games/ 等）
3. 点击 "Commit changes"

### 3. 启用 GitHub Pages

1. 在仓库页面，点击 "Settings"
2. 选择左侧菜单中的 "Pages"
3. 在 "Source" 部分，选择 "main" 分支，然后点击 "Save"
4. 稍等几分钟，你的网站就会部署完成
5. 部署完成后，你会看到一个类似 `https://yourusername.github.io/game-site/` 的 URL

### 4. 配置域名

#### 在 GitHub Pages 中添加自定义域名

1. 在仓库的 "Settings" → "Pages" 页面
2. 在 "Custom domain" 部分，输入你的域名（例如：`yourgame.com`）
3. 点击 "Save"

#### 在 Cloudflare 中配置 DNS

1. 登录你的 Cloudflare 账号
2. 选择你的域名
3. 点击 "DNS" 选项卡
4. 添加以下 DNS 记录：

   | Type | Name | Content | TTL |
   |------|------|---------|-----|
   | A    | @    | 185.199.108.153 | Auto |
   | A    | @    | 185.199.109.153 | Auto |
   | A    | @    | 185.199.110.153 | Auto |
   | A    | @    | 185.199.111.153 | Auto |
   | CNAME | www  | yourusername.github.io | Auto |

5. 等待 DNS 记录生效（通常需要几分钟到几小时）

### 5. 验证部署

1. 打开你的浏览器，访问你的域名（例如：`yourgame.com`）
2. 检查网站是否正常加载，游戏是否可以正常运行
3. 在手机上也测试一下，确保移动端体验正常

## 其他部署选项

如果你想尝试其他部署服务，以下是一些推荐：

### Vercel

1. 访问 [Vercel](https://vercel.com/) 并登录
2. 点击 "New Project"
3. 选择 "Import Git Repository"
4. 选择你的 GitHub 仓库
5. 点击 "Deploy"
6. 部署完成后，在 "Settings" → "Domains" 中添加你的自定义域名

### Netlify

1. 访问 [Netlify](https://www.netlify.com/) 并登录
2. 点击 "Add new site" → "Import an existing project"
3. 选择 "GitHub" 并授权
4. 选择你的仓库
5. 点击 "Deploy site"
6. 部署完成后，在 "Site settings" → "Domain management" 中添加你的自定义域名

## 部署注意事项

1. **静态网站限制**：GitHub Pages 只支持静态网站，不支持服务器端代码。我们的游戏网站是纯前端项目，完全符合要求。

2. **文件大小限制**：GitHub Pages 对单个文件大小有限制（100MB），我们的游戏文件应该不会超过这个限制。

3. **带宽限制**：GitHub Pages 有一定的带宽限制，但对于个人网站来说通常足够使用。

4. **更新网站**：当你修改网站内容后，只需要将修改后的文件上传到 GitHub 仓库，GitHub Pages 会自动重新部署。

5. **HTTPS**：GitHub Pages 会自动为你的网站提供 HTTPS 支持，确保网站安全。

## 故障排查

如果遇到部署问题，可以尝试以下方法：

1. **DNS 配置问题**：检查 Cloudflare 中的 DNS 记录是否正确设置
2. **域名验证**：确保你的域名已经正确添加到 GitHub Pages 或其他部署服务中
3. **缓存问题**：尝试清除浏览器缓存或使用 incognito 模式访问网站
4. **文件路径**：确保网站中的文件路径引用正确（使用相对路径）
5. **GitHub Pages 状态**：查看 [GitHub Status](https://www.githubstatus.com/) 确认服务是否正常

## 下一步

部署完成后，你可以：

1. 添加更多游戏到网站中
2. 优化网站的 SEO（搜索引擎优化）
3. 添加网站统计工具（例如 Google Analytics）
4. 定期更新网站内容，保持网站活跃

祝你网站部署成功！