/**
 * @fileoverview Description of file purpose and contents
 * @author Horia Humaila
 * @author Carson Fujita
 * @version 1.0.0
 * @license GPL-3.0-or-later
 * @description description but more detailed
 *
 * @example
 * provide example of use
 */
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { updateQuantity, removeFromCart } from '../store/cartSlice';
import type { CartItem } from '../utils/types/storeTypesTypes';

const CartItem = ({ item }: CartItem) => {
        const dispatch = useDispatch();
        // Handle quantity increase
        const handleIncrease = () => {
                dispatch(
                        updateQuantity({
                                id: item.id,
                                quantity: item.quantity + 1,
                        }),
                );
        };
        // Handle quantity decrease
        const handleDecrease = () => {
                if (item.quantity > 1) {
                        dispatch(
                                updateQuantity({
                                        id: item.id,
                                        quantity: item.quantity - 1,
                                }),
                        );
                }
        };
        // Handle item removal
        const handleRemove = () => {
                dispatch(removeFromCart(item.id));
        };
        // Calculate item total
        const itemTotal = (item.price * item.quantity).toFixed(2);
        return (
                <View style={styles.container} >
                        <View style={styles.info}>
                                <Text style={styles.title}> {item.title} </Text>
                                < Text style={styles.price} > ${item.price} each </Text>
                        </View>
                        < View style={styles.controls} >
                                <View style={styles.quantityControls}>
                                        <Pressable
                                                accessible={true}
                                                accessibilityHint={`decrease ${item.title} quantity by 1`
                                                }
                                                accessibilityRole='button'
                                                accessibilityLabel='decrease'
                                                style={styles.quantityButton}
                                                onPress={handleDecrease}
                                        >
                                                <Text style={styles.quantityButtonText}> -</Text>
                                        </Pressable>
                                        < Text style={styles.quantity} > {item.quantity} </Text>
                                        < Pressable
                                                accessible={true}
                                                accessibilityHint={`increase ${item.title} quantity by 1`}
                                                accessibilityLabel='increase'
                                                accessibilityRole='button'
                                                style={styles.quantityButton}
                                                onPress={handleIncrease}
                                        >
                                                <Text style={styles.quantityButtonText}> +</Text>
                                        </Pressable>
                                </View>
                                < Text style={styles.total} > ${itemTotal} </Text>
                                < Pressable
                                        accessible={true}
                                        accessibilityLabel='remove'
                                        accessibilityHint={`remove ${item.title} from cart`}
                                        accessibilityRole='button'
                                        onPress={handleRemove} >
                                        <Text style={styles.removeButton}> Remove </Text>
                                </Pressable>
                        </View>
                </View>
        );
};
const styles = StyleSheet.create({
        container: {
                backgroundColor: 'white',
                padding: 16,
                marginBottom: 8,
                borderRadius: 8,
        },
        info: {
                marginBottom: 12,
        },
        title: {
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 4,
        },
        price: {
                fontSize: 14,
                color: '#666',
        },
        controls: {
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
        },
        quantityControls: {
                flexDirection: 'row',
                alignItems: 'center',
        },
        quantityButton: {
                width: 30,
                height: 30,
                backgroundColor: '#ecf0f1',
                borderRadius: 15,
                justifyContent: 'center',
                alignItems: 'center',
        },
        quantityButtonText: {
                fontSize: 18,
                fontWeight: 'bold',
        },
        quantity: {
                marginHorizontal: 16,
                fontSize: 16,
                fontWeight: 'bold',
        },
        total: {
                fontSize: 16,
                fontWeight: 'bold',
                color: '#27ae60',
        },
        removeButton: {
                color: '#e74c3c',
                fontWeight: 'bold',
        },
});
export default CartItem;
