import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Platform,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DateTimePicker from '@react-native-community/datetimepicker';
import colors from '../theme/colors';
import { Header, CustomButton } from '../components';

interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

interface Transaction {
  id: string;
  type: 'Expense' | 'Income';
  amount: number;
  category: Category;
  date: Date;
  notes: string;
}

const CATEGORIES: Category[] = [
  { id: '1', name: 'Food', icon: 'food', color: '#FF7F50' },
  { id: '2', name: 'Shopping', icon: 'shopping', color: '#6495ED' },
  { id: '3', name: 'Transport', icon: 'bus', color: '#FFA500' },
  { id: '4', name: 'Bills', icon: 'file-document', color: '#32CD32' },
  { id: '5', name: 'Salary', icon: 'currency-usd', color: '#8A2BE2' },
  { id: '6', name: 'Health', icon: 'heart', color: '#FF69B4' },
];

const TransactionScreen = () => {
  const [transactionType, setTransactionType] = useState<'Expense' | 'Income'>('Expense');
  const [amount, setAmount] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [notes, setNotes] = useState('');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const {width} = Dimensions.get('window')

  const handleAddTransaction = () => {
    if (!amount || !selectedCategory) return;

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: transactionType,
      amount: parseFloat(amount),
      category: selectedCategory,
      date,
      notes,
    };

    setTransactions([newTransaction, ...transactions]);
    setAmount('');
    setNotes('');
    setSelectedCategory(null);
  };

  const renderCategoryItem = ({ item }: { item: Category }) => {
    const isSelected = selectedCategory?.id === item.id;
    return (
      <TouchableOpacity
        onPress={() => setSelectedCategory(item)}
        style={[
          styles.categoryItem,
          { backgroundColor: isSelected ? item.color : colors.darkCardBackground },
        ]}
      >
        <Icon name={item.icon} size={24} color={isSelected ? colors.background : item.color} />
        <Text style={[styles.categoryItemText, isSelected && { color: colors.background }]}>
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderTransactionItem = ({ item }: { item: Transaction }) => {
    return (
      <View
        style={[
          styles.transactionCard,
          { borderLeftColor: item.type === 'Income' ? colors.seaGreen : colors.error },
        ]}
      >
        <Icon name={item.category.icon} size={24} color={item.category.color} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.transactionCategory}>{item.category.name}</Text>
          {item.notes ? <Text style={styles.transactionNotes}>{item.notes}</Text> : null}
          <Text style={styles.transactionDate}>{item.date.toLocaleString()}</Text>
        </View>
        <Text
          style={[
            styles.transactionAmount,
            { color: item.type === 'Income' ? colors.seaGreen : colors.error },
          ]}
        >
          {item.type === 'Income' ? '+' : '-'} ${item.amount.toLocaleString()}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header title="Add Transaction" />
      <ScrollView contentContainerStyle={{ padding: 16 }} showsVerticalScrollIndicator={false}>
        {/* Type Toggle */}
        <View style={styles.toggleContainer}>
          <TouchableOpacity
            onPress={() => setTransactionType('Expense')}
            style={[
              styles.toggleButton,
              {
                backgroundColor:
                  transactionType === 'Expense' ? colors.neutral700 : colors.darkCardBackground,
              },
            ]}
          >
            <Text
              style={{
                color: transactionType === 'Expense' ? colors.background : colors.textLight,
                fontWeight: '500',
                fontSize: 16,
              }}
            >
              Expense
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setTransactionType('Income')}
            style={[
              styles.toggleButton,
              {
                backgroundColor:
                  transactionType === 'Income' ? colors.seaGreen : colors.darkCardBackground,
              },
            ]}
          >
            <Text
              style={{
                color: transactionType === 'Income' ? colors.background : colors.textLight,
                fontWeight: '500',
                fontSize: 16,
              }}
            >
              Income
            </Text>
          </TouchableOpacity>
        </View>

        {/* Amount Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Amount</Text>
          <View style={styles.amountInputWrapper}>
            <Text style={styles.currencySymbol}>$</Text>
            <TextInput
              style={styles.amountInput}
              placeholder="0.00"
              placeholderTextColor={colors.textLight}
              keyboardType="numeric"
              value={amount}
              onChangeText={setAmount}
            />
          </View>
        </View>

        {/* Category Picker */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Category</Text>
          <FlatList
            data={CATEGORIES}
            keyExtractor={(item) => item.id}
            renderItem={renderCategoryItem}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingVertical: 8 }}
          />
        </View>

        {/* Date Picker */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Date & Time</Text>
          <TouchableOpacity style={styles.datePicker} onPress={() => setShowDatePicker(true)}>
            <Text style={styles.dateText}>{date.toLocaleString()}</Text>
            <Icon name="calendar" size={20} color={colors.textLight} />
          </TouchableOpacity>
          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode="datetime"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={(_, selectedDate) => {
                setShowDatePicker(false);
                if (selectedDate) setDate(selectedDate);
              }}
            />
          )}
        </View>

        {/* Notes */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Notes</Text>
          <TextInput
            style={styles.textarea}
            placeholder="Add a note..."
            placeholderTextColor={colors.textLight}
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={3}
          />
        </View>

        {/* Receipt Upload */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Receipt</Text>
          <TouchableOpacity style={styles.uploadBox}>
            <View style={styles.uploadContent}>
              <Icon name="cloud-upload-outline" size={40} color={colors.textLight} />
              <Text style={styles.uploadText}>Tap to upload receipt</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Save Button */}
        <CustomButton title="Save Transaction" onPress={handleAddTransaction} customStyles={{width: width *0.9}} />

        {/* Transactions List */}
        <Text style={styles.listTitle}>Recent Transactions</Text>
        {transactions.length === 0 ? (
          <Text style={styles.emptyText}>No transactions yet</Text>
        ) : (
          <FlatList
            data={transactions}
            keyExtractor={(item) => item.id}
            renderItem={renderTransactionItem}
            scrollEnabled={false}
          />
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  toggleContainer: {
    flexDirection: 'row',
    borderRadius: 50,
    backgroundColor: colors.primaryLight,
    overflow: 'hidden',
    marginBottom: 24,
  },
  toggleButton: { flex: 1, paddingVertical: 12, alignItems: 'center' },
  inputGroup: { marginBottom: 20 },
  label: { color: colors.textLight, fontWeight: '500', marginBottom: 6 },
  amountInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    borderRadius: 16,
    height: 80,
    paddingHorizontal: 12,
  },
  currencySymbol: { fontSize: 28, color: colors.disabled, fontWeight: '600' },
  amountInput: { flex: 1, fontSize: 32, fontWeight: '700', color: colors.primaryLight, marginLeft: 8 },
  categoryItem: {
    width: 80,
    height: 80,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  categoryItemText: { marginTop: 4, color: colors.background, fontSize: 12 },
  datePicker: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 56,
  },
  dateText: { color: colors.background },
  textarea: {
    backgroundColor: colors.primaryLight,
    borderRadius: 12,
    padding: 12,
    color: colors.background,
    textAlignVertical: 'top',
  },
  uploadBox: {
    backgroundColor: colors.primaryLight,
    borderWidth: 2,
    borderColor: colors.neutral700,
    borderStyle: 'dashed',
    borderRadius: 12,
    height: 128,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadContent: { justifyContent: 'center', alignItems: 'center' },
  uploadText: { marginTop: 8, color: colors.textLight },
  listTitle: { marginTop: 24, color: colors.textLight, fontSize: 18, fontWeight: '600' },
  emptyText: { color: colors.textLight, textAlign: 'center', marginTop: 16 },
  transactionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
  },
  transactionCategory: { fontWeight: '600', color: colors.background },
  transactionNotes: { color: colors.textLight, fontSize: 12 },
  transactionDate: { color: colors.textLight, fontSize: 10 },
  transactionAmount: { fontWeight: '700', fontSize: 16 },
});

export default TransactionScreen;
