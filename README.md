# API Schematics

一个基于 Swagger/OpenAPI 规范的代码生成器，使用 EJS 模板引擎。

## 功能特性

- 支持 TypeScript 和 JavaScript 代码生成
- 基于 EJS 模板的灵活代码生成
- 自动生成索引文件
- 支持自定义模板目录和输出目录

## 安装

```bash
pnpm install
```

## 构建

```bash
pnpm run build
```

## 使用方法

### 基本用法

```typescript
import { generateCode } from "./src/generator";

const spec = {
  // 你的 OpenAPI 规范
  openapi: "3.0.0",
  info: {
    title: "My API",
    version: "1.0.0",
  },
  // ... 更多规范内容
};

// 生成 TypeScript 代码
await generateCode(spec, "./src/templates", "./output/ts", "ts");

// 生成 JavaScript 代码
await generateCode(spec, "./src/templates", "./output/js", "js");
```

### 函数签名

```typescript
generateCode(
  spec: ApiSpec,           // API 规范对象
  templateDir: string,     // 模板目录路径
  outputDir: string,       // 输出目录路径
  lang: 'ts' | 'js'       // 目标语言
): Promise<void>
```

## 模板文件

项目包含以下预定义模板：

- `ApiWrapper.ejs` - API 包装器类
- `ApiRequest.ejs` - API 请求处理类
- `ApiResponse.ejs` - API 响应处理类
- `ApiAdaptor.ejs` - API 适配器类

## 模板变量

每个模板都可以访问以下变量：

- `spec` - 完整的 API 规范对象
- `lang` - 目标语言 ('ts' 或 'js')

## 输出文件

代码生成器会创建以下文件：

- 每个模板对应的生成文件（.ts 或 .js）
- `index.ts` 或 `index.js` 索引文件，导出所有模块

## 示例

查看 `src/test-generator.ts` 文件了解完整的使用示例。

## 开发

```bash
# 安装依赖
pnpm install

# 构建项目
pnpm run build

# 运行测试
node dist/test-generator.js
```

## 许可证

ISC
