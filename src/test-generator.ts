import { generateCode } from './generator';
import * as path from 'path';

// 示例 API 规范
const sampleSpec = {
  openapi: '3.0.0',
  info: {
    title: 'Sample API',
    version: '1.0.0',
    description: 'A sample API for testing'
  },
  paths: {
    '/users': {
      get: {
        summary: 'Get users',
        responses: {
          '200': {
            description: 'Successful response'
          }
        }
      }
    }
  }
};

async function testGenerator() {
  try {
    const templateDir = path.join(__dirname, 'templates');
    const outputDir = path.join(__dirname, '..', 'generated');
    
    console.log('Starting code generation...');
    console.log('Template directory:', templateDir);
    console.log('Output directory:', outputDir);
    
    // 生成 TypeScript 代码
    await generateCode(sampleSpec, templateDir, path.join(outputDir, 'typescript'), 'ts');
    
    // 生成 JavaScript 代码
    await generateCode(sampleSpec, templateDir, path.join(outputDir, 'javascript'), 'js');
    
    console.log('Code generation completed successfully!');
  } catch (error) {
    console.error('Code generation failed:', error);
  }
}

// 如果直接运行此文件
if (require.main === module) {
  testGenerator();
}

export { testGenerator };
