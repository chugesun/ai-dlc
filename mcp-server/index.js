#!/usr/bin/env node

/**
 * AI DLC Spec Kit - MCP Server
 * Model Context Protocol server for Claude Code integration
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import fs from 'fs/promises';
import path from 'path';
import yaml from 'yaml';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import { glob } from 'glob';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);

/**
 * Helper function to get project root
 */
async function findProjectRoot(startPath) {
  let currentPath = startPath;

  while (currentPath !== path.parse(currentPath).root) {
    const projectFile = path.join(currentPath, 'ai-dlc-project.json');
    try {
      await fs.access(projectFile);
      return currentPath;
    } catch {
      currentPath = path.dirname(currentPath);
    }
  }

  return null;
}

/**
 * Helper function to get templates directory
 */
function getTemplatesDir() {
  return path.join(__dirname, '..', 'templates');
}

/**
 * Helper function to get schemas directory
 */
function getSchemasDir() {
  return path.join(__dirname, '..', 'schemas');
}

/**
 * Tool: Initialize a new AI DLC project
 */
async function initProject(args) {
  const { projectName, description = '', directory = process.cwd() } = args;

  const projectDir = path.join(directory, projectName);

  // Check if directory already exists
  try {
    await fs.access(projectDir);
    return {
      success: false,
      error: `Directory ${projectName} already exists!`
    };
  } catch {
    // Directory doesn't exist, proceed
  }

  // Create project structure
  await fs.mkdir(projectDir, { recursive: true });
  await fs.mkdir(path.join(projectDir, 'specs'), { recursive: true });

  const phases = ['define', 'data-preparation', 'model-development', 'deployment', 'monitor-optimize'];
  for (const phase of phases) {
    await fs.mkdir(path.join(projectDir, 'specs', phase), { recursive: true });
  }

  await fs.mkdir(path.join(projectDir, 'docs'), { recursive: true });

  // Copy templates
  const templateDir = getTemplatesDir();
  const targetTemplateDir = path.join(projectDir, 'templates');
  await copyDir(templateDir, targetTemplateDir);

  // Copy schemas
  const schemaDir = getSchemasDir();
  const targetSchemaDir = path.join(projectDir, 'schemas');
  await copyDir(schemaDir, targetSchemaDir);

  // Create project metadata
  const metadata = {
    name: projectName,
    description: description,
    created_at: new Date().toISOString(),
    ai_dlc_version: '1.0',
    phases: {
      define: { status: 'not_started', spec_file: null },
      'data-preparation': { status: 'not_started', spec_file: null },
      'model-development': { status: 'not_started', spec_file: null },
      deployment: { status: 'not_started', spec_file: null },
      'monitor-optimize': { status: 'not_started', spec_file: null }
    }
  };

  await fs.writeFile(
    path.join(projectDir, 'ai-dlc-project.json'),
    JSON.stringify(metadata, null, 2)
  );

  // Create README
  const readme = `# ${projectName}

${description}

## AI DLC Project

このプロジェクトは AI Development Lifecycle (AI DLC) Spec Kit で管理されています。

## 次のステップ

1. Define フェーズの仕様を作成:
   \`\`\`
   ai-dlc create define
   \`\`\`

2. 仕様を編集:
   \`\`\`
   specs/define/specification.yaml
   \`\`\`

3. 仕様を検証:
   \`\`\`
   ai-dlc validate
   \`\`\`

## プロジェクト構造

\`\`\`
${projectName}/
├── specs/                    # 仕様ファイル
│   ├── define/
│   ├── data-preparation/
│   ├── model-development/
│   ├── deployment/
│   └── monitor-optimize/
├── templates/                # フェーズテンプレート
├── schemas/                  # バリデーションスキーマ
└── docs/                     # ドキュメント
\`\`\`
`;

  await fs.writeFile(path.join(projectDir, 'README.md'), readme);

  return {
    success: true,
    projectPath: projectDir,
    message: `プロジェクト ${projectName} を作成しました！`,
    nextSteps: [
      `cd ${projectName}`,
      'ai-dlc create define'
    ]
  };
}

