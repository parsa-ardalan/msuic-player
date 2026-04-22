'use client';

import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Song() {
    const [songs, setSongs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null); // برای مدیریت خطا

    useEffect(() => {
        fetch('/api/songs')
            .then(res => {
                if (!res.ok) {
                    throw new Error(`Network response was not ok: ${res.statusText}`);
                }
                return res.json();
            })
            .then(data => {
                setSongs(data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching songs:", error);
                setError(error.message); // ذخیره پیام خطا
                setLoading(false);
            });
    }, []);

    const params = useSearchParams();
    const trackId = params.get("id");

    const song = (songs && trackId) ? songs.find(song => String(song.id) === trackId) : null;

    return (
        <div className="page flex items-center justify-center">

            {/* song track card */}
            <div className="w-full max-w-md flex items-center justify-center">
                {loading ? (
                    <p>در حال بارگذاری آهنگ...</p>
                ) : !song ? (
                    <p> couldn't find the song </p>
                ) : (
                    <div className="w-full text-center">

                        {/* cover div */}
                        <div className="w-full flex items-center justify-center p-3">
                            {song.cover ? (
                                <Image
                                    src={song.cover}
                                    alt="Cover"
                                    width={256}
                                    height={256}
                                    className="rounded-xl w-full h-full"

                                />
                            ) : (
                                <Image
                                    src={"/images/music.png"}
                                    alt="Default Cover"
                                    width={256}
                                    height={256}
                                    className="rounded-xl w-full h-full"
                                />
                            )}
                        </div>

                        <div className="mt-5">
                            <h2 className="text-2xl font-bold mb-1 line-clamp-1"> {song.title} </h2>
                            <h3 className="text-lg text-black/70 line-clamp-1"> {song.artist} </h3>
                        </div>

                        <div className="mt-5">
                            <audio src={song.song} controls className="w-full"></audio>
                        </div>

                    </div>
                )}
            </div>
        </div>
    );
}