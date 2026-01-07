import { CompleteMovie, Movie } from "../interfaces/movie.interface";
import { MovieDBMovieResponse } from "../interfaces/moviedb-movie.response";
import { Result } from "../interfaces/moviedb-response";

export class MoviewMapper {
    static fromTheMovieDBToMovie = (movie: Result): Movie => {
        return {
            id: movie.id,
            title: movie.title,
            description: movie.overview,
            rating: movie.vote_average,
            realeaseDate: new Date(movie.release_date),
            poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
            backdrop: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
        }
    }

    static fromTheMovieDBToCompleteMovie = (movie: MovieDBMovieResponse): CompleteMovie => {
        return {
            id: movie.id,
            title: movie.title,
            description: movie.overview,
            rating: movie.vote_average,
            realeaseDate: new Date(movie.release_date),
            poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
            backdrop: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
            budget: movie.budget,
            duration: movie.runtime,
            // movie.genres es del tipo Genre[] y tiene dos atributos (id, name)
            // con un map sobre el campo movie.genres, transformamos el objeto Genres[]
            // en un array de string de los nombres de los Genres (géneros)
            genres: movie.genres.map(g => g.name),
            originalTitle: movie.original_title,
            // mismo caso que en el Genre pero en tipo de dato ProductionCompany[]
            productionCompanies: movie.production_companies.map(c => c.name),
        }
    }
}