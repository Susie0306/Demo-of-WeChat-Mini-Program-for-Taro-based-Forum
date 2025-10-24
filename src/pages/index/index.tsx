import Taro, { useReady } from '@tarojs/taro'
import { View, Text } from '@tarojs/components'
import { ThreadList } from '../../components/thread_list'
import api from '../../utils/api'
import './index.scss'
import { useState } from 'react'
import Loading from '../../components/loading'

interface Thread{
  id:string | number
  title:string
  member: {
    avatar_large: string
    username: string
  }
  last_modified: number | string
  replies: number
  node: {
    title: string
  }
}

const Index = () => {
  const [loading, setLoading] = useState<boolean>(true)
  const [threads, setThreads] = useState<Thread[]>([])

  useReady(async () => {
    try {
      console.log('开始加载数据...')
      console.log('当前threads状态:', threads)
      console.log('当前loading状态:', loading)
      
      // 使用模拟数据测试，避免API调用失败
      const mockData: Thread[] = [
        {
          id: 1,
          title: '🔥 Taro 4.0 正式发布 - 支持React 18和Vue 3',
          member: {
            avatar_large: 'https://avatars.githubusercontent.com/u/29845148?s=120&v=4',
            username: 'Taro官方团队'
          },
          last_modified: Date.now() / 1000 - 3600,
          replies: 128,
          node: {
            title: '官方公告'
          }
        },
        {
          id: 2,
          title: '🚀 用Taro开发微信小程序的10个性能优化技巧',
          member: {
            avatar_large: 'https://api.dicebear.com/7.x/avataaars/svg?seed=frontend&backgroundColor=ffdfba',
            username: '前端小王'
          },
          last_modified: Date.now() / 1000 - 7200,
          replies: 89,
          node: {
            title: '技术分享'
          }
        },
        {
          id: 3,
          title: '📱 从0到1：Taro多端开发实战项目分享',
          member: {
            avatar_large: 'https://api.dicebear.com/7.x/avataaars/svg?seed=fullstack&backgroundColor=baffc9',
            username: '全栈开发者'
          },
          last_modified: Date.now() / 1000 - 86400,
          replies: 156,
          node: {
            title: '项目展示'
          }
        },
        {
          id: 4,
          title: '❓ 新手求助：Taro项目中如何正确使用TypeScript？',
          member: {
            avatar_large: 'https://api.dicebear.com/7.x/avataaars/svg?seed=newbie&backgroundColor=ffb3ba',
            username: '编程新手'
          },
          last_modified: Date.now() / 1000 - 172800,
          replies: 45,
          node: {
            title: '新手问答'
          }
        },
        {
          id: 5,
          title: '💡 分享一个超好用的Taro UI组件库',
          member: {
            avatar_large: 'https://api.dicebear.com/7.x/avataaars/svg?seed=designer&backgroundColor=bae1ff',
            username: 'UI设计师'
          },
          last_modified: Date.now() / 1000 - 259200,
          replies: 67,
          node: {
            title: '资源推荐'
          }
        },
        {
          id: 6,
          title: '🔧 Taro项目部署到支付宝小程序踩坑记录',
          member: {
            avatar_large: 'https://api.dicebear.com/7.x/avataaars/svg?seed=pitfall&backgroundColor=ffffba',
            username: '踩坑专家'
          },
          last_modified: Date.now() / 1000 - 345600,
          replies: 34,
          node: {
            title: '经验分享'
          }
        },
        {
          id: 7,
          title: '📊 基于Taro的数据可视化小程序开发心得',
          member: {
            avatar_large: 'https://api.dicebear.com/7.x/avataaars/svg?seed=data&backgroundColor=ffbae1',
            username: '数据分析师'
          },
          last_modified: Date.now() / 1000 - 604800,
          replies: 92,
          node: {
            title: '技术分享'
          }
        },
        {
          id: 8,
          title: '🎉 开源项目：用Taro开发的仿掘金社区小程序',
          member: {
            avatar_large: 'https://api.dicebear.com/7.x/avataaars/svg?seed=opensource&backgroundColor=c9baff',
            username: '开源贡献者'
          },
          last_modified: Date.now() / 1000 - 1296000,
          replies: 203,
          node: {
            title: '开源项目'
          }
        }
      ]
      
      console.log('模拟数据:', mockData)
      // 模拟网络延迟
      await new Promise(resolve => setTimeout(resolve, 1000))
      setThreads(mockData)
      setLoading(false)
      console.log('数据加载完成，threads数量:', mockData.length)
    } catch (error) {
      console.error('数据加载错误:', error)
      Taro.showToast({
        title: '载入远程数据错误',
        icon: 'none'
      })
      setLoading(false)
    }
  })



  console.log('渲染Index组件:', { loading, threadsCount: threads.length })
  
  return (
    <View className='index'>
      {/* 页面头部 */}
      <View className="page-header">
        <View className="page-title">🚀 Taro技术社区</View>
        <View className="page-subtitle">多端开发者的技术交流平台</View>
      </View>
      
      {/* 线程列表 */}
      <View className="thread-list">
        <View className="list-header">
          <Text className="list-title">热门讨论</Text>
          <Text className="list-count">{threads.length} 个话题</Text>
        </View>
        
        {loading ? (
          <Loading />
        ) : threads.length > 0 ? (
          <ThreadList threads={threads} loading={false} />
        ) : (
          <View className="empty-state">
            <View className="empty-icon">💬</View>
            <View className="empty-text">暂无讨论</View>
            <View className="empty-hint">快来发起第一个话题吧！</View>
          </View>
        )}
      </View>
    </View>
  )
}

Index.config = {
  navigationBarTitleText: '首页'
}

export default Index