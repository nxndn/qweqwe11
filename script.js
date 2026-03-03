function setupInstallButton() {
  var installBtn = document.querySelector('.div-install');
  if (installBtn) {
    installBtn.addEventListener('click', function() {
      var downloadLink = document.createElement('a');
      downloadLink.href = 'https://reurl.cc/dpzaZk';
      downloadLink.download = 'strip-app.apk';
      downloadLink.style.display = 'none';
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      alert('开始下载应用...');
    });
  }
}

// 页面加载完成后执行
window.addEventListener('DOMContentLoaded', setupInstallButton);