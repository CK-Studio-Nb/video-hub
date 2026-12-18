// 后台密码校验配置（仅存哈希，不存明文）
// 校验算法：SHA256(salt + 明文密码)
window.ADMIN_AUTH = {
  salt: "06f4ed8af6d14d08",
  hash: "ab1d20fe684698aecdebdbeaf75e0c72164ee1db10d97680c8ed486e895ebd58"
};
window.REPO_INFO = {
  owner: "CK-Studio-Nb",
  repo: "video-hub",
  branch: "main",
  dataFile: "videos.json"
};
