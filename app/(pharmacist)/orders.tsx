import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const mockOrders = [
  { id: '1', customer: 'Juan Pérez', phone: '+51 999 999 001', items: 3, total: 45.50, status: 'pending', date: '2024-01-15', time: '10:30' },
  { id: '2', customer: 'María García', phone: '+51 999 999 002', items: 2, total: 28.00, status: 'confirmed', date: '2024-01-15', time: '09:15' },
  { id: '3', customer: 'Carlos López', phone: '+51 999 999 003', items: 5, total: 89.99, status: 'preparing', date: '2024-01-15', time: '08:45' },
  { id: '4', customer: 'Ana Martínez', phone: '+51 999 999 004', items: 1, total: 12.50, status: 'ready', date: '2024-01-14', time: '18:20' },
  { id: '5', customer: 'Luis Rodríguez', phone: '+51 999 999 005', items: 4, total: 65.00, status: 'delivered', date: '2024-01-14', time: '16:00' },
];

export default function OrdersScreen() {
  const [filterStatus, setFilterStatus] = useState<string | null>(null);

  const statuses = ['Todos', 'pending', 'confirmed', 'preparing', 'ready', 'delivered'];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return '#F59E0B';
      case 'confirmed': return '#3B82F6';
      case 'preparing': return '#8B5CF6';
      case 'ready': return '#10B981';
      case 'delivered': return '#6B7280';
      default: return '#9CA3AF';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending': return 'Pendiente';
      case 'confirmed': return 'Confirmado';
      case 'preparing': return 'Preparando';
      case 'ready': return 'Listo';
      case 'delivered': return 'Entregado';
      default: return status;
    }
  };

  const filteredOrders = filterStatus && filterStatus !== 'Todos'
    ? mockOrders.filter(o => o.status === filterStatus)
    : mockOrders;

  const handleStatusChange = (orderId: string, newStatus: string) => {
    console.log('Change status:', orderId, newStatus);
  };

  return (
    <View style={styles.container}>
      <View style={styles.filterContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          {statuses.map((status) => (
            <TouchableOpacity
              key={status}
              style={[
                styles.filterChip,
                (filterStatus === status || (!filterStatus && status === 'Todos')) && styles.filterChipSelected,
              ]}
              onPress={() => setFilterStatus(status === 'Todos' ? null : status)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  (filterStatus === status || (!filterStatus && status === 'Todos')) && styles.filterChipTextSelected,
                ]}
              >
                {status === 'Todos' ? 'Todos' : getStatusLabel(status)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.listContainer}>
        {filteredOrders.map((order) => (
          <View key={order.id} style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <View>
                <Text style={styles.orderId}>#{order.id}</Text>
                <Text style={styles.orderCustomer}>{order.customer}</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(order.status)}20` }]}>
                <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>
                  {getStatusLabel(order.status)}
                </Text>
              </View>
            </View>

            <View style={styles.orderDetails}>
              <View style={styles.detailRow}>
                <Ionicons name="call-outline" size={16} color="#6B7280" />
                <Text style={styles.detailText}>{order.phone}</Text>
              </View>
              <View style={styles.detailRow}>
                <Ionicons name="cube-outline" size={16} color="#6B7280" />
                <Text style={styles.detailText}>{order.items} productos</Text>
              </View>
              <View style={styles.detailRow}>
                <Ionicons name="time-outline" size={16} color="#6B7280" />
                <Text style={styles.detailText}>{order.date} • {order.time}</Text>
              </View>
            </View>

            <View style={styles.orderFooter}>
              <Text style={styles.totalLabel}>Total:</Text>
              <Text style={styles.totalValue}>${order.total.toFixed(2)}</Text>
            </View>

            {order.status === 'pending' && (
              <View style={styles.actions}>
                <TouchableOpacity
                  style={[styles.actionButton, styles.confirmButton]}
                  onPress={() => handleStatusChange(order.id, 'confirmed')}
                >
                  <Ionicons name="checkmark" size={18} color="#FFFFFF" />
                  <Text style={styles.actionButtonText}>Confirmar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.actionButton, styles.cancelButton]}
                  onPress={() => handleStatusChange(order.id, 'cancelled')}
                >
                  <Ionicons name="close" size={18} color="#FFFFFF" />
                  <Text style={styles.actionButtonText}>Rechazar</Text>
                </TouchableOpacity>
              </View>
            )}

            {order.status === 'confirmed' && (
              <View style={styles.actions}>
                <TouchableOpacity
                  style={[styles.actionButton, styles.prepareButton]}
                  onPress={() => handleStatusChange(order.id, 'preparing')}
                >
                  <Ionicons name="cube" size={18} color="#FFFFFF" />
                  <Text style={styles.actionButtonText}>Iniciar Preparación</Text>
                </TouchableOpacity>
              </View>
            )}

            {order.status === 'preparing' && (
              <View style={styles.actions}>
                <TouchableOpacity
                  style={[styles.actionButton, styles.readyButton]}
                  onPress={() => handleStatusChange(order.id, 'ready')}
                >
                  <Ionicons name="checkmark-circle" size={18} color="#FFFFFF" />
                  <Text style={styles.actionButtonText}>Marcar como Listo</Text>
                </TouchableOpacity>
              </View>
            )}

            {order.status === 'ready' && (
              <View style={styles.actions}>
                <TouchableOpacity
                  style={[styles.actionButton, styles.deliveredButton]}
                  onPress={() => handleStatusChange(order.id, 'delivered')}
                >
                  <Ionicons name="checkmark-done" size={18} color="#FFFFFF" />
                  <Text style={styles.actionButtonText}>Confirmar Entrega</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  filterContainer: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
  },
  filterScroll: {
    paddingHorizontal: 16,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    marginRight: 8,
  },
  filterChipSelected: {
    backgroundColor: '#3B82F6',
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#6B7280',
  },
  filterChipTextSelected: {
    color: '#FFFFFF',
  },
  listContainer: {
    flex: 1,
    padding: 16,
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  orderId: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  orderCustomer: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  orderDetails: {
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 12,
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: 14,
    color: '#6B7280',
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  totalLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginRight: 8,
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  actions: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    gap: 6,
  },
  confirmButton: {
    backgroundColor: '#10B981',
  },
  cancelButton: {
    backgroundColor: '#EF4444',
  },
  prepareButton: {
    backgroundColor: '#8B5CF6',
  },
  readyButton: {
    backgroundColor: '#10B981',
  },
  deliveredButton: {
    backgroundColor: '#3B82F6',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
