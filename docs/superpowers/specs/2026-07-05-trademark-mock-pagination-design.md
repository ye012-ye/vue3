# Trademark Mock 分页设计

## 目标

为现有品牌列表请求提供可重复的本地 Mock 数据，并支持按 `page`、`limit` 真实分页。

## 设计

- 新建 `mock/trademark.ts`，不修改用户 Mock。
- 定义 15 条固定品牌数据，每条包含 `id`、`tmName`、`logoUrl`。
- 使用 `/api/admin/product/baseTrademark/:page/:limit` 匹配现有请求地址。
- 从动态路径参数读取 `page` 和 `limit`，使用 `slice()` 返回对应页数据。
- 返回 `{ code, data: { total, trademarkArr }, message, ok }`，保持与现有页面读取逻辑一致。
- Logo 使用本地 `/favicon.svg`，避免新增网络依赖。

## 验证

- TypeScript 类型检查和测试模式构建通过。
- 启动开发服务器后，请求第一页和第二页，确认条数、总数及分页内容正确。

## 范围

只新增品牌查询 Mock，不修改 API 请求函数、页面组件及增删改接口。
