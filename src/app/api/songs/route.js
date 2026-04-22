import { NextResponse } from 'next/server';
import path from 'path';
import * as mm from 'music-metadata';

import songsData from '../../../data/songs.json';

export async function GET() {
    let songs = [];

    try {
        songs = songsData;

        if (!Array.isArray(songs) || songs.length === 0) {
            console.warn('songs.json is empty or not an array.');
            return NextResponse.json([]);
        }

    } catch (error) {

        console.error('Error importing songs.json:', error);
        return NextResponse.json({ message: 'Failed to load song list. Check songs.json format.' }, { status: 500 });
    }

    const processedData = await Promise.all(
        songs.map(async (item) => {
            const audioFilePath = path.join(process.cwd(), 'public', item.song);

            try {
                const metadata = await mm.parseFile(audioFilePath);
                const picture = metadata.common.picture?.[0];

                let coverBase64 = null;
                if (picture) {
                    coverBase64 = `data:${picture.format};base64,${Buffer.from(picture.data).toString('base64')}`;
                }

                return {
                    ...item,
                    title: metadata.common.title || 'Unknown Title',
                    artist: metadata.common.artist || 'Unknown Artist',
                    album: metadata.common.album || 'Unknown Album',
                    cover: coverBase64
                };
            } catch (err) {
                console.error(`Failed to process ${item.song}:`, err.message);
                return {
                    ...item,
                    title: 'Error',
                    artist: 'Error',
                    album: 'Error',
                    cover: null,
                    error: `Metadata extraction failed: ${err.message}`
                };
            }
        })
    );

    return NextResponse.json(processedData);
}
