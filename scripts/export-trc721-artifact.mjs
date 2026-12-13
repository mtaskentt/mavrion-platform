import { mkdir, readFile, writeFile } from 'node:fs/promises';

const artifactPath = new URL('../build/contracts/MavrionClassic.json', import.meta.url);
const outputPath = new URL('../src/chain/mavrionClassicArtifact.ts', import.meta.url);
const artifact = JSON.parse(await readFile(artifactPath, 'utf8'));

if (!Array.isArray(artifact.abi) || typeof artifact.bytecode !== 'string' || !artifact.bytecode.startsWith('0x') || typeof artifact.deployedBytecode !== 'string' || !artifact.deployedBytecode.startsWith('0x')) {
  throw new Error('MavrionClassic compiler artifact is missing ABI or bytecode.');
}

await mkdir(new URL('../src/chain/', import.meta.url), { recursive: true });
const source = [
  '// Generated from the pinned TRON compiler artifact. Do not edit by hand.',
  `export const mavrionClassicAbi = ${JSON.stringify(artifact.abi)} as const;`,
  `export const mavrionClassicBytecode = ${JSON.stringify(artifact.bytecode)} as const;`,
  `export const mavrionClassicDeployedBytecode = ${JSON.stringify(artifact.deployedBytecode)} as const;`,
  ''
].join('\n');
await writeFile(outputPath, source, 'utf8');
console.log('Generated src/chain/mavrionClassicArtifact.ts');
