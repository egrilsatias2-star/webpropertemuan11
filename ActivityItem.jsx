function ActivityItem({ activity, onDelete }) {
  return (
    <li style={styles.item}>
      <span style={styles.text}>{activity.text}</span>
      <button
        onClick={() => onDelete(activity.id)}
        style={styles.btnDelete}
      >
        Hapus
      </button>
    </li>
  );
}

const styles = {
  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 16px",
    marginBottom: "8px",
    backgroundColor: "white",
    borderRadius: "8px",
    boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
  },
  text: {
    fontSize: "15px",
    color: "#2c3e50",
  },
  btnDelete: {
    padding: "6px 14px",
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
  },
};

export default ActivityItem;
