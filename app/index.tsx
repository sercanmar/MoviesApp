import { Redirect } from 'expo-router';
import React from 'react';
import 'react-native-gesture-handler';
import 'react-native-reanimated';

const MoviesApp = () => {
    return (
        <Redirect href="/home" />
    )
}

export default MoviesApp