/**
 * Helper: Copy directory recursively
 */
async function copyDir(src, dest) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      await copyDir(srcPath, destPath);
    } else {
      await fs.copyFile(srcPath, destPath);
    }
  }
}

/**
 * Tool: Create a phase specification
 */
async function createSpec(args) {
  const { phase, directory = process.cwd(), autoFill = false } = args;

  const validPhases = ['define', 'data-preparation', 'model-development', 'deployment', 'monitor-optimize'];

  if (!validPhases.includes(phase)) {
    return {
      success: false,
      error: `Invalid phase: ${phase}. Valid phases: ${validPhases.join(', ')}`
    };
  }

  // Find project root
  const projectRoot = await findProjectRoot(directory);
  if (!projectRoot) {
    return {
      success: false,
      error: 'Not in an AI DLC project directory. Run ai_dlc_init first.'
    };
  }

  // Load template
  const templatePath = path.join(projectRoot, 'templates', `${phase}.yaml`);
  let template;
  try {
    const templateContent = await fs.readFile(templatePath, 'utf8');
    template = yaml.parse(templateContent);
  } catch (error) {
    return {
      success: false,
      error: `Failed to load template: ${error.message}`
    };
  }

  // Update dates
  template.created_at = new Date().toISOString().split('T')[0];
  template.updated_at = new Date().toISOString().split('T')[0];

  // Save specification
  const specPath = path.join(projectRoot, 'specs', phase, 'specification.yaml');
  await fs.writeFile(specPath, yaml.stringify(template));

  // Update project metadata
  const metadataPath = path.join(projectRoot, 'ai-dlc-project.json');
  const metadata = JSON.parse(await fs.readFile(metadataPath, 'utf8'));
  metadata.phases[phase].status = 'in_progress';
  metadata.phases[phase].spec_file = specPath;
  await fs.writeFile(metadataPath, JSON.stringify(metadata, null, 2));

  return {
    success: true,
    phase: phase,
    specPath: specPath,
    message: `${phase} フェーズの仕様を作成しました`,
    template: template
  };
}

/**
 * Tool: Validate specifications
 */
async function validateSpec(args) {
  const { phase = null, directory = process.cwd() } = args;

  const projectRoot = await findProjectRoot(directory);
  if (!projectRoot) {
    return {
      success: false,
      error: 'Not in an AI DLC project directory'
    };
  }

  const metadataPath = path.join(projectRoot, 'ai-dlc-project.json');
  const metadata = JSON.parse(await fs.readFile(metadataPath, 'utf8'));

  const phasesToValidate = phase ? [phase] : Object.keys(metadata.phases);
  const results = [];

  for (const p of phasesToValidate) {
    const specFile = metadata.phases[p]?.spec_file;

    if (!specFile) {
      results.push({
        phase: p,
        status: 'no_spec',
        message: '仕様ファイルが存在しません'
      });
      continue;
    }

    try {
      await fs.access(specFile);
    } catch {
      results.push({
        phase: p,
        status: 'file_not_found',
        message: '仕様ファイルが見つかりません'
      });
      continue;
    }

    // Load specification
    const specContent = await fs.readFile(specFile, 'utf8');
    const spec = yaml.parse(specContent);

    // Load schema if exists
    const schemaFile = path.join(projectRoot, 'schemas', `${p}-schema.json`);
    try {
      await fs.access(schemaFile);
      const schema = JSON.parse(await fs.readFile(schemaFile, 'utf8'));
      const validate = ajv.compile(schema);
      const valid = validate(spec);

      if (valid) {
        results.push({
          phase: p,
          status: 'valid',
          message: '検証成功'
        });
      } else {
        results.push({
          phase: p,
          status: 'invalid',
          message: '検証失敗',
          errors: validate.errors
        });
      }
    } catch {
      results.push({
        phase: p,
        status: 'no_schema',
        message: 'スキーマファイルが存在しません（検証スキップ）'
      });
    }
  }

  const allValid = results.every(r => r.status === 'valid' || r.status === 'no_schema');

  return {
    success: true,
    allValid: allValid,
    results: results
  };
}

