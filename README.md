# @paultaku/api-schematic

一个强大的代码生成工具，用于从 Swagger/OpenAPI 规范自动生成客户端和服务器端代码。使用灵活的 EJS 模板系统，支持 TypeScript 和 JavaScript 输出。

## 功能特性

- 🚀 从 Swagger/OpenAPI 3.0 规范自动生成代码
- 📝 支持 TypeScript 和 JavaScript 输出
- 🎨 基于 EJS 模板引擎，高度可定制
- 🔧 命令行界面，易于集成到 CI/CD 流程
- 📦 内置常用 API 模板（请求、响应、适配器、包装器）
- ✅ 完整的路径验证和错误处理

## 安装

### 全局安装

```bash
npm install -g @paultaku/api-schematic
```

### 本地安装

```bash
npm install @paultaku/api-schematic
```

### 使用 pnpm

```bash
pnpm add -g @paultaku/api-schematic
```

## 系统要求

- Node.js >= 18.0.0
- npm, yarn 或 pnpm

## CLI 使用

### 基本语法

```bash
api-schematic [options]
```

### 命令行选项

| 选项         | 简写 | 必需 | 描述                                 |
| ------------ | ---- | ---- | ------------------------------------ |
| `--source`   | `-s` | ✅   | Swagger/OpenAPI 文件路径 (JSON/YAML) |
| `--output`   | `-o` | ✅   | 输出路径 (文件或目录)                |
| `--template` | `-t` | ✅   | 模板路径 (文件或目录)                |
| `--lang`     | `-l` | ❌   | 代码语言 (ts \| js)，默认: ts        |
| `--help`     | `-h` | ❌   | 显示帮助信息                         |

### 使用示例

#### 生成 TypeScript 代码

```bash
# 使用单个模板文件
api-schematic \
  --source ./swagger.yaml \
  --output ./generated \
  --template ./src/templates/ApiWrapper.ejs \
  --lang ts

# 使用模板目录
api-schematic \
  --source ./swagger.yaml \
  --output ./generated \
  --template ./src/templates \
  --lang ts
```

#### 生成 JavaScript 代码

```bash
api-schematic \
  --source ./swagger.yaml \
  --output ./generated \
  --template ./src/templates \
  --lang js
```

#### 使用简写选项

```bash
api-schematic \
  -s ./swagger.yaml \
  -o ./generated \
  -t ./src/templates \
  -l js
```

## Swagger 规范示例

项目包含一个完整的 Pet Store API 示例，展示如何使用该工具：

```yaml
# demo/swagger.yaml
openapi: 3.0.4
info:
  title: Swagger Petstore - OpenAPI 3.0
  description: Sample Pet Store Server API
  version: 1.0.12
servers:
  - url: https://petstore3.swagger.io/api/v3
paths:
  /pet:
    get:
      tags: [pet]
      summary: Find pets by status
      parameters:
        - name: status
          in: query
          schema:
            type: string
            enum: [available, pending, sold]
      responses:
        "200":
          description: successful operation
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: "#/components/schemas/Pet"
components:
  schemas:
    Pet:
      type: object
      properties:
        id:
          type: integer
          format: int64
        name:
          type: string
        status:
          type: string
          enum: [available, pending, sold]
```

## 内置模板

项目提供了四个核心模板，可以根据需要自定义：

### 1. ApiWrapper.ejs

生成 HTTP 请求包装器类，处理基础 URL、请求头和响应。

### 2. ApiRequest.ejs

生成请求构建器，支持查询参数、请求体和自定义头部。

### 3. ApiResponse.ejs

生成响应处理类，包含类型安全的响应数据结构。

### 4. ApiAdaptor.ejs

生成 API 适配器，提供重试、超时和错误处理功能。

## 自定义模板

### 模板变量

所有模板都可以访问以下变量：

- `lang`: 目标语言 ("ts" 或 "js")
- `spec`: 完整的 OpenAPI 规范对象
- `paths`: API 路径定义
- `components`: 组件定义（schemas, parameters 等）

### 创建自定义模板

1. 创建新的 EJS 模板文件：

```ejs
// CustomTemplate.ejs
// Generated <%= lang === 'ts' ? 'TypeScript' : 'JavaScript' %> code

<% if (lang === 'ts') { %>
export interface CustomInterface {
  // 你的接口定义
}
<% } else { %>
// JavaScript代码
<% } %>
```

2. 使用自定义模板：

```bash
api-schematic \
  --source ./swagger.yaml \
  --output ./generated \
  --template ./custom-templates/CustomTemplate.ejs \
  --lang ts
```

### 模板目录结构

```
src/templates/
├── ApiWrapper.ejs      # HTTP请求包装器
├── ApiRequest.ejs      # 请求构建器
├── ApiResponse.ejs     # 响应处理器
└── ApiAdaptor.ejs      # API适配器
```

## 开发

### 构建项目

```bash
# 安装依赖
npm install

# 构建TypeScript代码
npm run build

# 开发模式
npm run dev

# 运行测试
npm test
```

### 项目结构

```
api-schematic/
├── src/
│   ├── cli.ts          # 命令行接口
│   ├── api.ts          # 核心API实现
│   ├── generator.ts    # 代码生成器
│   ├── parser.ts       # Swagger解析器
│   ├── templates/      # EJS模板
│   └── utils.ts        # 工具函数
├── demo/               # 示例Swagger规范
├── generated/          # 生成的代码输出
└── package.json
```

## 错误处理

工具提供详细的错误信息：

- 路径验证错误
- 模板文件不存在
- Swagger 规范解析失败
- 输出目录权限问题

## 许可证

ISC License

## 贡献

欢迎提交 Issue 和 Pull Request！

## 支持

如果遇到问题，请：

1. 检查系统要求（Node.js >= 18）
2. 验证 Swagger/OpenAPI 规范格式
3. 确认模板文件路径正确
4. 查看错误日志获取详细信息

---

**注意**: 这是一个开发中的项目，某些功能可能仍在实现中。请查看源代码了解最新状态。
