import { PropsWithChildren } from 'react'
import { useLaunch } from '@tarojs/taro'
import './app.css'

const App = ({ children }: { children: React.ReactNode }) => {
  useLaunch(() => {
    console.log('App launched.')
  })

  return children
}

export default App
