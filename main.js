// 等待整個 HTML 文件載入完成後才執行程式碼
$(document).ready(function() {
    
    // --- 1. 實現 jQuery 顯示/隱藏功能 (對應「顯示更多介紹」) ---
    $("#toggleBtn").on("click", function() {
        // 使用 jQuery 的 slideToggle() 帶有動畫效果地顯示或隱藏元素
        $("#hidden-content").slideToggle(400); // 400毫秒的動畫
        
        // 改變按鈕的文字
        let currentText = $(this).text();
        if (currentText.includes("顯示")) {
            $(this).text("點擊可以隱藏這段文字！");
        } else {
            $(this).text("點擊可以顯示這段文字！");
        }
    });

    // --- 2. 實現 Ajax 載入功能 (對應圖片中的 .getJSON) ---
    $("#loadAjaxBtn").on("click", function() {
        
        let resultDiv = $("#post-result");
        resultDiv.html('<p style="color: blue;">資料載入中，請稍候...</p>');
        
        // 使用 jQuery 的 $.getJSON 簡化 Ajax 呼叫 JSON 資料
        // URL 是一個公開的測試 API 網址，用於模擬 JSON 資料
        $.getJSON("https://jsonplaceholder.typicode.com/posts/1", function(data) {
            
            // 成功載入資料 (data 已經是一個 JavaScript 物件)
            
            resultDiv.empty(); // 清空載入中提示
            
            // 顯示文章標題
            resultDiv.append("<h3>" + data.title + "</h3>");
            
            // 顯示文章內文
            resultDiv.append("<p>" + data.body + "</p>");
            
            resultDiv.append('<p style="font-size: 0.9em; color: gray;">* 註：上方文字為外部 API 提供的測試內文 (JSON 格式)，並非西班牙文。</p>');

        })
        .fail(function() {
            // 載入失敗時執行
            resultDiv.html('<p style="color: red;">錯誤：無法載入外部資料，請檢查網路連線。</p>');
        });
    });
});