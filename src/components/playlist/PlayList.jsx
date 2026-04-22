'use client';

import { useEffect, useState } from 'react';
import Track from './Track';

export default function PlayList() {

    const [songs, setSongs] = useState([]);

    useEffect(() => {
        fetch('/api/songs')
            .then(res => res.json())
            .then(data => setSongs(data));
    }, []);

    return (
        <div className='w-full h-auto rounded-xl mt-10'>

            <div className='w-full h-20 flex items-center'>
                <h1 className='text-xl'> PLay list </h1>
            </div>

            <div className='w-full h-auto bg-stone-200 rounded-xl p-5 grid gap-5'>
                {
                    songs.map((song) => <Track key={song.id} title={song?.title} singer={song?.artist} cover={song?.cover} id={song.id} />)
                }
            </div>

        </div>
    );
}
