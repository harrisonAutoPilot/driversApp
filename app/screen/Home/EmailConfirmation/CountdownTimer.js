import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useSelector, useDispatch } from "react-redux";


const CountdownTimer = (props) => {
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes in seconds
  const [isResendVisible, setIsResendVisible] = useState(false);

  useEffect(() => {
    let timer;
    if (timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else {
      setIsResendVisible(true);
    }

    return () => clearInterval(timer); // Cleanup on unmount
  }, [timeLeft]);

  const handleResendCode = () => {
    props.resendMe()
    setTimeLeft(120); // Reset timer
    setIsResendVisible(false); // Hide "Resend Code" button
    // Add your code to resend the OTP here
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <View style={styles.container}>
      {isResendVisible ? (
        <TouchableOpacity onPress={handleResendCode} style={styles.button}>
          <Text style={styles.buttonText}>Resend Code</Text>
        </TouchableOpacity>
      ) : (
        <Text style={styles.timerText}>Time left: {formatTime(timeLeft)}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
 
 
  },
  timerText: {
    fontSize: 14,
    color: "#555",
    fontFamily: 'AnekLatin-SemiBold',
    lineHeight: 20,
  },

  buttonText: {
    color: "#fff",
    fontSize: 12,
    
  },
  button: {
    padding: 5,
    paddingHorizontal:10,
    backgroundColor: "#9999ff",
    borderRadius: 5,
  },
});

export default CountdownTimer;
