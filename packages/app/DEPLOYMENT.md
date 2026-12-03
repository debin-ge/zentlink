# 客户端部署配置

这份文档说明如何配置和构建 Zentlink 的移动端、Web 端和桌面端。

## 一、Expo 项目配置

### 1.1 项目信息

`app.config.js` 当前指向 `mr_ge` 账号下的 EAS 项目：

```javascript
owner: "mr_ge",
eas: {
  projectId: "e4e94fc2-7408-40f7-a751-d57d8d7d969e",
}
```

换到你自己的 Expo 账号时，两项一起改：`owner` 填 `eas whoami` 的输出，`projectId` 填 `eas init` 新建项目后得到的 ID。

### 1.2 EAS CLI 登录

```bash
npm install -g eas-cli
eas login
eas whoami  # 确认登录成功
```

## 二、iOS (TestFlight)

### 2.1 前置条件

- Apple Developer 账号（$99/年）
- 在 Apple Developer 注册 Bundle Identifier
- Xcode 和命令行工具（macOS）

### 2.2 Bundle Identifier

**当前配置**：iOS 使用 `sh.zentok.zentlink`（调试版 `sh.zentok.zentlink.debug`），Android 仍使用 `sh.zentlink`。`sh.zentlink` 这个 iOS App ID 已被其他 Apple 团队注册，所以 iOS 单独使用一个 ID。

如果要换成你自己的 ID：

1. 访问 https://developer.apple.com/account/resources/identifiers/list
2. 创建新的 App ID（例如 `com.yourcompany.zentlink`）
3. 在 `app.config.js` 中更新：
   ```javascript
   variants: {
     production: {
       name: "Zentlink",
       iosBundleId: "com.yourcompany.zentlink",  // 改成你注册的 ID
   ```

### 2.3 构建

```bash
cd packages/app
eas build --platform ios --profile production
```

构建需要 20-40 分钟，完成后 EAS 会给你一个下载链接。

### 2.4 上传到 TestFlight

