import { View, Text } from 'react-native'
import React from 'react'

const explore = () => {
  return (
    <View style={{
      flex: 1, justifyContent: "center", flexDirection: "row", gap: 50,
      backgroundColor: "#19c711ff",
    }}>
      <View style={{ backgroundColor: "#aa69aa", width: 400, height: 400, }}></View>

      <View style={{ backgroundColor: "#61adc4", width: 400, height: 400, }}> </View>
    </View>

  )
}

export default explore

