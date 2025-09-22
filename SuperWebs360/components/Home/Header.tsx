import { Colors } from "@/constants/theme";
import { View, StyleSheet, Text, TextInput } from "react-native";
import Ionicons from '@expo/vector-icons/Ionicons';
import Feather from '@expo/vector-icons/Feather';

export default function Header() {
  return (
    <View style={styles.container}>
      <View style={styles.headerContent}>
        <View>
          <Text style={styles.greeting}>Good Morning</Text>
          <Text style={styles.name}>Aditya Shukla</Text>
        </View>
        <Ionicons name="notifications" size={20} color="white" />
      </View>

      <View style={styles.inputView}>
        <Feather name="search" size={20} color="gray" />
          <TextInput
        style={styles.input}
        placeholder="Search companies, projects...."
        
      />

      </View>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.PRIMARY,
    
    height: 180,
    paddingHorizontal: 15,
    paddingTop: 40,
    gap:10
   
  },
  headerContent: {
    flexDirection: "row",   // row me lagane ke liye
    justifyContent: "space-between", // dono corner me
    alignItems: "center",   // vertically center
  },
  greeting: {
    color: "white",
    fontSize: 20,
    fontWeight:'700',
    lineHeight:28
  },
  name: {
    color: "white",
    fontSize: 15,
    
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    marginTop: 10,
  },
  inputView:{
    flexDirection:'row',
    alignItems:'center',
    paddingHorizontal:10,
    height:48,
    backgroundColor:'white',
    borderRadius:7,
    marginTop:15,
    


  }
  
  
  ,
  input:{
    height:40,
    backgroundColor:'white',
    borderRadius:7,
    fontSize:16
  }
});
