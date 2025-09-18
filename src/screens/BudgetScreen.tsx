import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Modal,
  TextInput,
  ScrollView,
  Pressable,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Header } from '../components';
import GoalCard from '../components/GoalCard';
import colors from '../theme/colors';

interface Goal {
  id: string;
  title: string;
  spent: number;
  budget: number;
  iconName?: string;
}

const initialGoals: Goal[] = [
  { id: '1', title: 'Vacation Fund', spent: 500, budget: 1000, iconName: 'airplane-outline' },
  { id: '2', title: 'New Laptop', spent: 200, budget: 500, iconName: 'laptop-outline' },
  { id: '3', title: 'Down Payment', spent: 1000, budget: 2000, iconName: 'home-outline' },
];

const availableIcons = [
  'airplane-outline',
  'laptop-outline',
  'home-outline',
  'car-outline',
  'bicycle-outline',
  'gift-outline',
  'school-outline',
  'book-outline',
  'fitness-outline',
  'game-controller-outline',
  'musical-notes-outline',
  'cash-outline',
  'cart-outline',
  'star-outline',
];

const BudgetScreen = () => {
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [form, setForm] = useState({ title: '', budget: '', spent: '', iconName: 'star-outline' });

  const openModal = (goal?: Goal) => {
    if (goal) {
      // Edit mode
      setEditingGoal(goal);
      setForm({
        title: goal.title,
        budget: String(goal.budget),
        spent: String(goal.spent),
        iconName: goal.iconName || 'star-outline',
      });
    } else {
      // New goal
      setEditingGoal(null);
      setForm({ title: '', budget: '', spent: '', iconName: 'star-outline' });
    }
    setModalVisible(true);
  };

  const saveGoal = () => {
    if (!form.title || !form.budget) return;

    if (editingGoal) {
      // Update existing
      setGoals((prev) =>
        prev.map((g) =>
          g.id === editingGoal.id
            ? {
                ...g,
                title: form.title,
                budget: parseFloat(form.budget),
                spent: parseFloat(form.spent) || 0,
                iconName: form.iconName,
              }
            : g
        )
      );
    } else {
      // Add new
      const newGoal: Goal = {
        id: Date.now().toString(),
        title: form.title,
        budget: parseFloat(form.budget),
        spent: parseFloat(form.spent) || 0,
        iconName: form.iconName,
      };
      setGoals((prev) => [...prev, newGoal]);
    }

    setModalVisible(false);
    setEditingGoal(null);
    setForm({ title: '', budget: '', spent: '', iconName: 'star-outline' });
  };

  return (
    <>
      <Header title="Budget & Goals" backArrow />
      <View style={styles.container}>
        {/* Monthly Budget Summary */}
        <GoalCard title="$ 2500" spent={2500} budget={3000} goalCard />

        {/* Header Row */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Savings Goals</Text>
          <TouchableOpacity style={styles.addButton} onPress={() => openModal()}>
            <Icon name="plus" color={colors.background} />
            <Text style={styles.addButtonText}>New Goal</Text>
          </TouchableOpacity>
        </View>

        {/* Goals List */}
        <FlatList
          data={goals}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Pressable onPress={() => openModal(item)}>
              <GoalCard
                title={item.title}
                spent={item.spent}
                budget={item.budget}
                iconName={item.iconName}
              />
            </Pressable>
          )}
          showsVerticalScrollIndicator={false}
        />

        {/* Bottom Sheet Modal */}
        <Modal visible={modalVisible} transparent animationType="slide">
          <Pressable style={styles.overlay} onPress={() => setModalVisible(false)} />
          <View style={styles.bottomSheet}>
            <Text style={styles.modalTitle}>{editingGoal ? 'Edit Goal' : 'Add New Goal'}</Text>

            {/* Inputs */}
            <TextInput
              placeholder="Goal Title"
              placeholderTextColor="#888"
              style={styles.input}
              value={form.title}
              onChangeText={(text) => setForm((prev) => ({ ...prev, title: text }))}
            />
            <TextInput
              placeholder="Budget Amount"
              placeholderTextColor="#888"
              style={styles.input}
              keyboardType="numeric"
              value={form.budget}
              onChangeText={(text) => setForm((prev) => ({ ...prev, budget: text }))}
            />
            <TextInput
              placeholder="Already Saved (optional)"
              placeholderTextColor="#888"
              style={styles.input}
              keyboardType="numeric"
              value={form.spent}
              onChangeText={(text) => setForm((prev) => ({ ...prev, spent: text }))}
            />

            {/* Icon Picker */}
            <Text style={styles.subTitle}>Choose an Icon</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.iconRow}>
                {availableIcons.map((icon) => (
                  <TouchableOpacity
                    key={icon}
                    style={[
                      styles.iconOption,
                      form.iconName === icon && styles.iconSelected,
                    ]}
                    onPress={() => setForm((prev) => ({ ...prev, iconName: icon }))}
                  >
                    <Icon
                      name={icon}
                      size={26}
                      color={form.iconName === icon ? colors.seaGreen : '#9CA3AF'}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            {/* Actions */}
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.actionButton, styles.cancelButton]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.actionText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionButton, styles.saveButton]}
                onPress={saveGoal}
              >
                <Text style={styles.actionText}>
                  {editingGoal ? 'Update' : 'Save'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: 'rgba(0,0,0)', flex: 1 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  sectionTitle: { fontWeight: '800', fontSize: 20, color: '#fff' },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.seaGreen,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addButtonText: { color: colors.background, fontWeight: '600' },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' },
  bottomSheet: {
    backgroundColor: '#1f2937',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
  modalTitle: { color: '#fff', fontSize: 18, fontWeight: '700', marginBottom: 16 },
  input: {
    backgroundColor: '#111827',
    color: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
  },
  subTitle: { color: '#9CA3AF', fontWeight: '600', marginVertical: 8 },
  iconRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  iconOption: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#111827',
    marginRight: 8,
  },
  iconSelected: { backgroundColor: '#374151' },
  modalActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12 },
  actionButton: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8 },
  cancelButton: { backgroundColor: '#374151' },
  saveButton: { backgroundColor: colors.seaGreen },
  actionText: { color: '#fff', fontWeight: '600' },
});

export default BudgetScreen;
