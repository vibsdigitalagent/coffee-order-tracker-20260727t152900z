import React, { useMemo, useRef, useState, useEffect } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const COFFEES = [
  { type: 'Espresso', icon: 'cafe-outline' },
  { type: 'Latte', icon: 'flask-outline' },
  { type: 'Cappuccino', icon: 'water-outline' },
  { type: 'Americano', icon: 'leaf-outline' },
];

const fontFamily = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

const formatTime = (date) =>
  new Intl.DateTimeFormat([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);

export default function App() {
  const [orders, setOrders] = useState([]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current?.scrollToEnd) {
      scrollRef.current.scrollToEnd({ animated: true });
    }
  }, [orders]);

  const title = useMemo(() => 'Coffee Order Tracker', []);

  const addOrder = (type) => {
    const time = formatTime(new Date());
    setOrders((current) => [...current, `${type} - ${time}`]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.headerCard}>
          <Text accessibilityRole="header" style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>Tap a coffee to add it to the live order list.</Text>
        </View>

        <View style={styles.grid}>
          {COFFEES.map((coffee) => (
            <TouchableOpacity
              key={coffee.type}
              accessibilityRole="button"
              accessibilityLabel={`Add ${coffee.type}`}
              style={styles.card}
              onPress={() => addOrder(coffee.type)}
            >
              <Ionicons name={coffee.icon} size={30} color="#f5f1e8" />
              <Text style={styles.cardTitle}>{coffee.type}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Orders</Text>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Clear All"
            style={styles.clearButton}
            onPress={() => setOrders([])}
          >
            <Ionicons name="trash-outline" size={22} color="#f5f1e8" />
            <Text style={styles.clearText}>Clear All</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          ref={scrollRef}
          style={styles.orderList}
          contentContainerStyle={styles.orderListContent}
        >
          {orders.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="receipt-outline" size={34} color="#6b4423" />
              <Text style={styles.emptyText}>No orders yet.</Text>
            </View>
          ) : (
            orders.map((order, index) => (
              <View key={`${order}-${index}`} style={styles.orderRow}>
                <Ionicons name="checkmark-circle-outline" size={20} color="#6b4423" />
                <Text style={styles.orderText}>{order}</Text>
              </View>
            ))
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f1e8',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 24,
    backgroundColor: '#f5f1e8',
  },
  headerCard: {
    backgroundColor: '#e8dcc8',
    padding: 20,
    borderRadius: 22,
    marginBottom: 18,
    shadowColor: '#4a2c2a',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  title: {
    fontFamily,
    fontSize: 30,
    fontWeight: '700',
    color: '#4a2c2a',
    marginBottom: 6,
  },
  subtitle: {
    fontFamily,
    fontSize: 15,
    color: '#6b4423',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  card: {
    width: '48%',
    minHeight: 132,
    backgroundColor: '#4a2c2a',
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 14,
    marginBottom: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontFamily,
    marginTop: 10,
    fontSize: 18,
    fontWeight: '600',
    color: '#f5f1e8',
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  listTitle: {
    fontFamily,
    fontSize: 22,
    fontWeight: '700',
    color: '#4a2c2a',
  },
  clearButton: {
    minWidth: 48,
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: '#6b4423',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  clearText: {
    fontFamily,
    fontSize: 15,
    fontWeight: '600',
    color: '#f5f1e8',
  },
  orderList: {
    flex: 1,
    backgroundColor: '#e8dcc8',
    borderRadius: 20,
  },
  orderListContent: {
    padding: 16,
    gap: 12,
  },
  emptyState: {
    minHeight: 180,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  emptyText: {
    fontFamily,
    fontSize: 17,
    color: '#6b4423',
  },
  orderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#f5f1e8',
    borderRadius: 14,
    padding: 14,
  },
  orderText: {
    fontFamily,
    flex: 1,
    fontSize: 16,
    color: '#4a2c2a',
  },
});