/**
 * Tool: Get template content
 */
async function getTemplate(args) {
  const { phase, format = 'yaml' } = args;

  const validPhases = ['define', 'data-preparation', 'model-development', 'deployment', 'monitor-optimize'];

  if (!validPhases.includes(phase)) {
    return {
      success: false,
      error: `Invalid phase: ${phase}`
    };
  }

  const templatePath = path.join(getTemplatesDir(), `${phase}.${format}`);

  try {
    const content = await fs.readFile(templatePath, 'utf8');

    return {
      success: true,
      phase: phase,
      format: format,
      content: content,
      parsed: format === 'yaml' ? yaml.parse(content) : null
    };
  } catch (error) {
    return {
      success: false,
      error: `Template not found: ${error.message}`
    };
  }
}

/**
 * Tool: Get project status
 */
async function getStatus(args) {
  const { directory = process.cwd() } = args;

  const projectRoot = await findProjectRoot(directory);
  if (!projectRoot) {
    return {
      success: false,
      error: 'Not in an AI DLC project directory'
    };
  }

  const metadataPath = path.join(projectRoot, 'ai-dlc-project.json');
  const metadata = JSON.parse(await fs.readFile(metadataPath, 'utf8'));

  // Get detailed status for each phase
  const phaseDetails = {};
  for (const [phase, data] of Object.entries(metadata.phases)) {
    phaseDetails[phase] = {
      status: data.status,
      hasSpec: !!data.spec_file,
      specPath: data.spec_file
    };

    if (data.spec_file) {
      try {
        const specContent = await fs.readFile(data.spec_file, 'utf8');
        const spec = yaml.parse(specContent);
        phaseDetails[phase].lastUpdated = spec.updated_at;
        phaseDetails[phase].specStatus = spec.status;
      } catch {
        phaseDetails[phase].error = 'Failed to read spec file';
      }
    }
  }

  return {
    success: true,
    projectName: metadata.name,
    description: metadata.description,
    createdAt: metadata.created_at,
    projectRoot: projectRoot,
    phases: phaseDetails
  };
}

/**
 * Tool: Analyze existing project and generate specifications
 */
