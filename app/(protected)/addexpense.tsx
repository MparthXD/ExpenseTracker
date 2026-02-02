import { StyleSheet, Text, View, TextInput, Pressable } from "react-native";
import React, { useState } from "react";
import { useRouter } from "expo-router";
import { useAuth } from "../../src/auth/AuthContext";
import { useExpense } from "../../src/context/ExpenseContext";
import { addExpenseToDB } from "../../src/lib/database";

export default function addExpense() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const router = useRouter();
  const { user } = useAuth();
  const { addTransaction } = useExpense();
  


 const handleSave = async () => {
  if (!title || !amount) return;

  const amt = Number(amount);

  await addExpenseToDB(user.$id, title, amt);

  router.back();
};

  

  return (
    <View>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Enter Expense Title"
        style={styles.Input}
      />
      <TextInput
        value={amount}
        onChangeText={setAmount}
        placeholder="Enter Expense Amount"
        keyboardType="numeric"
        style={styles.Input}
      />
      <Pressable onPress={handleSave} style={styles.SaveButton}>
        <Text>Save Expense</Text>
      </Pressable>
    </View>
  );
}


const styles = StyleSheet.create({
  Input: {
    borderwidth: 1,
    borderColor: "#d81616ff",
    alignItems: "center",
    padding: 10,
    justifyContent: "center",
  },
  SaveButton: {
    backgroundColor: "#4CAF50",
    padding: 15,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    marginVertical: 10,
  },
});
