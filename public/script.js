/*
 * ----------------------------------------
 * 1. ヘッダーを読み込む処理
 * ----------------------------------------
 */
document.addEventListener('DOMContentLoaded', function() {
    const placeholder = document.getElementById('header-placeholder');
    if (!placeholder) return;

    fetch('_header.html')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.text();
        })
        .then(data => {
            // ★修正★
            // placeholder の中身(inner)ではなく、
            // placeholder自体(outer)をヘッダー内容で置き換える
            placeholder.outerHTML = data;
            
            // ★ヘッダー挿入後に、ハンバーガーの機能を追加★
            initializeHamburgerMenu();
        })
        .catch(error => {
            console.error('Error fetching header:', error);
            placeholder.innerHTML = '<p style="color:red;">ヘッダーの読み込みに失敗しました。</p>';
        });
});

/*
 * ----------------------------------------
 * 2. ハンバーガーメニューの初期化処理
 * (ヘッダーが読み込まれた後に呼び出す)
 * ----------------------------------------
 */
function initializeHamburgerMenu() {
    const btn = document.getElementById('hamburger-btn');
    const nav = document.getElementById('global-nav');

    // ボタンとナビが存在する場合のみ実行
    if (btn && nav) {
        btn.addEventListener('click', function() {
            // 'is-open' クラスを付けたり外したりする (トグル)
            btn.classList.toggle('is-open');
            nav.classList.toggle('is-open');
            
            // アクセシビリティ対応 (aria-expanded 属性を切り替える)
            const isOpen = nav.classList.contains('is-open');
            btn.setAttribute('aria-expanded', isOpen);
        });
    }
}
/*
 * ----------------------------------------
 * 3. スクロールアニメーションの制御
 * (画面に入ったら .is-visible クラスを付与する)
 * ----------------------------------------
 */
document.addEventListener("DOMContentLoaded", function() {
    // 監視対象の要素を取得（.animate-blockクラスがついている全ての要素）
    const targets = document.querySelectorAll('.animate-block');

    // 監視のオプション設定
    const options = {
        root: null, // ビューポート（画面）を基準にする
        rootMargin: "0px", // 画面の端っこぴったりで検知
        threshold: 0.2 // 要素の20%が見えたら発火（少し見えたら動かし始める）
    };

    // 監視API (Intersection Observer) のインスタンス作成
    const observer = new IntersectionObserver(doWhenIntersect, options);

    // それぞれの対象要素の監視を開始
    targets.forEach(target => {
        observer.observe(target);
    });

    /*
     * 交差（画面に入った/出た）した時に実行される関数
     */
    function doWhenIntersect(entries) {
        entries.forEach(entry => {
            // 画面に入った場合 (isIntersecting が true)
            if (entry.isIntersecting) {
                // クラスを付与してCSSアニメーションを開始
                entry.target.classList.add('is-visible');
                
                // 一度表示したら監視をやめる（パフォーマンスのため。何度でも動かしたい場合はこの行を削除）
                observer.unobserve(entry.target);
            }
        });
    }
});