// 草野球公園3番地 - 終了項目非表示スクリプト
// fold3.gif（終了）を含む行を非表示にする

function hideEndedItems() {
  // fold3.gif画像を含む全ての行を取得して非表示にする
  const images = document.querySelectorAll('img[src*="fold3.gif"]');

  images.forEach(img => {
    // 画像の親のtr要素を取得
    const row = img.closest('tr');
    if (row) {
      row.style.display = 'none';
    }
  });

  console.log(`[草野球公園3番地拡張] ${images.length}件の終了項目を非表示にしました`);
}

// ページ読み込み完了時に実行
hideEndedItems();

// フレーム内のコンテンツにも対応するため、MutationObserverで監視
const observer = new MutationObserver((mutations) => {
  hideEndedItems();
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});
