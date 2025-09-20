// import React from "react";
// import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

// type IssueCardProps = {
//   title: string;
//   description: string;
//   priority: "Low" | "Medium" | "High";
//   location: string;
//   onPress: () => void;
// };

// export default function IssueCard({ title, description, priority, location, onPress }: IssueCardProps) {
//   const priorityColor = {
//     Low: "#4caf50",
//     Medium: "#ff9800",
//     High: "#f44336",
//   }[priority];

//   return (
//     <TouchableOpacity style={styles.card} onPress={onPress}>
//       <View style={styles.header}>
//         <Text style={styles.title}>{title}</Text>
//         <View style={[styles.priority, { backgroundColor: priorityColor }]}>
//           <Text style={styles.priorityText}>{priority}</Text>
//         </View>
//       </View>
//       <Text style={styles.description}>{description}</Text>
//       <Text style={styles.location}>{location}</Text>
//     </TouchableOpacity>
//   );
// }

// const styles = StyleSheet.create({
//   card: {
//     backgroundColor: "white",
//     padding: 15,
//     borderRadius: 10,
//     marginBottom: 12,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.2,
//     shadowRadius: 5,
//     elevation: 3,
//   },
//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginBottom: 5,
//   },
//   title: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "#004aad",
//   },
//   priority: {
//     paddingHorizontal: 8,
//     paddingVertical: 2,
//     borderRadius: 5,
//   },
//   priorityText: {
//     color: "white",
//     fontSize: 12,
//     fontWeight: "bold",
//   },
//   description: {
//     color: "#555",
//     marginBottom: 5,
//   },
//   location: {
//     color: "#888",
//     fontSize: 12,
//   },
// });
// import React from "react";
// import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

// type IssueCardProps = {
//   title: string;
//   description: string;
//   priority: "Low" | "Medium" | "High";
//   location: string;
//   status?: "Resolved" | "Pending"; // added status
//   onPress: () => void;
// };

// export default function IssueCard({
//   title,
//   description,
//   priority,
//   location,
//   status,
//   onPress,
// }: IssueCardProps) {
//   const priorityColor = {
//     Low: "#4caf50",
//     Medium: "#ff9800",
//     High: "#f44336",
//   }[priority];

//   const statusColor = {
//     Resolved: "#4caf50",
//     Pending: "#ff9800",
//   }[status || "Pending"];

//   return (
//     <TouchableOpacity style={styles.card} onPress={onPress}>
//       <View style={styles.header}>
//         <Text style={styles.title}>{title}</Text>
//         <View style={[styles.priority, { backgroundColor: priorityColor }]}>
//           <Text style={styles.priorityText}>{priority}</Text>
//         </View>
//       </View>
//       <Text style={styles.description}>{description}</Text>
//       <View style={styles.footer}>
//         <Text style={styles.location}>{location}</Text>
//         {status && (
//           <View style={[styles.status, { backgroundColor: statusColor }]}>
//             <Text style={styles.statusText}>{status}</Text>
//           </View>
//         )}
//       </View>
//     </TouchableOpacity>
//   );
// }

// const styles = StyleSheet.create({
//   card: {
//     backgroundColor: "white",
//     padding: 15,
//     borderRadius: 12,
//     marginBottom: 12,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.2,
//     shadowRadius: 5,
//     elevation: 3,
//   },
//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginBottom: 5,
//   },
//   title: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "#004aad",
//   },
//   priority: {
//     paddingHorizontal: 8,
//     paddingVertical: 3,
//     borderRadius: 5,
//   },
//   priorityText: {
//     color: "white",
//     fontSize: 12,
//     fontWeight: "bold",
//   },
//   description: {
//     color: "#555",
//     marginBottom: 8,
//   },
//   footer: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },
//   location: {
//     color: "#888",
//     fontSize: 12,
//   },
//   status: {
//     paddingHorizontal: 8,
//     paddingVertical: 2,
//     borderRadius: 5,
//   },
//   statusText: {
//     color: "white",
//     fontSize: 12,
//     fontWeight: "bold",
//   },
// });

import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

type IssueCardProps = {
  title: string;
  description: string;
  priority: "Low" | "Medium" | "High";
  location: string;
  status?: "Resolved" | "Pending";
  onPress: () => void;
};

export default function IssueCard({
  title,
  description,
  priority,
  location,
  status,
  onPress,
}: IssueCardProps) {
  const priorityColor = {
    Low: "#4caf50",
    Medium: "#ff9800",
    High: "#f44336",
  }[priority];

  const statusColor = {
    Resolved: "#4caf50",
    Pending: "#ff9800",
  }[status || "Pending"];

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <View style={[styles.priority, { backgroundColor: priorityColor }]}>
          <Text style={styles.priorityText}>{priority}</Text>
        </View>
      </View>
      <Text style={styles.description}>{description}</Text>
      <View style={styles.footer}>
        <Text style={styles.location}>{location}</Text>
        {status && (
          <View style={[styles.status, { backgroundColor: statusColor }]}>
            <Text style={styles.statusText}>{status}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#004aad",
  },
  priority: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 5,
  },
  priorityText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  description: {
    color: "#555",
    marginBottom: 8,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  location: {
    color: "#888",
    fontSize: 12,
  },
  status: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 5,
  },
  statusText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
});
