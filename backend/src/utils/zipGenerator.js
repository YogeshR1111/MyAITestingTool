import archiver from 'archiver';
import { PassThrough } from 'stream';

export const buildSeleniumZip = async (pageObject, testClass) => {
  const archive = archiver('zip', { zlib: { level: 9 } });
  const stream = new PassThrough();
  const chunks = [];

  return new Promise((resolve, reject) => {
    archive.on('warning', reject);
    archive.on('error', reject);
    stream.on('data', (chunk) => chunks.push(chunk));
    stream.on('end', () => resolve(Buffer.concat(chunks)));

    archive.pipe(stream);
    archive.append(pageObject, { name: 'PageObject.java' });
    archive.append(testClass, { name: 'TestClass.java' });
    archive.finalize();
  });
};
