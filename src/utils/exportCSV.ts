import RNFS from 'react-native-fs';
import Share from 'react-native-share';

export async function exportSummaryToCSV(filename: string, headers: string[], rows: string[][]) {
  const csvLines = [];
  csvLines.push(headers.join(','));
  rows.forEach(r => csvLines.push(r.map(cell => `"${(cell+'').replace(/"/g,'""')}"`).join(',')));
  const csv = csvLines.join('\n');
  const path = RNFS.DocumentDirectoryPath + `/${filename}`;
  await RNFS.writeFile(path, csv, 'utf8');
  await Share.open({ url: 'file://' + path, type: 'text/csv', filename });
  return path;
}
