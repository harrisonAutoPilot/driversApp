import { Dimensions, StyleSheet, Platform } from "react-native";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
    mainHeader: {
        flexDirection: "row",
        alignItems: "center",
        height: 50,
        borderBottomWidth: 1,
        borderBottomColor: "rgba(238, 238, 238, 1)",
        paddingLeft: 19

    },
    body: {
        backgroundColor: "#00319D",
        marginBottom: 5,
        paddingBottom: 5
    },
    headerBody: {
        //backgroundColor: "#00319D",
        marginBottom: 10,
        padding: 5,
        
    },
  
    headerText: {
        fontSize: 18,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 24,
        color: "#fff",
        letterSpacing: 0.2,
        textAlign: "center"
    },
    iconView: {
        marginRight: 85
    },
    view:{
        flex: 1,
        flexGrow: 1,
        height: "100%",
        backgroundColor: "#fff"
    },
    miniHeaderView: {
        flexDirection: "row",
        alignItems: "center",
    },
    filterView: {
        borderRadius: 20,
        borderColor: "rgba(224, 224, 224, 1)",
        borderWidth: 1,
        paddingVertical: 5,
        paddingHorizontal: 12,
        marginRight: 6,
        backgroundColor: "#FAFAFA"
    },
    subHeading: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    mainBody: {
        paddingHorizontal: 16,
        flex: 1,
        paddingTop: 15
    },
    subHeadingTitle: {
        fontSize: 16,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 24,
        color: "rgba(33, 33, 33, 1)",
        letterSpacing: 0.3,

    },
 
    listContainerP:{
        borderWidth: 1,
        borderColor:'#f5f5f5',
        paddingVertical: 24,
        // backgroundColor: "#fff",
        paddingHorizontal: 16,
        marginTop: 12,
        borderRadius: 12,
        flexDirection: "row",
        alignItems: "center"
       
    },
    listIcon:{
        alignItems:'center',
        backgroundColor: "#F0F7FD",
        borderRadius: 20,
        height: 40,
        width: 40,
        alignSelf: "center",
        justifyContent: "center"
    },
    listIconP:{
        alignItems:'center',
        backgroundColor: "#ebebeb",
        borderRadius: 100,
        height: 40,
        width: 40,
        alignSelf: "center",
        justifyContent: "center"
    },
    listTextView:{
        marginLeft: 16,
        // flexWrap: "wrap",
        width: "57%"
    },
    listTitle: {
        fontSize: 14,
        fontFamily: "Urbanist-SemiBold",
        lineHeight: 20,
        letterSpacing: 0.1,
    },
    desc:{
        fontSize: 12,
        fontFamily: "Urbanist-Medium",
        lineHeight: 16,
        color: "#424242",
        letterSpacing: 0.2,
    },
    descView:{
        marginTop: 8,
    },
    descViewP:{
        marginTop: 8,
        width:70,
        height:15,
        borderRadius:50,
        backgroundColor:'#ebebeb'
    },
    listTextInnerView: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "95%",
        alignItems: "center"
    },
    listTextInnerViewP: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "70%",
        alignItems: "center",
        height:15,
        borderRadius:20,
        backgroundColor:'#ebebeb'
    },
    thrashIcon:{
        marginLeft: 10,
        alignSelf: "flex-start",
        marginTop: 3
    },
    thrashIconP:{
        marginLeft: 10,
        alignSelf: "flex-start",
        marginTop: 3,
        width:30,
        height:10,
        borderRadius:50,
        backgroundColor:'#ebebeb',
    },
    color: {
        color: "#9E9E9E"
    },
    margin:{
        marginLeft: 5
    },
    // THIS IS WHERE THE STYLING FOR THE EMPTYLIST STARTS
    emptyCover: {
        // backgroundColor: '#f2f3f4',
        alignItems: 'center',
        justifyContent: 'center',
        width: wp('100%'),
        textAlign: 'center',
        alignSelf:'center',
        paddingTop:100,
    },
    emptyCoverTeam: {
        backgroundColor: '#f5f5f5',
        alignItems: 'center',
        justifyContent: 'center',
        width: wp('100%'),
        textAlign: 'center',
        alignSelf:'center',
        marginTop:100,
    },
    emptyImg: {
        width: 105,
        height: 105,
    },
    emptyText: {
        fontFamily: "Urbanist-SemiBold",
        fontSize: 14,
        lineHeight: 20,
        color: "#757575",
        letterSpacing: 0.1,
    },
    emptyTextSm: {
        fontFamily: "Urbanist-SemiBold",
        fontSize: 18,
        lineHeight: 20,
        color: "#757575",
        letterSpacing: 0.1,
        paddingTop:20,
        paddingBottom: 10,
    },

    contactView: {
        padding: 10,
        paddingTop:15,
        paddingBottom:15,
        borderTopWidth: 0,
        borderColor: "rgba(238, 238, 238, 1)",
        width:wp('90%'),
      
    },
    routeInnerView: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        width:wp('90%'),
        marginBottom:10,
      

     
    },
    routeTextView: {
        flexDirection: "row",
        alignItems: "center",
    },
    routeTextIconView: {
        marginRight: 15,
        width:50,
        height:50,
        borderRadius:100,
        alignItems:'center',
        justifyContent:'center',
        borderWidth:1,
        borderColor:"#f5f5f5"
   
    },
    smIconImg:{
        width:20,
        height:20,
        resizeMode:'contain',
        padding:10,
        margin:8,
    }, 
    routeText: {
        fontSize: 14,
        fontFamily: "Urbanist-Regular",
        lineHeight: 20,
        color: "#212121",
        letterSpacing: 0.3,
        fontWeight: "400",
    },
    chevronIcon: {
       
      paddingRight:20,
    },
    descText:{
        fontSize: 12,
        fontFamily: "Urbanist-Regular",
        lineHeight: 20,
        color: "#212121",
        letterSpacing: 0.3,
        fontWeight: "400",
    }
});

export default styles