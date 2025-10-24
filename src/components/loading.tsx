import { View } from '@tarojs/components'
import './loading.css'

export const Loading = () => {
  return (
    <View className="loading-container">
      <View className="loading-spinner"></View>
      <View className="loading-text">正在加载精彩内容...</View>
    </View>
  )
}

export default Loading