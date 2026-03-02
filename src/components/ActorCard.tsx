import { Image, StyleSheet, Text, View, ScrollView } from "react-native";
import { useMovieCredits } from "../hooks/useMovies";
import { RouteProp, useRoute } from "@react-navigation/native";
import { RootStackParamList } from "../types/navigation";
import { getImageUrl } from "../utils/image";


export default function ActorCard() {
    type DetailsRoute = RouteProp<RootStackParamList, 'MovieDetails'>
    const route = useRoute<DetailsRoute>()
    const { movieId } = route.params;
    const { data: credits } = useMovieCredits(movieId);

    return (
        <View>
            <Text style={styles.castTitle}>Cast</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.castContainer}>
            {credits?.cast?.length ? (
                <>

                    {credits.cast.slice(0, 8).map((person) => (
                        <View key={person.id} style={styles.castItem}>
                            <Image
                                source={{  uri: person.profile_path ? getImageUrl(person.profile_path) : 'https://picsum.photos/id/338/80/80' }}
                                style={styles.castImage}
                            />
                            <Text style={styles.castName}>{person.name}</Text>
                            <Text style={styles.castCharacter}>{person.character}</Text>
                        </View>
                    ))}
                </>
            ) : null}
        </ScrollView>
        </View>
        
    );
}


const styles = StyleSheet.create({
    castContainer: {
    },
    castTitle: {
        fontSize: 24,
        fontWeight: '700',
        marginBottom: 12,
        color: '#1E293B',
    },
    castItem: {
        paddingVertical: 10,
        width: 120,
    },
    castName: {
        fontSize: 15,
        fontWeight: '700',
        color: '#334155',
    },
    castCharacter: {
        fontSize: 14,
        color: '#64748B',
    },
    castImage: {
        width: 80,
        height: 80,
        borderRadius: 40,
    },
});