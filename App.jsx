import { useState } from "react";
import ActivityList from "./ActivityList";

function App() {
  const [activities, setActivities] = useState([
    { id: 1, text: "Belajar React" },
    { id: 2, text: "Mengerjakan Praktikum" },
    { id: 3, text: "Review Materi" },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [showList, setShowList] = useState(true);

  const handleAdd = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    const newActivity = { id: Date.now(), text: trimmed };
    setActivities([...activities, newActivity]);
    setInputValue("");
  };

  const handleDelete = (id) => {
    setActivities(activities.filter((item) => item.id !== id));
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Daftar Aktivitas Mahasiswa</h1>

      {/* Input tambah aktivitas */}
      <div style={styles.inputRow}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="Masukkan aktivitas baru..."
          style={styles.input}
        />
        <button onClick={handleAdd} style={styles.btnAdd}>
          Tambah
        </button>
      </div>

      {/* Tombol toggle tampil/sembunyikan */}
      <button
        onClick={() => setShowList(!showList)}
        style={styles.btnToggle}
      >
        {showList ? "Sembunyikan" : "Tampilkan"} Daftar
      </button>

      {/* Conditional rendering */}
      {showList && (
        <ActivityList activities={activities} onDelete={handleDelete} />
      )}

      {/* Info jumlah */}
      <p style={styles.info}>
        {activities.length === 0
          ? "Belum ada aktivitas"
          : `Total aktivitas: ${activities.length}`}
      </p>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    padding: "24px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f9f9f9",
    borderRadius: "12px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    color: "#2c3e50",
    marginBottom: "24px",
  },
  inputRow: {
    display: "flex",
    gap: "8px",
    marginBottom: "12px",
  },
  input: {
    flex: 1,
    padding: "10px 14px",
    fontSize: "14px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
  },
  btnAdd: {
    padding: "10px 20px",
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  btnToggle: {
    padding: "8px 16px",
    backgroundColor: "#95a5a6",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginBottom: "16px",
  },
  info: {
    marginTop: "16px",
    color: "#7f8c8d",
    fontStyle: "italic",
    textAlign: "center",
  },
};

export default App;