推送 `v*` tag 时，EAS GitHub App 会自动构建并上传 TestFlight，流程见 [docs/release.md](../../docs/release.md#mobile-builds-eas)。以下是手动上传的两种方式。

**方式 1：eas submit**

`eas.json` 已配置 `ascAppId: "6841929849"`，直接运行：

```bash
eas submit --platform ios --profile production
```

换到你自己的 App Store Connect 应用时，把 `ascAppId` 改成该应用的 Apple ID（App Store Connect → 应用 → App 信息）。

**方式 2：Transporter**

App Store Connect 网页不能上传构建版本，要用 Apple 的 Transporter 应用：

1. 从 EAS 下载 `.ipa` 文件
2. 在 Mac App Store 安装 Transporter，用 Apple ID 登录
3. 把 `.ipa` 拖进 Transporter，点"交付"
4. 处理完成后，构建版本出现在 App Store Connect → 应用 → TestFlight

### 2.5 分发给测试用户

1. 在 TestFlight 页面添加内部测试员（最多 100 人）
2. 或提交 Beta 审核后添加外部测试员（最多 10,000 人）
3. 测试员会收到 TestFlight 邀请邮件

## 三、Android (APK)

### 3.1 构建 APK

```bash
cd packages/app
eas build --platform android --profile production-apk
```

APK 可以直接分发，不需要 Google Play。

### 3.2 安装

下载 APK 后：

- 在手机上启用"允许安装未知来源"
- 传输文件并安装

## 四、Web 端（VPS 部署）

### 4.1 构建

```bash
cd packages/app
npm run build:web
```

输出在 `packages/app/dist/` 目录。

### 4.2 部署到 VPS

**方式 1：rsync**

```bash
rsync -avz --delete packages/app/dist/ user@your-vps:/var/www/app.zentic.sh/
```

**方式 2：手动**

1. 在 VPS 上创建目录：

   ```bash
   mkdir -p /var/www/app.zentic.sh
   ```

2. 本地打包：

   ```bash
   cd packages/app
   tar czf zentlink-web.tar.gz dist/
   ```

3. 上传并解压：
   ```bash
   scp zentlink-web.tar.gz user@vps:/tmp/
   ssh user@vps "cd /var/www/app.zentic.sh && tar xzf /tmp/zentlink-web.tar.gz --strip-components=1"
   ```

### 4.3 Nginx 配置示例

```nginx
server {
    listen 443 ssl http2;
    server_name app.zentic.sh;

    root /var/www/app.zentic.sh;
    index index.html;

    # SSL 证书（已在 zentlink-deploy 的 Caddy 中配置，这里略）

    location / {
        try_files $uri $uri/ /index.html;
    }

    # 资源文件缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # 禁止缓存 index.html
    location = /index.html {
        add_header Cache-Control "no-cache, must-revalidate";
    }
}
```

### 4.4 Caddy 配置示例

如果用 Caddy（和 zentlink-deploy 一致）：

```
app.zentic.sh {
    root * /var/www/app.zentic.sh
    encode gzip
    file_server
    try_files {path} /index.html

    @static {
        path *.js *.css *.png *.jpg *.jpeg *.gif *.ico *.svg *.woff *.woff2 *.ttf *.eot
    }
    header @static Cache-Control "public, max-age=31536000, immutable"

    header /index.html Cache-Control "no-cache, must-revalidate"
}
```

## 五、桌面端 (macOS/Windows/Linux)

### 5.1 签名要求

- **macOS**：需要 Developer ID Application 证书（和 iOS 同一个开发者账号，但不是 iOS 用的 Apple Distribution 证书）
- **Windows**：需要代码签名证书（可选，不签名会有安全警告；目前 CI 不签名）
- **Linux**：不需要签名

### 5.2 构建

在仓库根目录运行：

```bash
npm run build:desktop -- --mac --arm64 --publish never   # Intel Mac 用 --x64
npm run build:desktop -- --win --x64 --publish never     # 在 Windows 上运行
npm run build:desktop -- --linux --x64 --publish never
```

`build:desktop` 先把 `packages/app` 导出成 Electron 用的 web 包，再打包 Electron。直接在 `packages/desktop` 里运行 `npm run build` 会跳过 web 包导出，打出来的应用缺少界面或带着旧界面。

输出在 `packages/desktop/release/`。

### 5.3 macOS 签名与公证

`electron-builder.yml` 已设置 `hardenedRuntime: true` 和 `notarize: true`，不写 `identity`。签名证书从环境变量读取，没有设置时去钥匙串里找 Developer ID 证书：

```bash
export CSC_LINK="$(base64 -i DeveloperID.p12)"   # 或 .p12 文件路径
export CSC_KEY_PASSWORD="p12 导出密码"
export APPLE_ID="your@email.com"
export APPLE_APP_SPECIFIC_PASSWORD="xxxx-xxxx-xxxx-xxxx"
export APPLE_TEAM_ID="XXXXXXXXXX"
```

- 找不到证书：跳过签名，产物在别的 Mac 上会被 Gatekeeper 拦截。钥匙串里有证书但不想签名时，设置 `CSC_IDENTITY_AUTO_DISCOVERY=false`。
- 三个 `APPLE_*` 变量都没设：跳过公证，只打印警告。
- 只设了一部分：构建报错。

CI 里这几个值来自 GitHub Secrets `APPLE_CERTIFICATE`、`APPLE_CERTIFICATE_PASSWORD`、`APPLE_ID`、`APPLE_PASSWORD`、`APPLE_TEAM_ID`，映射关系见 `.github/workflows/desktop-release.yml`。

### 5.4 发布

推送 `v*` tag 会触发 `.github/workflows/desktop-release.yml`：三个平台用 `--publish never` 构建，脚本把产物上传到草稿 Release，最后一个 job 合并自动更新清单并发布。流程和分阶段推送见 [docs/release.md](../../docs/release.md)。

## 六、故障排查

### 6.1 EAS 构建失败

```bash
eas build:list  # 查看历史构建
eas build:view [BUILD_ID]  # 查看详细日志
```

常见问题：

- **证书过期**：在 Apple Developer 更新，然后 `eas credentials`
- **Bundle ID 冲突**：换一个 ID（见 2.2 节）
- **依赖安装失败**：检查 `package.json` 和网络

### 6.2 Web 端白屏

1. 检查浏览器控制台错误
2. 确认 `dist/` 下有 `index.html`
3. 确认服务器配置了 SPA fallback（`try_files`）
4. 检查 CORS 配置（如果 API 和 Web 在不同域）

### 6.3 iOS 安装后崩溃

1. 在 Xcode 中查看设备日志（Window → Devices and Simulators）
2. 检查 Bundle ID 是否与 Provisioning Profile 匹配
3. 如果配置了 `GoogleService-Info.plist`（`.secrets/` 或 `GOOGLE_SERVICE_INFO_PLIST_PROD`），确认它对应当前 Bundle ID。这个文件是可选的，没有时 `app.config.js` 不会引用它

## 七、持续集成

推送 `v*` tag 后，以下构建自动开始：

| 平台                | 触发方                                                                   | 需要的凭据                                                                                                                   |
| ------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| iOS                 | EAS GitHub App 读取 `packages/app/.eas/workflows/`                       | EAS 托管的 iOS 凭据（`eas credentials`）；提审用的 `ASC_KEY_ID`、`ASC_ISSUER_ID`、`ASC_KEY_P8` 放在 EAS 的 `production` 环境 |
| Android APK         | GitHub Actions `.github/workflows/android-apk-release.yml`，内部调用 EAS | GitHub Secret `EXPO_TOKEN`；EAS 托管的 keystore                                                                              |
| macOS/Windows/Linux | GitHub Actions `.github/workflows/desktop-release.yml`                   | 见 5.3 节                                                                                                                    |

iOS 自动构建要求 EAS 项目已关联 GitHub 仓库：expo.dev → 项目 → Settings → GitHub，base directory 填 `packages/app`。完整发版流程见 [docs/release.md](../../docs/release.md)。

## 八、免费开发者模式（无需 Apple Developer 账号）

如果暂时没有 Apple Developer 账号（$99/年），可以用以下方式在自己的 iPhone 上测试：

### 8.1 本地构建（需要 Mac）

**优点**：完全免费，真机测试
**缺点**：需要 Mac，每 7 天需要重新签名

#### 步骤

1. **安装 Xcode**（从 Mac App Store）

2. **添加 Apple ID**：
   - 打开 Xcode → Settings → Accounts
   - 点击"+"添加你的个人 Apple ID
   - 选择你的账号 → 管理证书 → 点击"+"创建 Apple Development 证书

3. **连接 iPhone**：
   - 用 USB 连接 iPhone 到 Mac
   - iPhone 上信任这台电脑
   - 在 Xcode 中（Window → Devices and Simulators）确认设备已识别

4. **首次构建**：

   免费账号不支持推送通知，而 `expo-notifications` 插件会在 prebuild 时加上 `aps-environment` 权限，直接构建会签名失败。先 prebuild，删掉这项权限再构建：

   ```bash
   cd packages/app
   npm --prefix ../.. run build:client  # 先构建依赖
   npx expo prebuild --platform ios
   /usr/libexec/PlistBuddy -c "Delete :aps-environment" ios/Zentlink/Zentlink.entitlements
   npx expo run:ios --device
   ```

   重新 prebuild（例如加了 `--clean`）会恢复这项权限，需要再删一次。

5. **信任开发者**：
   - 首次安装后，iPhone 上打开应用会提示"未受信任的开发者"
   - 进入 设置 → 通用 → VPN 与设备管理
   - 点击你的 Apple ID → 信任

6. **后续构建**：
   ```bash
   npx expo run:ios --device  # 代码改动后重新运行
   ```

#### 注意事项

- **签名有效期**：免费证书只有 7 天，过期后需要重新构建安装
- **Bundle ID**：Bundle ID 在苹果全局唯一，Xcode 不会自动改名。`sh.zentok.zentlink` 已被付费团队注册，个人免费团队用不了。Xcode 报 `Failed to register bundle identifier` 时，在 `app.config.js` 里把 `iosBundleId` 临时改成没人用过的 ID（例如 `com.<你的名字>.zentlink`），重新 prebuild，不要提交这个改动
- **设备数量**：最多 3 台设备
- **推送通知**：免费账号不支持，见第 4 步

### 8.2 模拟器构建（需要 Mac）

如果只想在 iOS 模拟器（非真机）测试：

```bash
npx expo run:ios  # 不加 --device 就是模拟器
```

这种方式：

- ✅ 完全免费，无时间限制
- ✅ 不需要 Apple ID
- ❌ 无法测试推送通知、相机等真机功能
- ❌ 性能表现和真机不同

### 8.3 EAS Build 模拟器构建（需要 Mac）

如果想用 EAS 云端构建模拟器版本：

在 `eas.json` 添加：

```json
{
  "build": {
    "simulator": {
      "ios": {
        "simulator": true,
        "image": "macos-tahoe-26.6-xcode-27.1"
      },
      "env": {
        "APP_VARIANT": "development"
      }
    }
  }
}
```

然后：

```bash
eas build --platform ios --profile simulator
```

下载 `.tar.gz` 文件，解压后拖到模拟器安装。

### 8.4 升级到付费账号后

当你购买了 Apple Developer 账号（$99/年），就可以：

1. **使用 TestFlight**：按照第二节的步骤
2. **延长签名时间**：从 7 天变为 1 年
3. **分发给其他人**：通过 TestFlight 或 Ad Hoc
4. **启用高级功能**：App Groups、Apple Pay 等

`eas.json` 已有 `submit` 配置，换成你自己的 App Store Connect 应用时只需更新 `ascAppId`，然后用 `eas submit` 上传（见 2.4 节）。
