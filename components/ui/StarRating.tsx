import { View } from 'react-native';
import { IconSymbol } from './IconSymbol';


interface StarRatingProps {
    rating: number;
}

export const StarRating: React.FC<StarRatingProps> = ({ rating }) => {
    return (
        <View style={{ flexDirection: 'row', padding: 5 }}>
            {Array.from({ length: rating }, (_, index) =>
            (
                <IconSymbol key={index} style={{ left: 1 * index }} size={25} name="star.fill" color={'gold'} />
            ))}
        </View>
    )
}
