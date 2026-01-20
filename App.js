import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [phone, setPhone] = useState('');

  const handleChange = (text) => {

    const onlyNumber = text.replace(/[^0-9]/g, '');
    setPhone(onlyNumber);
  };

  const isValid = phone.length >= 9; 

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Đăng nhập</Text>

      <View style={styles.content}>
        <Text style={styles.title}>Nhập số điện thoại</Text>

        <Text style={styles.desc}>
          Dùng số điện thoại để đăng nhập hoặc đăng ký tài khoản tại OneHousing Pro
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập số điện thoại của bạn"
          value={phone}
          onChangeText={handleChange}
          keyboardType="phone-pad"   
        />

        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: isValid ? '#0066ff' : '#e0e0e0' }
          ]}
          disabled={!isValid}
        >
          <Text
            style={[
              styles.buttonText,
              { color: isValid ? '#fff' : '#999' }
            ]}
          >
            Tiếp tục
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 18,
    fontWeight: '600',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  desc: {
    fontSize: 13,
    color: '#666',
    marginBottom: 20,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingVertical: 8,
    fontSize: 15,
  },
  button: {
    marginTop: 30,
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
  },
});
