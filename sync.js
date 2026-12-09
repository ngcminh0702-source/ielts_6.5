const SYNC_API_URL = "https://script.google.com/macros/s/AKfycbzkkTI2e6QrEO-I6c6poSj44oH8wTnhyqNbSVbAQwL9U5RwgdOGY-kikuV2yCuA6u3e6w/exec";
const USER_PROFILE_ID = "minh_ielts_0702";
const DICT_CACHE_KEY = "ielts_65_translate_cache_v1";
let syncTimer = null;

// 1. Kéo đồng thời Tiến độ học (UserData) & Từ điển AI (Dict) từ Google Sheets về máy
async function pullAllFromCloud() {
  try {
    const res = await fetch(`${SYNC_API_URL}?id=${encodeURIComponent(USER_PROFILE_ID)}`);
    const result = await res.json();

    if (result.status === "ok") {
      let needReload = false;

      // A. Cập nhật từ điển AI vào bộ nhớ đệm (không cần reload trang)
      if (result.dict) {
        const localDict = JSON.parse(localStorage.getItem(DICT_CACHE_KEY) || "{}");
        const mergedDict = { ...localDict, ...result.dict };
        originalSetItem.call(localStorage, DICT_CACHE_KEY, JSON.stringify(mergedDict));
      }

      // B. Cập nhật tiến độ học tập
      if (result.progress) {
        const cloudProgress = JSON.parse(result.progress);
        Object.keys(cloudProgress).forEach(key => {
          if (key === DICT_CACHE_KEY) return; // Bỏ qua từ điển vì đã xử lý riêng ở trên
          if (localStorage.getItem(key) !== cloudProgress[key]) {
            originalSetItem.call(localStorage, key, cloudProgress[key]);
            needReload = true;
          }
        });
      }

      // Nếu phát hiện tiến độ mới từ thiết bị khác -> tự làm mới để hiển thị
      if (needReload) {
        console.log("🔄 Đã tải tiến độ mới từ Google Sheets!");
        location.reload();
      }
    }
  } catch (err) {
    console.error("Lỗi đồng bộ từ Google Sheets:", err);
  }
}

// 2. Đẩy tiến độ học tập lên sheet UserData (loại trừ từ điển để không bị quá 50.000 ký tự)
async function pushProgressToCloud() {
  try {
    const progressData = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key === DICT_CACHE_KEY) continue; // Không nhét từ điển vào ô UserData
      progressData[key] = localStorage.getItem(key);
    }

    await fetch(SYNC_API_URL, {
      method: "POST",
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

// 3. Hàm hỗ trợ lưu 1 từ mới dịch lên sheet Dict (dùng cho chức năng bôi đen dịch)
window.saveDictToCloud = function(keyword, translation) {
  const cleanKey = String(keyword).trim().toLowerCase();
  if (!cleanKey || !translation) return;

  const localDict = JSON.parse(localStorage.getItem(DICT_CACHE_KEY) || "{}");
  localDict[cleanKey] = translation;
  originalSetItem.call(localStorage, DICT_CACHE_KEY, JSON.stringify(localDict));

  fetch(SYNC_API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      type: "dict",
      key: cleanKey,
      value: typeof translation === "string" ? translation : JSON.stringify(translation)
    })
  }).catch(err => console.error("Lỗi lưu từ điển lên Dict:", err));
};

// 4. Hàm tra cứu từ đã dịch trong bộ nhớ đệm (trả về null nếu chưa từng dịch)
window.getDictFromCache = function(keyword) {
  const cleanKey = String(keyword).trim().toLowerCase();
  const localDict = JSON.parse(localStorage.getItem(DICT_CACHE_KEY) || "{}");
  return localDict[cleanKey] || null;
};

// 5. Tự động bắt sự kiện thay đổi tiến độ (Debounce 2 giây)
const originalSetItem = localStorage.setItem;
localStorage.setItem = function(key, value) {
  originalSetItem.apply(this, arguments);
  if (key === DICT_CACHE_KEY) return; // Từ điển có luồng lưu riêng

  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    pushProgressToCloud();
  }, 2000);
};

// Tự động kéo dữ liệu ngay khi mở bất kỳ trang nào
window.addEventListener("DOMContentLoaded", pullAllFromCloud);
