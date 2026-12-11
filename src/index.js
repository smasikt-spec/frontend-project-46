import { readFileSync } from 'node:fs';
import path from 'node:path';

const genDiff = (filepath1, filepath2) => {
  const absolutePath1 = path.resolve(filepath1);
  const absolutePath2 = path.resolve(filepath2);

  const content1 = readFileSync(absolutePath1, 'utf-8');
  const content2 = readFileSync(absolutePath2, 'utf-8');

  return JSON.stringify([content1, content2], null, 2);
};

export default genDiff;
