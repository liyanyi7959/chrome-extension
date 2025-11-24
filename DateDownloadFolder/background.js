// 监听下载开始事件
chrome.downloads.onDeterminingFilename.addListener((downloadItem, suggestFilenameCallback) => {
  try {
    // 获取当前日期并格式化为YYYYMMDD格式
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const dateFolder = `${year}${month}${day}`;
    
    // Chrome扩展会自动在默认下载目录下创建指定的子文件夹
    // 我们只需要提供相对路径即可
    const newFilename = `${dateFolder}\\${downloadItem.filename}`;
    
    console.log(`将下载文件保存到: ${newFilename}`);
    
    // 调用回调函数，修改下载路径
    suggestFilenameCallback({ filename: newFilename });
  } catch (error) {
    console.error('处理下载文件路径时出错:', error);
    // 如果出错，使用原始文件名
    suggestFilenameCallback({ filename: downloadItem.filename });
  }
});

// 扩展安装时的初始化
chrome.runtime.onInstalled.addListener(() => {
  console.log('日期下载文件夹扩展已安装');
});

// 监听下载完成事件，用于调试
chrome.downloads.onChanged.addListener((downloadDelta) => {
  if (downloadDelta.state && downloadDelta.state.current === 'complete') {
    chrome.downloads.search({ id: downloadDelta.id }, (downloads) => {
      if (downloads && downloads.length > 0) {
        console.log(`文件下载完成: ${downloads[0].filename}`);
      }
    });
  }
});