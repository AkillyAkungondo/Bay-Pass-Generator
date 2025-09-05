import { StyleSheet } from "react-native";


 const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#333333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer:{
    flexDirection:'column',
    justifyContent:'center',
    alignSelf:'center',
    marginBottom:60,
    paddingTop:20,
    paddingBottom:15,
    backgroundColor:'black'

  },
  input:{
    width:'80%',
    flexDirection:'column',
    alignItems:'center',
    
  }
});

export default styles;