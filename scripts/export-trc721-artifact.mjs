import { mkdir, readFile, writeFile } from 'node:fs/promises';
const root = new URL('../build/contracts/', import.meta.url);
const output = new URL('../src/chain/', import.meta.url);
const classic = JSON.parse(await readFile(new URL('MavrionClassic.json', root), 'utf8'));
const market = JSON.parse(await readFile(new URL('MavrionClassicMarketplace.json', root), 'utf8'));
function validate(name, artifact, needsRuntime) {
  if (!Array.isArray(artifact.abi) || typeof artifact.bytecode !== 'string' || !artifact.bytecode.startsWith('0x')) throw new Error(name + ' compiler artifact is missing ABI or bytecode.');
  if (needsRuntime && (typeof artifact.deployedBytecode !== 'string' || !artifact.deployedBytecode.startsWith('0x'))) throw new Error(name + ' compiler artifact is missing deployed bytecode.');
}
validate('MavrionClassic', classic, true); validate('MavrionClassicMarketplace', market, false);
await mkdir(output, { recursive: true });
const classicSource = ['// Generated from the pinned TRON compiler artifact. Do not edit by hand.',`export const mavrionClassicAbi = ${JSON.stringify(classic.abi)} as const;`,`export const mavrionClassicBytecode = ${JSON.stringify(classic.bytecode)} as const;`,`export const mavrionClassicDeployedBytecode = ${JSON.stringify(classic.deployedBytecode)} as const;`,''].join('\n');
const marketSource = ['// Generated from the pinned TRON compiler artifact. Do not edit by hand.',`export const mavrionClassicMarketplaceAbi = ${JSON.stringify(market.abi)} as const;`,`export const mavrionClassicMarketplaceBytecode = ${JSON.stringify(market.bytecode)} as const;`,''].join('\n');
await writeFile(new URL('mavrionClassicArtifact.ts', output), classicSource, 'utf8');
await writeFile(new URL('mavrionClassicMarketplaceArtifact.ts', output), marketSource, 'utf8');
console.log('Generated MAVRION CLASSIC NFT and marketplace artifacts.');
