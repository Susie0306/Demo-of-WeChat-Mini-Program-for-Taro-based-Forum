import Taro, { useReady, useLoad } from '@tarojs/taro'
import { View, RichText, Image, Text } from '@tarojs/components'
import { Thread } from '../../components/thread'
import { Loading } from '../../components/loading'
import { timeagoInst } from '../../utils'
import { useState } from 'react'
import './index.scss'

interface ThreadDetailData {
  tid: string | number
  title: string
  node: { title: string }
  last_modified: number | string
  replies: number
  member: {
    avatar_large: string
    username: string
  }
  [key: string]: any
}

interface Reply {
  id: string | number
  last_modified: number | string
  member: {
    avatar_large: string
    username: string
  }
  content: string
  [key: string]: any
}

interface TopicContent {
  content_rendered: string
}

const prettyHTML = (str: string): string => {
  const lines = ['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']

  lines.forEach(line => {
    const regex = new RegExp(`<${line}`, `gi`)
    str = str.replace(regex, `<${line} class="line"`)
  })

  return str.replace(/<img/gi, '<img class="img"')
}

const ThreadDetailConfig = {
  navigationBarTitleText: '话题'
}

const ThreadDetail = () => {
  const [loading, setLoading] = useState<boolean>(true)
  const [replies, setReplies] = useState<Reply[]>([])
  const [content, setContent] = useState<string>('')
  const [thread, setThread] = useState<ThreadDetailData | null>(null)

  useLoad(async (params) => {
    try {
      const tid = params?.tid
      if (!tid) {
        Taro.showToast({
          title: '参数错误',
          icon: 'none'
        })
        return
      }

      // 从本地存储获取帖子数据（从首页传递过来）
      const threadData = Taro.getStorageSync(`thread_${tid}`)
      if (threadData) {
        setThread(threadData)
      } else {
        // 如果没有存储的数据，使用模拟数据
        const mockThread: ThreadDetailData = {
          tid,
          title: '示例帖子标题',
          node: { title: '技术分享' },
          last_modified: Math.floor(Date.now() / 1000) - 3600,
          replies: 5,
          member: {
            avatar_large: 'https://via.placeholder.com/80',
            username: '示例用户'
          }
        }
        setThread(mockThread)
      }

      // 模拟API调用获取详情和回复
      setTimeout(() => {
        const mockReplies: Reply[] = [
          {
            id: 1,
            last_modified: Math.floor(Date.now() / 1000) - 3600,
            member: {
              avatar_large: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
              username: '资深开发者'
            },
            content: `
              <div class="reply-content">
                <p>👍 太棒了！这个解决方案正好解决了我项目中的痛点。我之前一直在寻找类似的方法，没想到在这里找到了。</p>
                <p>特别是关于<strong>性能优化</strong>的部分，让我受益匪浅。我已经按照你的建议在我们的生产环境中实施了，效果非常明显。</p>
                <p>期待看到更多这样的高质量分享！</p>
              </div>
            `
          },
          {
            id: 2,
            last_modified: Math.floor(Date.now() / 1000) - 2400,
            member: {
              avatar_large: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka',
              username: '前端小白'
            },
            content: `
              <div class="reply-content">
                <p>请问楼主，这个方法在<strong>React 18</strong>中是否同样适用？我最近在做一个新项目，担心兼容性问题。</p>
                <p>另外，有没有相关的GitHub仓库可以参考一下？想深入学习一下实现原理。</p>
                <p>感谢分享！🙏</p>
              </div>
            `
          },
          {
            id: 3,
            last_modified: Math.floor(Date.now() / 1000) - 1800,
            member: {
              avatar_large: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Max',
              username: '架构师老王'
            },
            content: `
              <div class="reply-content">
                <p>很好的技术分享！我想补充几点实践经验：</p>
                <ol>
                  <li>在大规模应用中，建议配合<strong>缓存策略</strong>使用，效果会更好</li>
                  <li>注意<strong>内存管理</strong>，避免长时间运行导致的内存泄漏</li>
                  <li>监控关键指标，及时发现性能瓶颈</li>
                </ol>
                <p>这些都是我们在实际项目中踩过的坑，希望对大家有帮助。</p>
              </div>
            `
          },
          {
            id: 4,
            last_modified: Math.floor(Date.now() / 1000) - 1200,
            member: {
              avatar_large: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sasha',
              username: '代码洁癖患者'
            },
            content: `
              <div class="reply-content">
                <p>代码写得很优雅！✨ 有几个小问题想和楼主探讨：</p>
                <ul>
                  <li>异常处理机制是否足够完善？</li>
                  <li>单元测试覆盖率如何？</li>
                  <li>是否有考虑国际化支持？</li>
                </ul>
                <p>总体来说是非常不错的实现，已Star支持！</p>
              </div>
            `
          },
          {
            id: 5,
            last_modified: Math.floor(Date.now() / 1000) - 600,
            member: {
              avatar_large: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Cindy',
              username: '产品经理小李'
            },
            content: `
              <div class="reply-content">
                <p>从<strong>产品角度</strong>来看，这个技术方案确实能显著提升用户体验。我们团队最近也在考虑类似的优化方案。</p>
                <p>能否分享一下实施过程中的<strong>成本评估</strong>和<strong>ROI分析</strong>？这样我们也能更好地向老板申请资源。</p>
                <p>感谢楼主的干货分享！👏</p>
              </div>
            `
          }
        ]

        // 根据帖子标题生成不同的内容
        let mockContent = ''
        if (threadData && threadData.title.includes('前端')) {
          mockContent = `
            <div class="thread-header">
              <h2>🚀 前端性能优化实战：从理论到实践</h2>
              <p class="thread-meta">发布于 2024年1月 | 阅读量 2.3k | 收藏 156</p>
            </div>
            
            <div class="thread-content">
              <h3>📋 前言</h3>
              <p>在前端开发中，性能优化是一个永恒的话题。随着应用复杂度的增加，如何保持流畅的用户体验成为了每个开发者都需要面对的挑战。</p>
              
              <h3>🎯 核心优化策略</h3>
              <div class="highlight-box">
                <h4>1. 代码分割与懒加载</h4>
                <p>通过Webpack的代码分割功能，我们可以将应用拆分成多个小块，按需加载。这不仅能减少初始加载时间，还能提升整体性能。</p>
                <pre><code>// 示例代码
const LazyComponent = React.lazy(() => import('./HeavyComponent'));</code></pre>
              </div>
              
              <div class="highlight-box">
                <h4>2. 图片优化技巧</h4>
                <p>图片通常是网页中最大的资源，优化图片加载对性能提升至关重要：</p>
                <ul>
                  <li>使用WebP格式，减少30%体积</li>
                  <li>实现图片懒加载，只在需要时加载</li>
                  <li>使用CDN加速图片分发</li>
                  <li>响应式图片，根据屏幕尺寸加载不同大小</li>
                </ul>
              </div>
              
              <div class="highlight-box">
                <h4>3. 缓存策略</h4>
                <p>合理的缓存策略能显著提升用户体验：</p>
                <ul>
                  <li><strong>浏览器缓存</strong>：设置合适的Cache-Control头</li>
                  <li><strong>Service Worker</strong>：实现离线缓存</li>
                  <li><strong>内存缓存</strong>：减少重复计算</li>
                </ul>
              </div>
              
              <h3>📊 性能监控</h3>
              <p>优化不能盲目进行，需要数据支撑。我们使用了以下监控手段：</p>
              <ul>
                <li>Google Analytics - 用户行为分析</li>
                <li>Web Vitals - 核心性能指标</li>
                <li>自定义埋点 - 业务指标监控</li>
              </ul>
              
              <h3>💡 实践成果</h3>
              <div class="result-box">
                <p>经过3个月的优化，我们取得了显著的成果：</p>
                <ul>
                  <li>首屏加载时间减少 <strong>45%</strong></li>
                  <li>页面响应速度提升 <strong>60%</strong></li>
                  <li>用户满意度提升 <strong>30%</strong></li>
                  <li>转化率增长 <strong>18%</strong></li>
                </ul>
              </div>
              
              <h3>🔮 未来展望</h3>
              <p>性能优化是一个持续的过程，我们计划在未来探索：</p>
              <ul>
                <li>WebAssembly在性能优化中的应用</li>
                <li>边缘计算与前端结合</li>
                <li>AI驱动的性能优化</li>
              </ul>
              
              <div class="call-to-action">
                <p>🤝 希望这些经验能对大家有所帮助。欢迎在评论区分享你的优化经验，让我们一起构建更好的Web应用！</p>
              </div>
            </div>
          `
        } else {
          mockContent = `
            <div class="thread-header">
              <h2>💡 React Hooks最佳实践与常见陷阱</h2>
              <p class="thread-meta">发布于 2024年1月 | 阅读量 3.1k | 收藏 203</p>
            </div>
            
            <div class="thread-content">
              <h3>📝 引言</h3>
              <p>React Hooks自推出以来，彻底改变了我们编写React组件的方式。但在实际项目中，我发现很多开发者对Hooks的理解还不够深入，容易踩坑。</p>
              
              <h3>🎯 useState使用技巧</h3>
              <div class="highlight-box">
                <h4>函数式更新</h4>
                <p>当新状态依赖于旧状态时，使用函数式更新可以避免闭包问题：</p>
                <pre><code>// 推荐 ✅
setCount(prevCount => prevCount + 1);

// 不推荐 ❌
setCount(count + 1);</code></pre>
              </div>
              
              <h3>🔄 useEffect最佳实践</h3>
              <div class="highlight-box">
                <h4>依赖数组优化</h4>
                <p>合理使用依赖数组，避免不必要的重复执行：</p>
                <pre><code>// 只在组件挂载时执行
useEffect(() => {
  fetchData();
}, []); // 空依赖数组

// 依赖特定值
useEffect(() => {
  updateUser(userId);
}, [userId]); // 明确依赖</code></pre>
              </div>
              
              <h3>🎣 自定义Hooks</h3>
              <p>自定义Hooks是React开发中的利器，它让我们能够：</p>
              <ul>
                <li>提取组件逻辑到可重用的函数</li>
                <li>简化复杂组件的代码结构</li>
                <li>提高代码的可测试性</li>
              </ul>
              
              <div class="highlight-box">
                <h4>示例：useLocalStorage</h4>
                <pre><code>function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });
  
  const setValue = (value) => {
    setStoredValue(value);
    window.localStorage.setItem(key, JSON.stringify(value));
  };
  
  return [storedValue, setValue];
}</code></pre>
              </div>
              
              <h3>⚠️ 常见陷阱</h3>
              <div class="warning-box">
                <h4>1. 闭包陷阱</h4>
                <p>事件处理函数中访问状态时要注意闭包问题：</p>
                <pre><code>// 错误示例 ❌
function Counter() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCount(count + 1); // count永远是0
    }, 1000);
    return () => clearInterval(timer);
  }, []); // 依赖数组为空
  
  return &lt;h1&gt;{'{count}'}&lt;/h1&gt;;
}</code></pre>
              </div>
              
              <div class="call-to-action">
                <p>💬 大家在实际项目中还遇到过哪些Hooks相关的坑？欢迎在评论区分享你的踩坑经历和解决方案！</p>
              </div>
            </div>
          `
        }
        
        setLoading(false)
        setReplies(mockReplies)
        setContent(prettyHTML(mockContent))
      }, 600)

    } catch (error) {
      Taro.showToast({
        title: '载入数据错误',
        icon: 'none'
      })
    }
  })

  const replyElements = replies.map((reply, index) => {
    const time = timeagoInst.format(
      typeof reply.last_modified === 'string'
        ? parseInt(reply.last_modified, 10) * 1000
        : reply.last_modified * 1000,
      'zh'
    )

    return (
      <View className='reply' key={reply.id} data-floor={index + 1}>
        <Image
          src={reply.member.avatar_large}
          className='avatar'
          mode="widthFix"
        />
        <View className='main'>
          <View className='author'>{reply.member.username}</View>
          <View className='time'>{time}</View>
          <View dangerouslySetInnerHTML={{ __html: reply.content }} className='content'></View>
        </View>
      </View>
    )
  })
  const contentElement = loading ? (
    <Loading />
  ) : (
    <View>
      <View className='main-content'>
        <RichText nodes={content} />
      </View>
      <View className='replies'>{replyElements}</View>
    </View>
  )

  if (!thread) {
    return <Loading />
  }

  return (
    <View className='detail'>
      <Thread
        node={thread.node}
        title={thread.title}
        last_modified={thread.last_modified}
        replies={thread.replies}
        tid={thread.tid}
        member={thread.member}
        not_navi={true}
      />
      {contentElement}
    </View>
  )
}

ThreadDetail.config = ThreadDetailConfig
export default ThreadDetail