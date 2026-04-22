import PlayList from "@/components/playlist/PlayList";
import PopularList from "@/components/popular/PopularList";

export default function Home() {

  return (

    <div className="page">

      <PopularList />

      <PlayList />
    </div>
  );
}
