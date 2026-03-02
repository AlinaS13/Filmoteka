import { Image, Pressable, ScrollView, StyleSheet, View, Text, TouchableOpacity  } from "react-native";
import { getImageUrl } from "../utils/image";
import { useRoute, RouteProp, useNavigation, NavigationProp } from "@react-navigation/native";
import { RootStackParamList } from "../types/navigation";
import { useSimilarMovies } from "../hooks/useMovies";


export default function SimilarFilmList() {
    type DetailsRoute = RouteProp<RootStackParamList, 'MovieDetails'>
    const route = useRoute<DetailsRoute>()
    const { movieId } = route.params;
    const { data: similarMovies } = useSimilarMovies(movieId);
    const navigation = useNavigation<NavigationProp>()

    return (
        <View style={styles.similarWrap}>
            <Text style={styles.similarTitle}>Similar Movies</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.similarContainer}>
                {similarMovies?.length ? (
                    <>
                        {similarMovies.map((movie) => (
                            <TouchableOpacity key={movie.id} onPress={() => navigation.navigate('MovieDetails', { movieId: movie.id, movieTitle: movie.title })} style={styles.similarItem}>
                                <Image
                                    source={{ uri: movie.poster_path ? getImageUrl(movie.poster_path) : 'https://picsum.photos/id/358/130/200' }}
                                    style={styles.similarImage}
                                />
                                <Text style={styles.similarName}>{movie.title}</Text>
                            </TouchableOpacity>
                        ))}
                    </>
                ) : null}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    similarWrap: {
    },
    similarTitle: {
        fontSize: 24,
        fontWeight: '700',
        marginBottom: 12,
        color: '#1E293B',
    },
    similarContainer: {
    },
    similarItem: {
        paddingVertical: 10,
        marginRight: 24,
        alignItems: 'flex-start',
        width: 120,
    },
    similarName: {
        fontSize: 15,
        fontWeight: '700',
        color: '#334155',
    },
    similarImage: {
        width: 130,
        height: 200,
        borderRadius: 4,
    },
})  