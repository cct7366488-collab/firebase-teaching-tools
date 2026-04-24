// ============================================================
// Firebase 初始化模組（共用）
// 建立日期：2026-04-24
// 作者：陳朝圳 x Claude Code
//
// 說明：
// apiKey 為前端公開金鑰，非機密資訊，可安全放在公開網頁。
// 資料庫的保護來自 Firestore 安全規則（firestore.rules），
// 而非隱藏 apiKey。參見：
// https://firebase.google.com/docs/projects/api-keys
// ============================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  doc,
  addDoc,
  getDoc,
  onSnapshot,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAoYt2U3sJhV-E4VSua-ogR4nLNVFnaJEs",
  authDomain: "forestry-teaching.firebaseapp.com",
  projectId: "forestry-teaching",
  storageBucket: "forestry-teaching.firebasestorage.app",
  messagingSenderId: "1008453248188",
  appId: "1:1008453248188:web:22d41220ac54313d599cb9",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {
  db,
  collection,
  doc,
  addDoc,
  getDoc,
  onSnapshot,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
};
