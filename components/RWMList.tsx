import { RWMListItem } from '@/components/RWMListItem';
import React, { useCallback, useEffect, useState } from 'react';
import { Route } from '../app/models';
import { getRoutes } from '../app/db-service';
import { RefreshControl, ScrollView, Text, View } from 'react-native';
import { useLocation } from '@/hooks/useLocation';
import { filterByRouteDistance, filterByRouteLocation, calculateDistance, filterByRouteTerrain, filterByRoutePace } from '@/app/filterUtils';
// import { FAB } from '@rneui/themed';
import { router } from 'expo-router';
import { ThemedText } from './ThemedText';
import { ThemedView } from './ThemedView';

export const RWMList = (props: { dist: number; terrain: string; rtDist: number; maxPace: string; sortBy: string }) => {

    const { dist, terrain, rtDist, maxPace, sortBy } = props;

    const { location, locationError, loading: locationLoading } = useLocation();

    const [routes, setRoutes] = useState<Route[]>([]);
    const [refreshing, setRefreshing] = useState(false);
    const [filteredLocations, setFilteredLocations] = useState<Route[]>(routes);
    // const [filteredLocations, setFilteredLocations] = useState<Route[]>(sortedData);

    const [isilterByRouteLocationEnabled, setIsilterByRouteLocationEnabled] = useState(false);
    const [isFilterByRouteDistanceEnabled, setIsFilterByRouteDistanceEnabled] = useState(false);
    const [isFilterByTerrainTypeEnabled, setIsFilterByTerrainTypeEnabled] = useState(false);
    const [isFilterByPaceEnabled, setIsFilterByPaceEnabled] = useState(false);

    const [visible, setVisible] = useState(true);




    if (!locationLoading) {
        if (location && routes) {
            for (let index = 0; index < routes.length; index++) {
                routes[index].distFromUser = calculateDistance(location.coords.latitude, location.coords.longitude, routes[index].lat, routes[index].longi);
            }
        } else {
            console.error(locationError);
        }
    }

    const loadDataCallback = useCallback(async () => {
        setRefreshing(true); // Set refreshing to true before fetching data

        try {
            setRoutes(await getRoutes());
        } catch (error) {
            console.error("Error loading data:", error);
        } finally {
            setRefreshing(false); // Set refreshing to false after data is fetched (or error occurs)
        }
    }, []);

    const sortRoutes = () => {
        let sorted = [...routes].sort((a, b) => {
            if (sortBy == "startDate") {
                return a.routeDateTime < b.routeDateTime ? 1 : -1;
            }
            else if (sortBy == "routeDistance") {
                return a.distance > b.distance ? 1 : -1;
            }
            else if (sortBy == "distanceAway") {
                return a.distFromUser > b.distFromUser ? 1 : -1;
            }
            else {
                return a.distFromUser > b.distFromUser ? 1 : -1;
            }
        })
        return sorted;
    }

    const applyFilters = () => {
        setIsFilterByRouteDistanceEnabled(rtDist !== null && !isNaN(Number(rtDist)) && Number(rtDist) >= 0);
        setIsilterByRouteLocationEnabled(dist !== null && !isNaN(Number(dist)) && Number(dist) >= 0);
        setIsFilterByTerrainTypeEnabled(terrain != "any");
        setIsFilterByPaceEnabled(maxPace != null && maxPace != '00:00' && maxPace != '');

        let filtered = sortRoutes();

        //Todo: 10000 should be changed to a nice user friendly default value
        if (!locationLoading && location) {
            filtered = isilterByRouteLocationEnabled ? filterByRouteLocation(filtered, location.coords, dist) : filterByRouteLocation(filtered, location.coords, 250);
        }
        filtered = isFilterByRouteDistanceEnabled ? filterByRouteDistance(filtered, rtDist) : filtered;

        filtered = isFilterByTerrainTypeEnabled ? filterByRouteTerrain(filtered, terrain) : filtered;

        filtered = isFilterByPaceEnabled ? filterByRoutePace(filtered, maxPace) : filtered;

        setFilteredLocations(filtered);
    }

    useEffect(() => {
        loadDataCallback();

        applyFilters();

    }, [loadDataCallback, locationLoading, dist, terrain, rtDist, maxPace, isFilterByRouteDistanceEnabled, isilterByRouteLocationEnabled, isFilterByTerrainTypeEnabled, isFilterByPaceEnabled, sortBy]);

    const onRefresh = useCallback(() => { // Function for pull-to-refresh
        console.log("Refreshing");

        loadDataCallback();
    }, [loadDataCallback]);


    /**
     * Navigate to route creation
     */
    function goToCreateRoute() {
        router.push("/(tabs)/createaroute"); // Navigate to login instead
    }


    /**
     * TODO: Navigate to search
     */
    function goToSearch(): void {
        throw new Error('Function not implemented.');
    }

    return (
        <View style={{ flex: 1 }} >
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}
                refreshControl={ // Add RefreshControl as a prop
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }>
                {!refreshing && filteredLocations && !locationLoading && filteredLocations.length > 0 ? filteredLocations.map((route) => (
                    <RWMListItem key={route.idroutes} routeData={route} />
                )) :
                    <ThemedView style={{ margin: 5, backgroundColor: '#ffffff', marginTop: 5, borderRadius: '5%', padding: '5%', boxShadow: 'rgba(0, 0, 0, 0.35) 0px 5px 15px' }}>
                        <ThemedText type='subtitle' style={{ color: 'black' }}>Sorry no local meetups found</ThemedText>
                        <ThemedText style={{ color: 'black' }}>Unfortunately there are no meetups that match your search. You can always
                            <ThemedText type='link' style={{ fontWeight: 'bold' }} onPress={goToSearch}
                            > change your search filters</ThemedText>, or why not
                            <ThemedText type='link' style={{ fontWeight: 'bold' }} onPress={goToCreateRoute}
                            > host your own?</ThemedText>
                        </ThemedText>
                    </ThemedView>
                }

            </ScrollView >
            {/* <FAB
                visible={visible}
                icon={{ name: 'add', color: 'white' }}
                color="#007AFF"
                placement='right'
                onPress={() => { router.push("/createaroute") }}
            /> */}
        </View>
    );
}
