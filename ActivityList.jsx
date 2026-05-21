import ActivityItem from "./ActivityItem";

function ActivityList({ activities, onDelete }) {
  if (activities.length === 0) {
    return (
      <div style={styles.empty}>
        <p>Belum ada aktivitas</p>
      </div>
    );
  }

  return (
    <ul style={styles.list}>
      {activities.map((activity) => (
        <ActivityItem
          key={activity.id}
          activity={activity}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

const styles = {
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  empty: {
    textAlign: "center",
    color: "#aaa",
    padding: "20px",
  },
};

export default ActivityList;