async function analyzeProject(args) {
  const { directory = process.cwd(), targetPhase = null } = args;

  const analysis = {
    projectPath: directory,
    detectedFiles: {},
    recommendations: [],
    generatedSpecs: {}
  };

  // Analyze README and documentation
  const readmePatterns = ['README.md', 'README.rst', 'docs/**/*.md'];
  const readmeFiles = await glob(readmePatterns, { cwd: directory, nodir: true });

  if (readmeFiles.length > 0) {
    analysis.detectedFiles.documentation = readmeFiles;
    analysis.recommendations.push({
      phase: 'define',
      source: 'README and documentation',
      suggestion: 'プロジェクトの目的とビジネス目標を抽出できます'
    });
  }

  // Analyze data files
  const dataPatterns = ['data/**/*', '*.csv', '*.parquet', 'schema/**/*', 'migrations/**/*'];
  const dataFiles = await glob(dataPatterns, { cwd: directory, nodir: true, ignore: ['**/node_modules/**'] });

  if (dataFiles.length > 0) {
    analysis.detectedFiles.data = dataFiles.slice(0, 20); // Limit to first 20
    analysis.recommendations.push({
      phase: 'data-preparation',
      source: 'Data files and schemas',
      suggestion: 'データソースとスキーマ情報を仕様に含められます'
    });
  }

  // Analyze ML code
  const mlPatterns = [
    '**/*train*.py', '**/*model*.py', '**/*train*.ipynb',
    'src/models/**/*', 'models/**/*', 'notebooks/**/*'
  ];
  const mlFiles = await glob(mlPatterns, { cwd: directory, nodir: true, ignore: ['**/node_modules/**', '**/__pycache__/**'] });

  if (mlFiles.length > 0) {
    analysis.detectedFiles.ml_code = mlFiles.slice(0, 20);
    analysis.recommendations.push({
      phase: 'model-development',
      source: 'ML training code',
      suggestion: 'モデルアーキテクチャとトレーニング設定を抽出できます'
    });
  }

  // Analyze infrastructure code
  const infraPatterns = [
    'Dockerfile', 'docker-compose*.yml', 'docker-compose*.yaml',
    'kubernetes/**/*', 'k8s/**/*',
    '*.tf', 'terraform/**/*',
    '.github/workflows/**/*', '.gitlab-ci.yml'
  ];
  const infraFiles = await glob(infraPatterns, { cwd: directory, nodir: true });

  if (infraFiles.length > 0) {
    analysis.detectedFiles.infrastructure = infraFiles;
    analysis.recommendations.push({
      phase: 'deployment',
      source: 'Infrastructure code',
      suggestion: 'デプロイ戦略とインフラ構成を仕様化できます'
    });
  }

  // Analyze monitoring/logging
  const monitorPatterns = ['**/monitoring/**/*', '**/metrics/**/*', 'prometheus/**/*', 'grafana/**/*'];
  const monitorFiles = await glob(monitorPatterns, { cwd: directory, nodir: true });

  if (monitorFiles.length > 0) {
    analysis.detectedFiles.monitoring = monitorFiles;
    analysis.recommendations.push({
      phase: 'monitor-optimize',
      source: 'Monitoring configurations',
      suggestion: '監視設定を仕様に反映できます'
    });
  }

  return {
    success: true,
    analysis: analysis,
    message: `プロジェクトを解析しました。${analysis.recommendations.length}個の推奨事項があります。`
  };
}

/**
 * Tool: Generate specification from existing code
 */
