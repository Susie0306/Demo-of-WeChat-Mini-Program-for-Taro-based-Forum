// 时间格式化工具
export const timeagoInst = {
  format(timestamp: number, lang: string = 'zh'): string {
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
};

export default timeagoInst;