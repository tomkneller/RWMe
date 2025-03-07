import { View } from 'react-native';
import { IconSymbol } from './IconSymbol';

export const StarRating = ({ rating }) => {
    return (
        <View style={{ flexDirection: 'row', padding: 15 }}>
            {Array.from({ length: rating }, (_, index) =>
            (
                <IconSymbol style={{ left: 3 * index }} size={25} name="star.fill" color={'gold'} />
            ))}
        </View>
    )
}
