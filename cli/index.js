#!/usr/bin/env node

/**
 * AI DLC Spec Kit - CLI Tool
 * Command-line interface for managing AI Development Lifecycle specifications
 */

const { Command } = require('commander');
const chalk = require('chalk');
const fs = require('fs-extra');
const path = require('path');
const yaml = require('js-yaml');
const Ajv = require('ajv');
const addFormats = require('ajv-formats');
const inquirer = require('inquirer');
const ora = require('ora');
const { table } = require('table');

const program = new Command();
const ajv = new Ajv({ allErrors: true });
addFormats(ajv);

// CLI version
program
  .name('ai-dlc')
  .description('AI Development Lifecycle specification-driven development toolkit')
  .version('1.0.0');

/**
 * Initialize a new AI DLC project
 */
program
  .command('init <project-name>')
  .description('Initialize a new AI DLC project')
  .option('-d, --description <description>', 'Project description')
  .action(async (projectName, options) => {
    const spinner = ora('Initializing AI DLC project...').start();

    try {
      // Create project directory structure
      const projectDir = path.join(process.cwd(), projectName);

      if (fs.existsSync(projectDir)) {
        spinner.fail(chalk.red(`Directory ${projectName} already exists!`));
        process.exit(1);
      }

      // Create directories
      await fs.ensureDir(projectDir);
      await fs.ensureDir(path.join(projectDir, 'specs'));
      await fs.ensureDir(path.join(projectDir, 'specs', 'define'));
      await fs.ensureDir(path.join(projectDir, 'specs', 'data-preparation'));
      await fs.ensureDir(path.join(projectDir, 'specs', 'model-development'));
      await fs.ensureDir(path.join(projectDir, 'specs', 'deployment'));
      await fs.ensureDir(path.join(projectDir, 'specs', 'monitor-optimize'));
      await fs.ensureDir(path.join(projectDir, 'docs'));

      // Copy templates
      const templateDir = path.join(__dirname, '..', 'templates');
      const targetTemplateDir = path.join(projectDir, 'templates');
      await fs.copy(templateDir, targetTemplateDir);

      // Copy schemas
      const schemaDir = path.join(__dirname, '..', 'schemas');
      const targetSchemaDir = path.join(projectDir, 'schemas');
      await fs.copy(schemaDir, targetSchemaDir);

      // Create project metadata
      const metadata = {
        name: projectName,
        description: options.description || '',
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

      await fs.writeJSON(
        path.join(projectDir, 'ai-dlc-project.json'),
        metadata,
        { spaces: 2 }
      );

      // Create README
      const readme = `# ${projectName}

${options.description || 'AI DLC Project'}

## Project Structure

\`\`\`
${projectName}/
├── specs/                    # Specification files
│   ├── define/
│   ├── data-preparation/
│   ├── model-development/
│   ├── deployment/
│   └── monitor-optimize/
├── templates/                # Phase templates
├── schemas/                  # Validation schemas
└── docs/                     # Documentation
\`\`\`

## Getting Started

1. Create Define phase specification:
   \`\`\`bash
   cd ${projectName}
   ai-dlc create define
   \`\`\`

2. Edit the specification file in \`specs/define/specification.yaml\`

3. Validate your specification:
   \`\`\`bash
   ai-dlc validate
   \`\`\`

## Commands

- \`ai-dlc create <phase>\` - Create a new phase specification
- \`ai-dlc validate\` - Validate all specifications
- \`ai-dlc status\` - Show project status
- \`ai-dlc list\` - List all specifications

For more information, see the [AI DLC Spec Kit documentation](https://github.com/yourusername/ai-dlc-spec-kit).
`;

      await fs.writeFile(path.join(projectDir, 'README.md'), readme);

      spinner.succeed(chalk.green(`Project ${projectName} initialized successfully!`));

      console.log(chalk.cyan('\nNext steps:'));
      console.log(chalk.white(`  cd ${projectName}`));
      console.log(chalk.white('  ai-dlc create define'));

    } catch (error) {
      spinner.fail(chalk.red('Failed to initialize project'));
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

/**
 * Create a new phase specification
 */
program
  .command('create <phase>')
  .description('Create a new phase specification')
  .action(async (phase) => {
    const validPhases = ['define', 'data-preparation', 'model-development', 'deployment', 'monitor-optimize'];

    if (!validPhases.includes(phase)) {
      console.error(chalk.red(`Invalid phase: ${phase}`));
      console.error(chalk.white(`Valid phases: ${validPhases.join(', ')}`));
      process.exit(1);
    }

    const spinner = ora(`Creating ${phase} specification...`).start();

    try {
      // Check if we're in an AI DLC project
      const projectFile = path.join(process.cwd(), 'ai-dlc-project.json');
      if (!fs.existsSync(projectFile)) {
        spinner.fail(chalk.red('Not in an AI DLC project directory!'));
        console.log(chalk.white('Run "ai-dlc init <project-name>" first'));
        process.exit(1);
      }

      // Load template
      const templatePath = path.join(process.cwd(), 'templates', `${phase}.yaml`);
      const template = await fs.readFile(templatePath, 'utf8');

      // Parse and update template
      const spec = yaml.load(template);
      spec.created_at = new Date().toISOString().split('T')[0];
      spec.updated_at = new Date().toISOString().split('T')[0];

      // Save specification
      const specPath = path.join(process.cwd(), 'specs', phase, 'specification.yaml');
      await fs.writeFile(specPath, yaml.dump(spec, { lineWidth: -1 }));

      // Update project metadata
      const metadata = await fs.readJSON(projectFile);
      metadata.phases[phase].status = 'in_progress';
      metadata.phases[phase].spec_file = specPath;
      await fs.writeJSON(projectFile, metadata, { spaces: 2 });

      spinner.succeed(chalk.green(`${phase} specification created successfully!`));
      console.log(chalk.cyan(`\nSpecification file: ${specPath}`));
      console.log(chalk.white('Edit the file to add your project details.'));

    } catch (error) {
      spinner.fail(chalk.red('Failed to create specification'));
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

/**
 * Validate specifications
 */
program
  .command('validate')
  .description('Validate specifications')
  .option('-p, --phase <phase>', 'Validate specific phase only')
  .action(async (options) => {
    const spinner = ora('Validating specifications...').start();

    try {
      const projectFile = path.join(process.cwd(), 'ai-dlc-project.json');
      if (!fs.existsSync(projectFile)) {
        spinner.fail(chalk.red('Not in an AI DLC project directory!'));
        process.exit(1);
      }

      const metadata = await fs.readJSON(projectFile);
      const phases = options.phase ? [options.phase] : Object.keys(metadata.phases);

      let allValid = true;
      const results = [];

      for (const phase of phases) {
        const specFile = metadata.phases[phase]?.spec_file;

        if (!specFile || !fs.existsSync(specFile)) {
          results.push([phase, chalk.yellow('No spec file'), '']);
          continue;
        }

        // Load specification
        const specContent = await fs.readFile(specFile, 'utf8');
        const spec = yaml.load(specContent);

        // Load schema
        const schemaFile = path.join(process.cwd(), 'schemas', `${phase}-schema.json`);

        if (fs.existsSync(schemaFile)) {
          const schema = await fs.readJSON(schemaFile);
          const validate = ajv.compile(schema);
          const valid = validate(spec);

          if (valid) {
            results.push([phase, chalk.green('✓ Valid'), '']);
          } else {
            allValid = false;
            const errors = validate.errors.map(e => `${e.instancePath}: ${e.message}`).join('; ');
            results.push([phase, chalk.red('✗ Invalid'), errors.substring(0, 50)]);
          }
        } else {
          results.push([phase, chalk.yellow('No schema'), '']);
        }
      }

      spinner.stop();

      // Display results
      console.log(chalk.bold('\nValidation Results:\n'));
      console.log(table([
        [chalk.bold('Phase'), chalk.bold('Status'), chalk.bold('Errors')],
        ...results
      ]));

      if (allValid) {
        console.log(chalk.green('\n✓ All specifications are valid!'));
      } else {
        console.log(chalk.red('\n✗ Some specifications have errors.'));
        process.exit(1);
      }

    } catch (error) {
      spinner.fail(chalk.red('Validation failed'));
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

/**
 * Show project status
 */
program
  .command('status')
  .description('Show project status')
  .action(async () => {
    try {
      const projectFile = path.join(process.cwd(), 'ai-dlc-project.json');
      if (!fs.existsSync(projectFile)) {
        console.error(chalk.red('Not in an AI DLC project directory!'));
        process.exit(1);
      }

      const metadata = await fs.readJSON(projectFile);

      console.log(chalk.bold.cyan(`\n${metadata.name}`));
      console.log(chalk.white(metadata.description));
      console.log(chalk.gray(`Created: ${new Date(metadata.created_at).toLocaleDateString()}\n`));

      const statusData = [];
      const statusColors = {
        not_started: chalk.gray,
        in_progress: chalk.yellow,
        completed: chalk.green
      };

      for (const [phase, data] of Object.entries(metadata.phases)) {
        const status = statusColors[data.status] || chalk.white;
        statusData.push([
          chalk.white(phase),
          status(data.status.replace('_', ' ')),
          data.spec_file ? chalk.green('✓') : chalk.gray('✗')
        ]);
      }

      console.log(table([
        [chalk.bold('Phase'), chalk.bold('Status'), chalk.bold('Spec')],
        ...statusData
      ]));

    } catch (error) {
      console.error(chalk.red('Failed to get status'));
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

/**
 * List all specifications
 */
program
  .command('list')
  .description('List all specifications')
  .action(async () => {
    try {
      const projectFile = path.join(process.cwd(), 'ai-dlc-project.json');
      if (!fs.existsSync(projectFile)) {
        console.error(chalk.red('Not in an AI DLC project directory!'));
        process.exit(1);
      }

      const metadata = await fs.readJSON(projectFile);
      console.log(chalk.bold.cyan(`\nSpecifications in ${metadata.name}:\n`));

      for (const [phase, data] of Object.entries(metadata.phases)) {
        if (data.spec_file && fs.existsSync(data.spec_file)) {
          const specContent = await fs.readFile(data.spec_file, 'utf8');
          const spec = yaml.load(specContent);

          console.log(chalk.white(`${phase}:`));
          console.log(chalk.gray(`  File: ${data.spec_file}`));
          console.log(chalk.gray(`  Status: ${spec.status || 'unknown'}`));
          console.log(chalk.gray(`  Updated: ${spec.updated_at || 'unknown'}\n`));
        }
      }

    } catch (error) {
      console.error(chalk.red('Failed to list specifications'));
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

// Parse command line arguments
program.parse(process.argv);

// Show help if no command provided
if (!process.argv.slice(2).length) {
  program.outputHelp();
}