async function generateFromCode(args) {
  const { phase, directory = process.cwd(), files = [] } = args;

  const projectRoot = await findProjectRoot(directory);
  if (!projectRoot) {
    return {
      success: false,
      error: 'Not in an AI DLC project directory'
    };
  }

  // Get template
  const templateResult = await getTemplate({ phase });
  if (!templateResult.success) {
    return templateResult;
  }

  const spec = templateResult.parsed;
  const extractedInfo = {
    files_analyzed: [],
    extracted_data: {}
  };

  // Read and analyze specified files
  for (const file of files) {
    const filePath = path.join(directory, file);
    try {
      const content = await fs.readFile(filePath, 'utf8');
      extractedInfo.files_analyzed.push(file);

      // Basic extraction logic (can be enhanced)
      if (file.endsWith('.md') || file === 'README.md') {
        // Extract project description from README
        const lines = content.split('\n');
        const firstHeading = lines.find(l => l.startsWith('# '));
        if (firstHeading && phase === 'define') {
          spec.project = spec.project || {};
          spec.project.name = firstHeading.replace('# ', '').trim();
        }

        // Look for description
        const descMatch = content.match(/## (Description|概要|Overview)\n\n(.+?)(\n\n|\n#)/s);
        if (descMatch && phase === 'define') {
          spec.project = spec.project || {};
          spec.project.description = descMatch[2].trim();
        }
      }

      if (file === 'Dockerfile' && phase === 'deployment') {
        // Extract base image
        const baseImageMatch = content.match(/FROM\s+(.+)/);
        if (baseImageMatch) {
          extractedInfo.extracted_data.base_image = baseImageMatch[1].trim();
        }
      }

    } catch (error) {
      extractedInfo.files_analyzed.push(`${file} (failed: ${error.message})`);
    }
  }

  return {
    success: true,
    phase: phase,
    specification: spec,
    extraction_info: extractedInfo,
    message: `${files.length}個のファイルから情報を抽出し、仕様を生成しました`
  };
}

/**
 * Tool: Interactive specification creation
 */
async function interactiveCreate(args) {
  const { phase, directory = process.cwd(), initialData = {} } = args;

  // This tool returns prompts and guidance for interactive spec creation
  const prompts = {
    define: [
      {
        id: 'project_info',
        question: 'プロジェクトの基本情報を教えてください',
        fields: [
          { name: 'project.name', prompt: 'プロジェクト名は？', required: true },
          { name: 'project.description', prompt: 'プロジェクトの説明は？', required: true },
          { name: 'project.business_objective', prompt: 'ビジネス目標は？', required: true }
        ]
      },
      {
        id: 'use_cases',
        question: 'ユースケースを定義してください',
        fields: [
          { name: 'use_cases[0].title', prompt: '主なユースケースのタイトルは？', required: true },
          { name: 'use_cases[0].description', prompt: 'そのユースケースの詳細は？', required: true }
        ]
      },
      {
        id: 'success_metrics',
        question: '成功指標を定義してください',
        fields: [
          { name: 'success_metrics[0].name', prompt: '測定したいメトリクス名は？', required: true },
          { name: 'success_metrics[0].target', prompt: '目標値は？', required: true }
        ]
      }
    ],
    'data-preparation': [
      {
        id: 'data_sources',
        question: 'データソースを特定してください',
        fields: [
          { name: 'data_sources[0].name', prompt: 'データソース名は？', required: true },
          { name: 'data_sources[0].type', prompt: 'データソースのタイプは？（database/api/file/stream）', required: true }
        ]
      }
    ],
    'model-development': [
      {
        id: 'model_selection',
        question: 'モデルの選択について教えてください',
        fields: [
          { name: 'problem_type', prompt: '問題のタイプは？（classification/regression/clustering等）', required: true },
          { name: 'model_candidates[0].algorithm', prompt: '候補となるアルゴリズムは？', required: true }
        ]
      }
    ]
  };

  const phasePrompts = prompts[phase] || [];

  return {
    success: true,
    phase: phase,
    prompts: phasePrompts,
    message: `${phase}フェーズの対話的仕様作成を開始します`,
    instructions: '各質問に答えて仕様を完成させてください。空欄の場合はスキップされます。'
  };
}

/**
 * MCP Server setup
 */
const server = new Server(
  {
    name: 'ai-dlc-spec-kit',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

/**
 * List available tools
 */
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: 'ai_dlc_init',
        description: '新しいAI DLCプロジェクトを初期化します',
        inputSchema: {
          type: 'object',
          properties: {
            projectName: {
              type: 'string',
              description: 'プロジェクト名'
            },
            description: {
              type: 'string',
              description: 'プロジェクトの説明（オプション）'
            },
            directory: {
              type: 'string',
              description: 'プロジェクトを作成するディレクトリ（デフォルト: カレントディレクトリ）'
            }
          },
          required: ['projectName']
        }
      },
      {
        name: 'ai_dlc_create_spec',
        description: '指定されたフェーズの仕様を作成します',
        inputSchema: {
          type: 'object',
          properties: {
            phase: {
              type: 'string',
              enum: ['define', 'data-preparation', 'model-development', 'deployment', 'monitor-optimize'],
              description: 'AI DLCフェーズ'
            },
            directory: {
              type: 'string',
              description: 'プロジェクトディレクトリ（デフォルト: カレントディレクトリ）'
            }
          },
          required: ['phase']
        }
      },
      {
        name: 'ai_dlc_validate_spec',
        description: '仕様を検証します',
        inputSchema: {
          type: 'object',
          properties: {
            phase: {
              type: 'string',
              description: '検証するフェーズ（省略時は全フェーズ）'
            },
            directory: {
              type: 'string',
              description: 'プロジェクトディレクトリ'
            }
          }
        }
      },
      {
        name: 'ai_dlc_get_template',
        description: 'フェーズテンプレートを取得します',
        inputSchema: {
          type: 'object',
          properties: {
            phase: {
              type: 'string',
              enum: ['define', 'data-preparation', 'model-development', 'deployment', 'monitor-optimize'],
              description: 'フェーズ名'
            },
            format: {
              type: 'string',
              enum: ['yaml', 'markdown'],
              description: 'テンプレートのフォーマット（デフォルト: yaml）'
            }
          },
          required: ['phase']
        }
      },
      {
        name: 'ai_dlc_get_status',
        description: 'プロジェクトの状態を取得します',
        inputSchema: {
          type: 'object',
          properties: {
            directory: {
              type: 'string',
              description: 'プロジェクトディレクトリ'
            }
          }
        }
      },
      {
        name: 'ai_dlc_analyze_project',
        description: '既存プロジェクトを解析し、仕様生成の推奨事項を提供します',
        inputSchema: {
          type: 'object',
          properties: {
            directory: {
              type: 'string',
              description: '解析するプロジェクトのディレクトリ'
            },
            targetPhase: {
              type: 'string',
              description: '特定のフェーズに焦点を当てる（オプション）'
            }
          }
        }
      },
      {
        name: 'ai_dlc_generate_from_code',
        description: '既存コードから仕様を生成します',
        inputSchema: {
          type: 'object',
          properties: {
            phase: {
              type: 'string',
              enum: ['define', 'data-preparation', 'model-development', 'deployment', 'monitor-optimize'],
              description: '生成する仕様のフェーズ'
            },
            directory: {
              type: 'string',
              description: 'プロジェクトディレクトリ'
            },
            files: {
              type: 'array',
              items: { type: 'string' },
              description: '解析するファイルのリスト'
            }
          },
          required: ['phase', 'files']
        }
      },
      {
        name: 'ai_dlc_interactive_create',
        description: '対話的に仕様を作成するためのプロンプトとガイダンスを提供します',
        inputSchema: {
          type: 'object',
          properties: {
            phase: {
              type: 'string',
              enum: ['define', 'data-preparation', 'model-development', 'deployment', 'monitor-optimize'],
              description: '作成するフェーズ'
            },
            directory: {
              type: 'string',
              description: 'プロジェクトディレクトリ'
            },
            initialData: {
              type: 'object',
              description: '初期データ（オプション）'
            }
          },
          required: ['phase']
        }
      }
    ]
  };
});

/**
 * Handle tool calls
 */
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    let result;

    switch (name) {
      case 'ai_dlc_init':
        result = await initProject(args);
        break;
      case 'ai_dlc_create_spec':
        result = await createSpec(args);
        break;
      case 'ai_dlc_validate_spec':
        result = await validateSpec(args);
        break;
      case 'ai_dlc_get_template':
        result = await getTemplate(args);
        break;
      case 'ai_dlc_get_status':
        result = await getStatus(args);
        break;
      case 'ai_dlc_analyze_project':
        result = await analyzeProject(args);
        break;
      case 'ai_dlc_generate_from_code':
        result = await generateFromCode(args);
        break;
      case 'ai_dlc_interactive_create':
        result = await interactiveCreate(args);
        break;
      default:
        throw new Error(`Unknown tool: ${name}`);
    }

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(result, null, 2)
        }
      ]
    };
  } catch (error) {
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            success: false,
            error: error.message,
            stack: error.stack
          }, null, 2)
        }
      ],
      isError: true
    };
  }
});

/**
 * Start the server
 */
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('AI DLC MCP Server running on stdio');
}

main().catch((error) => {
  console.error('Server error:', error);
  process.exit(1);
});
