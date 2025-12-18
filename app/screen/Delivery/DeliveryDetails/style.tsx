import { Dimensions, StyleSheet, Platform} from "react-native";
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
    headerBody: {
        width:wp('100%'),
        padding: 5,
        backgroundColor:"#ffffff",
        flexDirection: "row",
        alignItems: "center",
       borderBottomWidth:1,
       borderColor:"#EEEEEE",
        height: 50,
        paddingLeft: 19,
        marginTop:-1,
    },
   
    headerText: {
        fontSize: 18,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 24,
        color: "#212121",
        letterSpacing: 0.2,
        textAlign: "left"
    },
    miniSubHeaderText:{

    },
    mainBody: {
        paddingHorizontal: 20,
        // flex: 1,
    },
    deliveryBody:{
    width:wp('100%'),
    alignSelf:'center',
    alignItems:'center',
    },
    view: {
      height:"100%",
        backgroundColor: "#ffffff",
    },
    subHeader: {
        borderRadius: 0,
        borderColor: "#3858CF",
        borderWidth: 0,
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        backgroundColor: '#E9EBF9',
        paddingVertical: 10,
        // padding:1,
    },
    activeSubHeader: {
        backgroundColor: "#3858CF",
        flexDirection:'row',
        justifyContent:'center',
        borderRadius: 20,
        width: "30%",
        margin: 5,

    },
    iconSpace:{
    marginRight:5,
    paddingTop:2,
    },
    inActiveSubHeader: {
        backgroundColor: "transparent",
        borderRadius: 20,
        width: "30%",
        margin: 5,
    },
    activeSubHeaderText: {
        fontSize: 14,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        color: "#fff",
        letterSpacing: 0.1,
        textAlign: "center",

    },
    inActiveSubHeaderText: {
        fontSize: 14,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        color: "#616161",
        letterSpacing: 0.1,
        textAlign: "center",
      
    },
    miniSubHeader: {
        paddingVertical: 6,
    },
    inputHolder: {
        borderWidth: 0,
        borderColor: "#BDBDBD",
        paddingVertical: Platform.OS === "ios" ? 20 : 4,
        paddingHorizontal: 10,
        marginTop: 10,
        borderRadius: 5
    },
    inputMainHolder: {
        marginTop: Dimensions.get("window").height / 40,
    },
    container:{
        width:wp('100%'),
       flex:1,
        alignItems:'center',
        textAlign:'center',

    },
    detailContainer:{
        width:wp('92%'),
        alignSelf:'center',
        borderRadius:10,
        marginTop:20,
        padding:20,
        backgroundColor:"#E9EBF9"
    },
    upCover:{
        flexDirection:'row',
        justifyContent:'space-between',
        marginBottom:10,
    },
    downCover:{
        width:270,
    },
    downCoverAddress:{
        width:290,
    },
    deliveryTitle: {
        fontSize: 14,
        fontFamily: "Urbanist-Medium",
        lineHeight: 20,
        color: "#212121",
        letterSpacing: 0.1,
        textAlign: "left",
      
    },
    dateText:{
        fontSize: 14,
        fontFamily: "Urbanist-Medium",
        lineHeight: 20,
        color: "#9E9E9E",
        letterSpacing: 0.1,
        textAlign: "left",  
    },
    deliveryTextDetails:{
        fontSize: 14,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        color: "#3858CF",
        letterSpacing: 0.1,
        textAlign: "left",  
        textTransform:'capitalize'
    },
    deliveryTextDetailsAddress:{
        fontSize: 12,
        fontFamily: "Urbanist-Medium",
        lineHeight: 18,
        color: "#3858CF",
        letterSpacing: 0.1,
        textAlign: "left", 
        textTransform:'capitalize' 
    },
    timeLineContainer:{
        width:wp('92%'),
        alignSelf:'center',
        alignItems:'flex-start',
        borderRadius:10,
        marginTop:5,
        padding:20,
        paddingLeft:10,
       
    },
    startedCover:{
        flexDirection:'row',
        justifyContent:'center',
       
    },
    startImg:{
        width:20,
        height:20,
        resizeMode:'contain',
        marginRight:20,
    },
    lineImg:{
        width:20,
        height:60,
        resizeMode:'contain',
        marginRight:20,
    },
    startedText:{
        fontSize: 14,
        fontFamily: "Urbanist-Regular",
        lineHeight: 20,
        color: "#424242",
        letterSpacing: 0.1,  
    },
    middleCover:{
        justifyContent:'center',  
    },
    mapContainer:{
        width:wp('92%'),
        alignSelf:'center',
        alignItems:'flex-start',
        borderRadius:10,
        marginTop:-65,
        padding:10,
       
    },
    mapImg:{
        width:wp('92%'),
        height:200,
         resizeMode:'contain',
        alignSelf:'center'
    },
    agentContainer:{
        flexDirection:'row',
        justifyContent:'space-between',
        padding:15,
        width:wp('92%'),
        backgroundColor:'#FAFAFA',
        borderRadius:10,
        alignSelf:'center',
        marginTop:-45,
    },
    nameCover:{
        flexDirection:'column',
    },
    agentTitle:{
        fontSize: 14,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        color: "#212121",
        letterSpacing: 0.1, 
        marginBottom:10,
    },
    agentName:{
        fontSize: 14,
        fontFamily: "Urbanist-Medium",
        lineHeight: 20,
        color: "#212121",
        letterSpacing: 0.1, 
    },
    imgCover:{

    },
    agentImg:{
        width:40,
        height:40,
        resizeMode:'contain',
        borderRadius:100,
    },
    phoneImg:{
        width: 10,
        height:10,
        marginTop:-10,
        marginLeft:27,
        resizeMode:'contain',
    },
    submit: {
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderWidth:1,
        borderColor: "#3858CF",
        borderRadius: 100,
        width: "90%",
        alignSelf:'center',
    },
    btnText: {
        color: '#3858CF',
        fontSize: 14,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        letterSpacing: 0.1,
        textAlign: "center"
    },
    btnContainer:{
        width:wp('100%'),
        paddingVertical:20,
        paddingTop:30,
        borderBottomWidth:1,
        borderColor:'#EEEEEE'
    }
});

export default styles