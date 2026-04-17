function updateTime() {
  document.getElementById('epoch-time').textContent = Date.now();
}

updateTime();
setInterval(updateTime, 1000);