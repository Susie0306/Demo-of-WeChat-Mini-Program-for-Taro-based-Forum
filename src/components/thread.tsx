import Taro from '@tarojs/taro'
import { View, Text, Image } from '@tarojs/components'
import './thread.css'
import { useState, useEffect } from 'react'

// 相对时间格式化函数
const formatTimeAgo = (timestamp: number) => {
  const now = Math.floor(Date.now() / 1000);
  const diff = now - timestamp;
  
  if (diff < 60) {
    return '刚刚';
  } else if (diff < 3600) {
    const minutes = Math.floor(diff / 60);
    return `${minutes}分钟前`;
  } else if (diff < 86400) {
    const hours = Math.floor(diff / 3600);
    return `${hours}小时前`;
  } else if (diff < 604800) {
    const days = Math.floor(diff / 86400);
    return `${days}天前`;
  } else if (diff < 2592000) {
    const weeks = Math.floor(diff / 604800);
    return `${weeks}周前`;
  } else {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString('zh-CN');
  }
}

// 节点样式映射函数
const getNodeClass = (nodeTitle?: string) => {
  switch (nodeTitle) {
    case '官方公告':
      return 'node-official'
    case '技术分享':
      return 'node-tech'
    case '项目展示':
      return 'node-project'
    case '新手问答':
      return 'node-help'
    case '资源推荐':
      return 'node-resource'
    case '经验分享':
      return 'node-experience'
    case '开源项目':
      return 'node-opensource'
    default:
      return 'node-default'
  }
}

interface ThreadProps {
  tid: string | number
  title: string
  member: {
    avatar_large: string
    username: string
  }
  last_modified: number | string
  replies: number
  node: {
    title: string
  }
  not_navi?: boolean
}

export const Thread = ({
  tid,
  title,
  member,
  last_modified,
  replies,
  node,
  not_navi = false
}: ThreadProps) => {
  console.log('Thread组件渲染:', { tid, title, member, last_modified, replies, node })
  
  // 检测是否为微信小程序环境
  const isWeapp = Taro.getEnv() === Taro.ENV_TYPE.WEAPP
  
  const handleNavigate = () => {
    if (not_navi) return

    // 保存帖子数据到本地存储
    const threadData = {
      tid,
      title,
      node,
      last_modified,
      replies,
      member
    }
    Taro.setStorageSync(`thread_${tid}`, threadData)

    // 导航到详情页并传递帖子ID
    Taro.navigateTo({
      url: `/pages/thread_detail/thread_detail?tid=${tid}`
    })
  }

  // 计算相对时间
  const time = formatTimeAgo(last_modified)

  const usernameCls = `author ${not_navi ? 'bold' : ''}`
  
  // 微信小程序专用样式类 - 增强版本
  const weappClasses = {
    thread: 'thread' + (isWeapp ? ' weapp-thread' : ''),
    info: 'info' + (isWeapp ? ' weapp-info' : ''),
    avatar: 'avatar' + (isWeapp ? ' weapp-avatar' : ''),
    middle: 'middle' + (isWeapp ? ' weapp-middle' : ''),
    author: usernameCls + (isWeapp ? ' weapp-text weapp-author' : ''),
    replies: 'replies' + (isWeapp ? ' weapp-text weapp-replies' : ''),
    mr10: 'mr10' + (isWeapp ? ' weapp-text weapp-mr10' : ''),
    repliesText: isWeapp ? 'weapp-text' : '',
    node: 'node' + (isWeapp ? ' weapp-info' : ''),
    tag: `tag ${getNodeClass(node?.title)}` + (isWeapp ? ' weapp-text' : ''),
    title: 'title' + (isWeapp ? ' weapp-text' : '')
  }
  
  // 如果是微信小程序，强制应用微信小程序专用样式
  if (isWeapp) {
    console.log('微信小程序环境，应用专用样式')
  }
  
  // 微信小程序样式对象 - 采用绝对定位避免重叠问题
  const weappInlineStyles = isWeapp ? {
    thread: { 
      position: 'relative', 
      padding: '20rpx', 
      borderBottom: '1rpx solid #f0f0f0', 
      backgroundColor: '#fff',
      minHeight: '120rpx'
    },
    avatar: { 
      position: 'absolute',
      left: '20rpx',
      top: '20rpx',
      width: '60rpx', 
      height: '60rpx', 
      borderRadius: '50%'
    },
    author: { 
      position: 'absolute',
      left: '100rpx',
      top: '20rpx',
      fontSize: '28rpx', 
      color: '#333',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      maxWidth: '300rpx'
    },
    meta: {
      position: 'absolute',
      left: '100rpx',
      top: '56rpx',
      fontSize: '24rpx', 
      color: '#999',
      display: 'flex',
      flexDirection: 'row'
    },
    time: { 
      marginRight: '20rpx' 
    },
    replies: { 
      whiteSpace: 'nowrap' 
    },
    tag: { 
      position: 'absolute',
      right: '20rpx',
      top: '20rpx',
      fontSize: '24rpx', 
      padding: '4rpx 12rpx', 
      borderRadius: '16rpx', 
      backgroundColor: '#f0f0f0', 
      color: '#666',
      whiteSpace: 'nowrap'
    },
    title: { 
      position: 'absolute',
      left: '20rpx',
      right: '20rpx',
      top: '100rpx',
      fontSize: '32rpx', 
      color: '#333', 
      lineHeight: '44rpx', 
      fontWeight: '500',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      display: '-webkit-box',
      webkitLineClamp: 2,
      webkitBoxOrient: 'vertical'
    }
  } : {};
  
  return (
    <View className={weappClasses.thread} style={isWeapp ? weappInlineStyles.thread : {}} onClick={handleNavigate}>
      {isWeapp ? (
        // 微信小程序布局 - 使用绝对定位
        <>
          <Image
            src={member?.avatar_large || 'https://via.placeholder.com/40'}
            className={weappClasses.avatar}
            style={weappInlineStyles.avatar}
            mode="aspectFill"
            onError={(e) => {
              console.log('图片加载失败:', e)
            }}
          />
          <View className={weappClasses.author} style={weappInlineStyles.author}>{member?.username || '匿名用户'}</View>
          <View className="meta" style={weappInlineStyles.meta}>
            <Text className="time" style={weappInlineStyles.time}>{time}</Text>
            <Text className="replies" style={weappInlineStyles.replies}>评论{replies || 0}</Text>
          </View>
          <Text className={weappClasses.tag} style={weappInlineStyles.tag}>{node?.title || '未知节点'}</Text>
          <View className={weappClasses.title} style={weappInlineStyles.title}>
            <Text className="title-text" style={weappInlineStyles.title}>{title}</Text>
          </View>
        </>
      ) : (
        // H5布局 - 使用原始flex布局
        <>
          <View className="info">
            <Image
              src={member?.avatar_large || 'https://via.placeholder.com/40'}
              className={usernameCls}
              mode="aspectFill"
              onError={(e) => {
                console.log('图片加载失败:', e)
              }}
            />
            <View className="middle">
              <View className={usernameCls}>{member?.username || '匿名用户'}</View>
              <View className="replies">
                <Text className="mr10">{time}</Text>
                <Text className="repliesText">评论{replies || 0}</Text>
              </View>
            </View>
            <View className="node">
              <Text className={`tag ${getNodeClass(node?.title)}`}>{node?.title || '未知节点'}</Text>
            </View>
          </View>
          <Text className="title">{title}</Text>
        </>
      )}
    </View>
  )
}

