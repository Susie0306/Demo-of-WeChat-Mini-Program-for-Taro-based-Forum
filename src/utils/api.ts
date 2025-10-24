// API工具模块
const API_BASE_URL = 'https://api.example.com'; // 请替换为实际的API地址

export default {
  // 获取最新话题
  getLastestTopic(): string {
    return `${API_BASE_URL}/topics/latest`;
  },
  
  // 获取话题详情
  getTopicDetail(id: string): string {
    return `${API_BASE_URL}/topics/${id}`;
  },
  
  // 获取用户信息
  getUserInfo(userId: string): string {
    return `${API_BASE_URL}/users/${userId}`;
  }
};