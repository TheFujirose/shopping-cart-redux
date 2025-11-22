/**
 * @fileoverview Main screen displaying all products; Fetches products on mount and displays loading/error states.
 * @author Horia Humaila
 * @author Carson Fujita
 * @version 1.0.0
 * @license GPL-3.0-or-later
 */
import React, { useEffect } from 'react';
import {
        View,
        Text,
        FlatList,
        StyleSheet,
        ActivityIndicator,
        RefreshControl,
        Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { selectCartItemsCount } from '../store/cartSlice';
import { fetchProducts } from '../store/inventorySlice';
import ProductCard from '../components/ProductCard';
import { useGetProductsQuery } from '../api/products';
import { useAppDispatch, useAppSelector } from '../store/hooks';

/**
 * Refer to https://reactnavigation.org/docs/typescript/?config=dynamic#nesting-navigator-using-dynamic-api
 * This is the reccomended version
 */
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';


//Set typing for navigation
type Props = NativeStackScreenProps<RootStackParamList, 'Products'>;

const ProductListScreen = ({ navigation }: Props) => {
        const dispatch = useAppDispatch();
        const { data: products, isLoading, error } = useGetProductsQuery();

        const cartItemsCount = useAppSelector(selectCartItemsCount);
        // Fetch products when component mounts
        useEffect(() => {
                dispatch(fetchProducts());
        }, [dispatch]);
        // Handle refresh
        const handleRefresh = () => {
                dispatch(fetchProducts());
        };
        // Render loading state
        if (isLoading && products) {
                return (
                        <View style={styles.centerContainer} >
                                <ActivityIndicator size="large" color="#3498db" />
                                <Text style={styles.loadingText}> Loading products...</Text>
                        </View>
                );
        }
        // Render error state
        if (error) {
                //Type safe error handle
                var errorMessage = ""
                // Determines if the error is `FetchBaseQueryError` or `SerializedError`
                if ('status' in error) {
                        // This is a FetchBaseQueryError
                        errorMessage = 'error' in error ? error.error : JSON.stringify(error.data)
                } else {
                        errorMessage = error.message ? error.message : "Unexpected Error";
                }
                console.log(error);
                return (
                        <View style={styles.centerContainer} >
                                <Text style={styles.errorText}> {errorMessage} </Text>

                                < Pressable
                                        accessible={true}
                                        accessibilityHint="Error on loading; Retry to refresh."
                                        accessibilityLabel="retry"
                                        accessibilityRole="button"
                                        style={styles.retryButton}
                                        onPress={handleRefresh}
                                >
                                        <Text style={styles.retryButtonText}> Retry </Text>
                                </Pressable>
                        </View>
                );
        }
        return (
                <SafeAreaView style={styles.container} >
                        <View style={styles.header}>
                                <Text style={styles.headerTitle}> Products </Text>
                                < Pressable
                                        accessible={true}
                                        accessibilityHint={`Open Cart`}
                                        accessibilityLabel={`Cart ${cartItemsCount}`}
                                        accessibilityRole="button"
                                        style={styles.cartButton}
                                        onPress={() => navigation?.navigate("Cart", { title: "Cart" })}
                                >
                                        <Text style={styles.cartButtonText}> ({cartItemsCount}) </Text>
                                </Pressable>
                        </View>
                        < FlatList
                                data={products}
                                keyExtractor={item => item.id.toString()}
                                renderItem={({ item }) => <ProductCard product={item} />}
                                contentContainerStyle={styles.list}
                                refreshControl={
                                        < RefreshControl
                                                refreshing={isLoading}
                                                onRefresh={handleRefresh}
                                                colors={['#3498db']}
                                        />
                                }
                                ListEmptyComponent={
                                        < Text style={styles.emptyText} > No products available </Text>
                                }
                        />
                </SafeAreaView>
        );
};
const styles = StyleSheet.create({
        container: {
                flex: 1,
                backgroundColor: '#f5f5f5',
        },
        centerContainer: {
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                padding: 20,
        },
        header: {
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingHorizontal: 16,
                paddingVertical: 12,
                backgroundColor: 'white',
                borderBottomWidth: 1,
                borderBottomColor: '#ecf0f1',
        },
        headerTitle: {
                fontSize: 24,
                fontWeight: 'bold',
        },
        cartButton: {
                backgroundColor: '#3498db',
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: 20,
        },
        cartButtonText: {
                color: 'white',
                fontWeight: 'bold',
        },
        list: {
                padding: 16,
        },
        loadingText: {
                marginTop: 10,
                fontSize: 16,
                color: '#666',
        },
        errorText: {
                fontSize: 16,
                color: '#e74c3c',
                marginBottom: 16,
                textAlign: 'center',
        },
        retryButton: {
                backgroundColor: '#3498db',
                paddingHorizontal: 24,
                paddingVertical: 12,
                borderRadius: 4,
        },
        retryButtonText: {
                color: 'white',
                fontWeight: 'bold',
        },
        emptyText: {
                textAlign: 'center',
                fontSize: 16,
                color: '#666',
                marginTop: 50,
        },
});
export default ProductListScreen;
