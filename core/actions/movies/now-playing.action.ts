import { movieApi } from "@/core/api/movie-api";
import { MovieDBMoviesResponse } from "@/infrastructure/interfaces/moviedb-response";
import { MoviewMapper } from "@/infrastructure/mappers/movie.mapper";

export const nowPlayingMoviesAction = async () => {
    try {
        const { data } = await movieApi.get<MovieDBMoviesResponse>('/now_playing');

        // const movies = data.results.map((movie) => MoviewMapper.fromTheMovieDBToMovie(movie));
        const movies = data.results.map(MoviewMapper.fromTheMovieDBToMovie);

        return movies;
    } catch (error) {
        console.log(error);
        throw "Cannot fetch now playing movies";
    }
};