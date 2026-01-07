import { Movie } from '@/infrastructure/interfaces/movie.interface';
import React, { useEffect, useRef } from 'react';
import { FlatList, NativeScrollEvent, NativeSyntheticEvent, Text, View } from 'react-native';
import MoviePoster from './MoviePoster';

interface Props {
    title?: string;
    movies: Movie[];
    className?: string;
    loadNextPage?: () => void;
}

const MovieHorizontalList = ({ title, movies, className, loadNextPage }: Props) => {

    const isLoading = useRef(false);

    useEffect(() => {
        setTimeout(() => {
            isLoading.current = false;
        }, 500);
    }, [movies])


    const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        if (isLoading.current) return;

        const {
            // posición actual en el scroll
            contentOffset,
            // lo que se ve en pantalla
            layoutMeasurement,
            // contenido de lo que tenemos
            contentSize } = event.nativeEvent;

        // calcular si estamos cerca del final del scroll
        const isEndReached = contentOffset.x + layoutMeasurement.width + 600 >= contentSize.width;

        // Nada que hacer si no hemos llegado al final
        if (!isEndReached) return;

        // Aquí cargaríamos más películas y paramos que se vuelva a disparar
        isLoading.current = true;

        // Simular carga
        console.log('Cargar más películas...');
        loadNextPage && loadNextPage();
    };

    return (
        <View className={`${className}`}>
            {title && <Text className='text-3xl font-bold px-4 mb-2'>{title}</Text>}

            <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                nestedScrollEnabled={true}
                data={movies}
                keyExtractor={(item, i) => `${item.id}-${i}`}
                renderItem={({ item }) => (
                    <MoviePoster id={item.id} poster={item.poster} smallPoster />
                )}
                onScroll={onScroll} />
        </View>
    )
}

export default MovieHorizontalList