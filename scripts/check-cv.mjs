import { readFile } from 'node:fs/promises';

const source =
  process.argv[2] ??
  new URL('../DuongMinhSon_SoftwareEngineer_CV.pdf', import.meta.url);

try {
  const pdf = await readFile(source);
  if (
    !/^%PDF-\d\.\d/.test(pdf.subarray(0, 8).toString('ascii')) ||
    !pdf.subarray(-1024).includes(Buffer.from('%%EOF'))
  ) {
    throw new Error(
      'The CV file does not have a valid PDF header and end marker.'
    );
  }

  // Count actual replacement-character bytes, without decoding binary PDF streams.
  const replacement = Buffer.from([0xef, 0xbf, 0xbd]);
  let count = 0;
  let position = pdf.indexOf(replacement);
  while (position !== -1) {
    count++;
    position = pdf.indexOf(replacement, position + replacement.length);
  }
  if (count > 32) {
    throw new Error(
      `The CV contains ${count} UTF-8 replacement characters. Its binary data appears to have been saved as text. Export the PDF again from the original document and replace the PDF in the project root.`
    );
  }
  console.log('CV file checks passed.');
} catch (error) {
  console.warn(`[CV warning] ${error.message}`);
  console.warn(
    'The website build will continue. The CV download may not open until the source PDF is replaced.'
  );
}
