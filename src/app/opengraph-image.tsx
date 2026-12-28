import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import data from '@/data/portfolio.json';

export const alt = `${data.name}, ${data.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const file = await readFile(join(process.cwd(), 'public/img/portrait.jpg'));
  const portrait = `data:image/jpeg;base64,${file.toString('base64')}`;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#f0f0ee', color: '#151417' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: 72, width: 610 }}>
          <div style={{ fontSize: 84, lineHeight: 1 }}>{data.name}</div>
          <div style={{ fontSize: 38, color: '#2b2a2e', marginTop: 28 }}>{`${data.title} at Yubi`}</div>
        </div>
        <img src={portrait} alt="" width={590} height={630} style={{ objectFit: 'cover' }} />
      </div>
    ),
    size,
  );
}
