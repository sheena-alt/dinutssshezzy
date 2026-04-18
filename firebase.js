
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBdJjHpUgvdOtTIAkBMlcpOZ3x53hvV6SM",
    authDomain: "shezzydonuts-e8ab5.firebaseapp.com",
    projectId: "shezzydonuts-e8ab5",
    storageBucket: "shezzydonuts-e8ab5.firebasestorage.app",
    messagingSenderId: "723007165099",
    appId: "1:723007165099:web:aaef0671a1af5b95d21dee",
    measurementId: "G-PG01KNBVXP"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);


// Function to save the order
window.ConfirmOrder = async function() {
    try {
        const docRef = await addDoc(collection(db, "orders"), {
            item: "Donut Order",
            status: "Pending",
            timestamp: new Date()
        });
        alert("Order sent to Shezzy Donuts! ID: " + docRef.id);
    } catch (error) {
        alert("Error: " + error.message);
    }
};