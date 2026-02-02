import { StyleSheet, Text, View, Pressable , TextInput} from "react-native";
import  React from "react";
import { useRouter } from "expo-router";
import { useExpense } from '../../src/context/ExpenseContext'
import { useAuth } from "../../src/auth/AuthContext";
import { getUserIncome } from "../../src/lib/database";
import { useState, useEffect } from "react";
import { setUserIncome } from "../../src/lib/database"


export default function dashboard() {
  const [showIncomeInput, setShowIncomeInput] = useState(false)
const [newIncome, setNewIncome] = useState("" )
const [editingIncome, setEditingIncome] = useState(false)
const [incomeDraft, setIncomeDraft] = useState("")
const{ deleteTransaction } = useExpense();


  const { transactions = [] } = useExpense();
  const router = useRouter();
  
  const { summary } = useExpense();
  const { user , logout } = useAuth();
  const [income, setIncome] = useState(0);
useEffect(() => {
  if (!user) return;

  const loadIncome = async () => {
    const userIncome = await getUserIncome(user.$id);
    setIncome(userIncome);
  };

  loadIncome();
}, [user]);




  return (
    <View>
      <Text style={styles.dashboard}>DashBoard</Text>
      <Pressable
  onPress={async () => {
    await logout()
  }}
  style={{
    position: "absolute",
    right: 20,
    top: 30,
  }}
>
  <Text style={{ color: "red", fontSize: 16 }}>Logout</Text>
</Pressable>


      <View style={styles.summaryRow}>
        <View style={[styles.card, styles.incomeCard]}>
  <Text style={styles.cardLabel}>Income</Text>

  {!editingIncome ? (
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
      <Text style={styles.cardValue}>₹ {income}</Text>

      <Pressable
        onPress={() => {
          setIncomeDraft(String(income))
          setEditingIncome(true)
        }}
      >
        <Text style={{ fontSize: 18 }}>✏️</Text>
      </Pressable>
    </View>
  ) : (
    <>
      <TextInput
        value={incomeDraft}
        onChangeText={setIncomeDraft}
        keyboardType="numeric"
        style={styles.Input}
      />

      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Pressable
          onPress={async () => {
            await setUserIncome(user.$id, Number(incomeDraft))
            const i = await getUserIncome(user.$id)
            setIncome(i)
            setEditingIncome(false)
          }}
        >
          <Text style={{ color: "green", fontSize: 16 }}>Save</Text>
        </Pressable>

        <Pressable onPress={() => setEditingIncome(false)}>
          <Text style={{ color: "red", fontSize: 16 }}>Cancel</Text>
        </Pressable>
      </View>
    </>
  )}
</View>

        {showIncomeInput && (
  <View style={{ marginHorizontal: 20, marginTop: 10 }}>
    <TextInput
      placeholder="Enter your monthly income"
      keyboardType="numeric"
      value={newIncome}
      onChangeText={setNewIncome}
      style={styles.Input}
    />

    <Pressable
      style={styles.button}
      onPress={async () => {
        await setUserIncome(user.$id, Number(newIncome))
        const i = await getUserIncome(user.$id)
        setIncome(i)
        setNewIncome("")
        setShowIncomeInput(false)
      }}
    >
      <Text style={styles.buttonText}>Save Income</Text>
    </Pressable>
  </View>
)}


        <View style={[styles.card, styles.expenseCard]}>
          <Text style={styles.cardLabel}>Expense</Text>
          <Text style={styles.cardValue}>₹ {summary.expense}</Text>
        </View>
      </View>

      <View style={[styles.card, styles.balanceCard]}>
        <Text style={styles.cardLabel}>Balance</Text>
        <Text style={[styles.cardValue, { color: "#000" }]}>
        ₹ {income - summary.expense}
        </Text>

      </View>

      <Pressable
        style={styles.button}
        onPress={() => router.push("/addexpense")}
      >
        <Text style={styles.buttonText}>Add Expense</Text>
      </Pressable>
      

      <View style={styles.transactionsHeader}>
  <Text style={styles.transactionsHeading}>Transactions:</Text>
  <View style={styles.divider} />
</View>

      <View style={styles.transactionList}>
        {transactions.map((item) => (
         <View key={item.$id} style={styles.transactionItem}>
  {/* LEFT: title + date */}
  <View>
    <Text style={styles.transactionTitle}>{item.title}</Text>
    <Text style={styles.transactionDate}>
  {new Date(item.$createdAt).toLocaleDateString()}
</Text>

  </View>

  {/* RIGHT: amount + actions */}
  <View style={styles.rightSection}>
    <Text
      style={[
        styles.transactionAmount,
        { color: item.amount < 0 ? "#e53935" : "#2e7d32" },
      ]}
    >
      ₹ {item.amount}
    </Text>

    <View style={styles.actions}>
      <Pressable onPress={() => router.push(`/addexpense?id=${item.$id}`)}>
        <Text style={styles.actionIcon}>✏️</Text>
      </Pressable>

      <Pressable onPress={() => deleteTransaction(item.$id)}>
        <Text style={styles.actionIcon}>🗑️</Text>
      </Pressable>
    </View>
  </View>
</View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  dashboard: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 20,
    color: "#333",
  },
  income: {
    fontSize: 18,
    marginTop: 20,
    marginLeft: 20,
    color: "green",
  },
  expense: {
    fontSize: 18,
    marginTop: 10,
    marginLeft: 20,
    color: "red",
  },
  balance: {
    fontSize: 18,
    marginTop: 10,
    marginLeft: 20,
    color: "blue",
  },
  button: {
    backgroundColor: "#4CAF50",
    padding: 15,
    borderRadius: 8,
    marginVertical: 15,
    marginHorizontal: 20,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  transactionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 20,
    marginBottom: 10,
  },
  transactionList: {
    marginTop: 12,
    marginHorizontal: 16,
  },
  transactionItem: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  transactionTitleText: {
    fontSize: 16,
    fontWeight: "500",
  },
  transactionDate: {
    fontSize: 12,
    color: "#777",
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: "bold",
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    minHeight: 90,
    marginHorizontal: 16,
    marginTop: 20,
  },

  card: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 6,

    // shadow (Android + iOS)
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },

  incomeCard: {
    borderLeftWidth: 5,
    borderLeftColor: "green",
  },

  expenseCard: {
    borderLeftWidth: 5,
    borderLeftColor: "red",
  },

  balanceCard: {
    marginHorizontal: 16,
    marginTop: 16,
    borderLeftWidth: 5,
    borderLeftColor: "blue",
    minHeight: 90,
    justifyContent: "center",
    backgroundColor: "#fff",
  },

  cardLabel: {
    fontSize: 14,
    color: "#666",
  },

  cardValue: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 6,
    color: "#000",
  },
  transactionDate: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: "bold",
  },

  transactionsHeader: {
  marginHorizontal: 16,
  marginTop: 20,
},

divider: {
  height: 1,
  backgroundColor: "#eee",
  marginTop: 6,
},
transactionsHeading: {
  fontSize: 18,
  fontWeight: "600",
  marginHorizontal: 16,
  marginTop: 20,
  marginBottom: 10,
  color: "#333",
},


  
  actions: {
    flexDirection: "row",
    gap: 10,

  },
  rightSection: {
  alignItems: "flex-end",
},

actions: {
  flexDirection: "row",
  marginTop: 6,
},

actionIcon: {
  fontSize: 16,
  marginLeft: 10,
},
Input: {
  borderWidth: 1,
  borderColor: "#ccc",
  padding: 10,
  borderRadius: 8,
  marginBottom: 10,
},
setIncomeText: {
  color: "#ffffff",
   padding: 2,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#4CAF50",
    borderWidth: 1,
    fontSize: 14,
    borderColor: "#4CAF50",
    marginTop:8,
    marginBottom:8,
    marginLeft:4,
    
}
    
    
    


});
