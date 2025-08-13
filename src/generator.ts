import * as fs from 'fs';
import * as path from 'path';
import * as ejs from 'ejs';

// 语言类型定义
export type Language = 'ts' | 'js';

// 规范类型定义
export interface ApiSpec {
  [key: string]: any;
}

// 生成代码选项
export interface GenerateCodeOptions {
  spec: ApiSpec;
  templateDir: string;
  outputDir: string;
  lang: Language;
}

// 模板配置
interface TemplateConfig {
  name: string;
  filename: string;
  outputFilename: string;
}

// 确保目录存在
function ensureDirSync(dirPath: string): void {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// 获取文件扩展名
function getFileExtension(lang: Language): string {
  return lang === 'ts' ? '.ts' : '.js';
}

// 渲染模板
async function renderTemplate(
  templatePath: string,
  data: { spec: ApiSpec; lang: Language }
): Promise<string> {
  try {
    const template = fs.readFileSync(templatePath, 'utf-8');
    return ejs.render(template, data, {
      async: false,
      filename: templatePath
    });
  } catch (error) {
    throw new Error(`Failed to render template ${templatePath}: ${error}`);
  }
}

// 保存文件
function saveFile(filePath: string, content: string): void {
  try {
    ensureDirSync(path.dirname(filePath));
    fs.writeFileSync(filePath, content, 'utf-8');
  } catch (error) {
    throw new Error(`Failed to save file ${filePath}: ${error}`);
  }
}

// 生成索引文件内容
function generateIndexContent(
  templateConfigs: TemplateConfig[],
  lang: Language
): string {
  const ext = getFileExtension(lang);
  const imports = templateConfigs
    .map(config => `export * from './${config.outputFilename.replace(ext, '')}';`)
    .join('\n');
  
  return `// Auto-generated index file
// Generated from API specification

${imports}
`;
}

// 主要的代码生成函数
export async function generateCode(
  spec: ApiSpec,
  templateDir: string,
  outputDir: string,
  lang: Language
): Promise<void> {
  try {
    // 确保输出目录存在
    ensureDirSync(outputDir);
    
    // 模板配置
    const templateConfigs: TemplateConfig[] = [
      {
        name: 'ApiWrapper',
        filename: 'ApiWrapper.ejs',
        outputFilename: `ApiWrapper${getFileExtension(lang)}`
      },
      {
        name: 'ApiRequest',
        filename: 'ApiRequest.ejs',
        outputFilename: `ApiRequest${getFileExtension(lang)}`
      },
      {
        name: 'ApiResponse',
        filename: 'ApiResponse.ejs',
        outputFilename: `ApiResponse${getFileExtension(lang)}`
      },
      {
        name: 'ApiAdaptor',
        filename: 'ApiAdaptor.ejs',
        outputFilename: `ApiAdaptor${getFileExtension(lang)}`
      }
    ];
    
    // 渲染每个模板
    for (const config of templateConfigs) {
      const templatePath = path.join(templateDir, config.filename);
      const outputPath = path.join(outputDir, config.outputFilename);
      
      // 检查模板文件是否存在
      if (!fs.existsSync(templatePath)) {
        console.warn(`Template file not found: ${templatePath}`);
        continue;
      }
      
      // 渲染模板
      const content = await renderTemplate(templatePath, { spec, lang });
      
      // 保存文件
      saveFile(outputPath, content);
      console.log(`Generated: ${config.outputFilename}`);
    }
    
    // 生成索引文件
    const indexFilename = `index${getFileExtension(lang)}`;
    const indexPath = path.join(outputDir, indexFilename);
    const indexContent = generateIndexContent(templateConfigs, lang);
    
    saveFile(indexPath, indexContent);
    console.log(`Generated: ${indexFilename}`);
    
    console.log(`Code generation completed successfully to: ${outputDir}`);
    
  } catch (error) {
    throw new Error(`Code generation failed: ${error}`);
  }
}

// 导出辅助函数供外部使用
export { ensureDirSync };
