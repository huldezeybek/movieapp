import { useParams } from "react-router-dom";
import { Button } from "antd";
import { FaRegStar } from "react-icons/fa";
import { IoBookmarkSharp } from "react-icons/io5";
import ReactPlayer from 'react-player/youtube'
import { useAddFavoriteMutation, useGetFilmByIdQuery, useMarkAsWatchedMutation } from "../../../services/api/film/filmApi";
import './index.css';

const MovieDetails = () => {
  const { id } = useParams();

  const { data: movie, isSuccess, isLoading } = useGetFilmByIdQuery(id);
  const [addFavorite] = useAddFavoriteMutation();
  const [markAsWatched] = useMarkAsWatchedMutation();

  console.log('film detay:', movie)

  if (isLoading) {
    return <div>Loading...</div>
  }

  if (isSuccess) {
    return (
      <div className="movieDetailContainer">

        <div className="title">
          <h2>{movie.title} izle</h2> ({movie.year})
        </div>

        <div className="trailer">
          <ReactPlayer
            url={movie.trailer}
            height="400px"
            width="100%"
          />
        </div>

        <div className="movieDetail">
          <div className="poster">
            <img src={movie.poster} />
          </div>
          <div className="detail">
            <div>
              {movie.description}
            </div>
            <div>
              <span>Yıl: </span>
              <span>{movie.year}</span>
            </div>
            <div>
              <span>imdb: </span>
              <span>{movie.imdbRating}</span>
            </div>
          </div>
          <div className="buttonContainer">
            <Button onClick={() => markAsWatched(id)} icon={<IoBookmarkSharp />} type="primary">{movie.isWatched ? "izlemedim" : "İzledim"}</Button>
            <Button onClick={() => addFavorite(id)} icon={<FaRegStar />}>{movie.isFavorite ? "Favoriden çıkar" : "Favoriye ekle"}</Button>
          </div>
        </div>

      </div>
    );
  }
};

export default MovieDetails;
