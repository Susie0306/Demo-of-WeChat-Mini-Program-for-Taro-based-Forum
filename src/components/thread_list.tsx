import { View } from '@tarojs/components'
import { Thread } from './thread'
import { Loading } from './loading'
import React from '@tarojs/react'
import './thread.css'

interface ThreadItem {
  id: string | number
  node: any
  title: string
  last_modified: string | number
  replies: number
  member: any
}
interface ThreadListProps {
  threads: ThreadItem[]
  loading?: boolean
}

const ThreadRow = ({ thread }: { thread: ThreadItem }) => {
  return (
    <Thread
      key={thread.id}
      node={thread.node}
      title={thread.title}
      last_modified={thread.last_modified}
      replies={thread.replies}
      tid={thread.id}
      member={thread.member}
    />
  )
}

export const ThreadList = ({
  threads = [],
  loading = true
}: ThreadListProps) => {
  console.log('ThreadList组件 - loading:', loading, 'threads:', threads)
  
  if (loading) {
    return <Loading />
  }

  if (threads.length === 0) {
    return (
      <View className="thread-list">
        <View style={{ padding: '20px', textAlign: 'center', color: '#999' }}>
          暂无数据
        </View>
      </View>
    )
  }

  return (
    <View className="thread-list">
      {threads.map((thread) => (
        <ThreadRow key={thread.id} thread={thread} />
      ))}
    </View>
  )
}