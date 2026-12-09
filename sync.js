const SYNC_API_URL = "https://script.google.com/macros/s/AKfycbzkkTI2e6QrEO-I6c6poSj44oH8wTnhyqNbSVbAQwL9U5RwgdOGY-kikuV2yCuA6u3e6w/exec";
const USER_PROFILE_ID = "minh_ielts_0702";
const DICT_CACHE_KEY = "ielts_65_translate_cache_v1";

const originalSetItem = localStorage.setItem;
let syncTimer = null;
let hasUnsyncedProgress = false;

// 1. Kéo đồng thời Tiến độ học (UserData) & Từ điển AI (Dict) từ Google Sheets về máy
async function pullAllFromCloud() {
  try {
    const res = await fetch(`${SYNC_API_URL}?id=${encodeURIComponent(USER_PROFILE_ID)}`);
    const result = await res.json();

    if (result.status === "ok") {
      // A. Giải mã object JSON của từng từ trong sheet Dict rồi gộp vào cache
      if (result.dict && typeof result.dict === "object") {
        const localDict = JSON.parse(localStorage.getItem(DICT_CACHE_KEY) || "{}");
        const parsedCloudDict = {};
        Object.keys(result.dict).forEach((k) => {
          const val = result.dict[k];
          if (typeof val === "string" && val.trim().startsWith("{")) {
            try { parsedCloudDict[k] = JSON.parse(val); } catch (e) {}
          } else if (val && typeof val === "object") {
            parsedCloudDict[k] = val;
          }
        });
        originalSetItem.call(localStorage, DICT_CACHE_KEY, JSON.stringify({ ...localDict, ...parsedCloudDict }));
      }

      // B. Chỉ cập nhật tiến độ nếu trên Sheet thực sự có dữ liệu (khác rỗng)
      if (result.progress && result.progress !== "{}") {
        const cloudProgress = JSON.parse(result.progress);
        Object.keys(cloudProgress).forEach((key) => {
          if (key === DICT_CACHE_KEY) return;
          if (cloudProgress[key] && localStorage.getItem(key) !== cloudProgress[key]) {
            originalSetItem.call(localStorage, key, cloudProgress[key]);
          }
        });
      }
      console.log("✅ Đồng bộ dữ liệu từ Google Sheets thành công!");
    }
  } catch (err) {
    console.error("Lỗi đồng bộ từ Google Sheets:", err);
  }
}

// 2. Đẩy tiến độ học tập lên sheet UserData
async function pushProgressToCloud(isBackground = false) {
  try {
    const progressData = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key === DICT_CACHE_KEY) continue;
      progressData[key] = localStorage.getItem(key);
    }

    await fetch(SYNC_API_URL, {
      method: "POST",
      keepalive: isBackground,
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        type: "progress",
        id: USER_PROFILE_ID,
        payload: JSON.stringify(progressData)
      })
    });
    console.log("☁️ Đã sao lưu tiến độ lên UserData!");
  } catch (err) {
    console.error("Lỗi sao lưu tiến độ:", err);
  }
}

// 3. Đẩy 1 từ mới dịch lên sheet Dict (được gọi trực tiếp từ core.js)
window.saveDictToCloud = function(keyword, translation) {
  const cleanKey = String(keyword).trim().toLowerCase();
  if (!cleanKey || !translation) return;

  fetch(SYNC_API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      type: "dict",
      key: cleanKey,
      value: typeof translation === "string" ? translation : JSON.stringify(translation)
    })
  }).catch((err) => console.error("Lỗi lưu từ điển lên Dict:", err));
};

// 4. Gom tiến độ 30 giây đẩy 1 lần (tránh spam vì core.js lưu mỗi 5 giây)
localStorage.setItem = function(key, value) {
  originalSetItem.apply(this, arguments);
  if (key === DICT_CACHE_KEY) return;

  hasUnsyncedProgress = true;
  if (!syncTimer) {
    syncTimer = setTimeout(() => {
      syncTimer = null;
      if (hasUnsyncedProgress) {
        hasUnsyncedProgress = false;
        pushProgressToCloud();
      }
    }, 30000);
  }
};

// Đẩy ngay lập tức khi chuyển tab hoặc đóng trình duyệt
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden" && hasUnsyncedProgress) {
    hasUnsyncedProgress = false;
    pushProgressToCloud(true);
  }
});

// Tự động kéo dữ liệu ngay khi mở bất kỳ trang nào
window.addEventListener("DOMContentLoaded", pullAllFromCloud);
