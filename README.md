# Expense Tracker App 💸

A full-stack, cloud-synced expense tracking application built with React Native, Expo, and Appwrite.

This app supports:
- Secure authentication
- User-specific income & expenses
- Cloud-persisted data
- Real-time dashboard calculations

---

## 🔥 Features

- Email & Password Authentication (Appwrite)
- User-scoped database (each user sees only their data)
- Add, edit, delete expenses
- Income tracking per user
- Auto calculated balance
- Cloud persistence (logout/login safe)

---

## 🧠 Tech Stack

Frontend:
- React Native
- Expo Router
- TypeScript

Backend:
- Appwrite Cloud
- Appwrite Auth
- Appwrite Database

---


## 🏗️ Architecture

User → Expo App → Appwrite Auth
→ Appwrite Database


Each user:
- Has their own profile document (income)
- Has their own expenses collection

The UI never stores data locally — it mirrors Appwrite.

---

## 🧪 How it works

1. User registers or logs in
2. Appwrite creates a session
3. User income is loaded from `profiles`
4. User expenses are loaded from `expenses`
5. Balance = Income − Expenses
6. All CRUD operations update Appwrite
7. UI re-syncs from cloud

No fake local state.

---

## 🛠️ Setup

1. Clone the repo
2. Create Appwrite project
3. Create:
   - `profiles` collection
   - `expenses` collection
4. Copy `.env.example` → `.env`
5. Add Appwrite credentials
6. Run:

```bash
npm install
npx expo start


🚀 Deployment

The app is deployed using Expo.
Backend runs on Appwrite Cloud.





