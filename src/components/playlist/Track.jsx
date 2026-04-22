import Image from "next/image";
import Link from "next/link";

export default function Track({ title, singer, cover, id }) {

    return (
        <Link
            className="w-full h-20 flex"
            href={{
                pathname: `/song/${title}`,
                query: {
                    id: id
                }
            }} >

            {/* cover div */}
            < div className="w-1/4 h-full flex items-center justify-center">
                {cover ? (
                    <Image
                        src={cover}
                        width={0}
                        height={0}
                        alt="cover"
                        className="rounded-full w-18 h-18"
                    />
                ) : <Image
                    src={"/images/music.png"}
                    width={0}
                    height={0}
                    alt="cover"
                    className="rounded-full w-18 h-18"
                />}
            </div>

            {/* title and artist */}
            <div className="w-3/4 h-full py-3">

                <h2 className="text-md line-clamp-1 px-3"> {title} </h2>
                <h3 className="text-xs mt-1 line-clamp-1 px-3"> {singer} </h3>

            </div>
        </Link >
    );
}
