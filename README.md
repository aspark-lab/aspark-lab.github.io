# aSPARK Lab 网站（空天与泛在智能实验室）

纯静态网页，中英文切换（默认英文，`?lang=zh` 直接打开中文版）。

## 部署
1. 使用 `aspark-lab` 组织下的公开仓库 `aspark-lab.github.io`（该仓库目前已有一版网站）。
2. 解压后，把**全部内容**上传到仓库根目录，覆盖同名文件。`.nojekyll` 是隐藏文件，漏传不影响本站显示。
3. 打开 Settings → Pages，选择 Deploy from a branch → `main` / `(root)`。
4. 几分钟后访问 https://aspark-lab.github.io/

若没有该组织的权限，可在自己的账号下新建 `<用户名>.github.io` 仓库。

## 日常更新
- 所有内容都在 `index.html`。`class="en"` 是英文，`class="zh"` 是中文，请成对修改。
- 新闻：在 `<ul class="news-list">` 顶部添加一条 `<li>`。
- 论文：在对应年份的 `<ol>` 中添加 `<li>`，并更新年份和总数。
- 照片在 `assets/img/`。
- 论文 PDF 链接指向 yangece.github.io，该站点调整路径时需同步修改。

## 发布前请核对
- 三个科研项目条目沿用原 aspark-lab.github.io 页面，未在两个个人主页上找到出处。
- 学院英文名采用哈工大英文主页的 "School of Aerospace Science"。
- 联系邮箱使用 yang.zhao@hit.edu.cn。
