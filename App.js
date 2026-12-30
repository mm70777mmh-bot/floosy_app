import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';

export default function App() {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [items, setItems] = useState([]);
  const total = items.reduce((s, i) => s + i.amount, 0);

  const add = () => {
    if (!name || !amount) return;
    setItems([{ id: Date.now().toString(), name, amount: parseFloat(amount) || 0 }, ...items]);
    setName(''); setAmount('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>فلوسي راحت فين؟ 💸</Text>
      <Text style={styles.total}>الإجمالي: {total} جنيه</Text>
      <TextInput style={styles.input} placeholder="صرفت في إيه؟" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="كام؟" value={amount} onChangeText={setAmount} keyboardType="numeric" />
      <TouchableOpacity style={styles.btn} onPress={add}><Text style={styles.btnText}>ضيف مصروف</Text></TouchableOpacity>
      <FlatList data={items} keyExtractor={i => i.id} renderItem={({item}) => (
        <View style={styles.row}><Text>{item.name}</Text><Text>{item.amount} ج</Text></View>
      )} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center' },
  total: { fontSize: 20, textAlign: 'center', marginVertical: 15, color: '#e91e63' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 12, marginBottom: 10, textAlign: 'right' },
  btn: { backgroundColor: '#e91e63', padding: 15, borderRadius: 10, marginBottom: 20 },
  btnText: { color: '#fff', textAlign: 'center', fontSize: 18, fontWeight: 'bold' },
  row: { flexDirection: 'row-reverse', justifyContent: 'space-between', padding: 15, borderBottomWidth: 1, borderColor: '#eee' },
});
