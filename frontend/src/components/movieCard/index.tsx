import { useNavigate } from "react-router-dom";
import "./index.css";

const MovieCard = (props: any) => {
    const { movie } = props;
    const navigate = useNavigate();

    return (
        <div className="movieCardContainer" onClick={() => navigate(`/film/${movie._id}`)}>
            <img src={movie.poster} />
            <div className="cardOverlay"></div>
            <div className="info">
                <div>{movie.year}  ⭐{movie.imdbRating}</div>
                <div className="title">{movie.title}</div>
            </div>
        </div>
    )
}

export default MovieCard;