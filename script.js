const translations = {
    ko: {
        tab_all: "전체", tab_food: "음식", tab_cafe: "카페", tab_drive: "드라이브",
        tab_stay: "숙소", tab_tea: "찻집", tab_book: "북카페", tab_bar: "바",
        col_name: "목록 이름", col_locations: "주요 장소", col_creator: "지도 작성자",
        col_count: "장소 갯수", col_features: "특징", col_app: "지도 앱", col_followers: "팔로워 수",
        subtitle: "엄선된 테마별 장소 모음",
        search_placeholder: "장소, 카테고리 검색...",
        no_data: "검색 결과가 없습니다."
    },
    en: {
        tab_all: "All", tab_food: "Food", tab_cafe: "Cafe", tab_drive: "Drive",
        tab_stay: "Stay", tab_tea: "Tea House", tab_book: "Book Cafe", tab_bar: "Bar",
        col_name: "List Name", col_locations: "Main Locations", col_creator: "Creator",
        col_count: "Places", col_features: "Features", col_app: "Map App", col_followers: "Followers",
        subtitle: "Curated Themed Places",
        search_placeholder: "Search places...",
        no_data: "No results found."
    },
    jp: {
        tab_all: "すべて", tab_food: "グルメ", tab_cafe: "カフェ", tab_drive: "ドライブ",
        tab_stay: "宿泊", tab_tea: "喫茶店", tab_book: "ブックカフェ", tab_bar: "バー",
        col_name: "リスト名", col_locations: "主要場所", col_creator: "作成者",
        col_count: "場所数", col_features: "特徴", col_app: "アプリ", col_followers: "フォロワー",
        subtitle: "厳選されたテーマ別スポット",
        search_placeholder: "場所、カテゴリを検索...",
        no_data: "検索結果がありません。"
    },
    cn: {
        tab_all: "全部", tab_food: "美食", tab_cafe: "咖啡厅", tab_drive: "兜风",
        tab_stay: "住宿", tab_tea: "茶馆", tab_book: "书店咖啡", tab_bar: "酒吧",
        col_name: "列表名称", col_locations: "主要场所", col_creator: "创建者",
        col_count: "场所数量", col_features: "特征", col_app: "应用", col_followers: "关注者",
        subtitle: "精选主题场所",
        search_placeholder: "搜索场所...",
        no_data: "未找到结果。"
    }
};

const data = [
    {
        id: 1,
        name: { ko: "서울의 숨은 노포 맛집", en: "Seoul's Hidden Old Restaurants", jp: "ソウルの隠れ老舗グルメ", cn: "首尔隐秘老店美食" },
        mainLocations: { ko: "을지로, 종로, 동대문", en: "Euljiro, Jongno, Dongdaemun", jp: "乙支路 (ウルチロ), 鍾路 (チョンノ)", cn: "乙支路, 钟路" },
        creator: "맛따라길따라",
        count: 42,
        features: { ko: "40년 전통 이상의 진짜 맛집들만 모았습니다.", en: "Authentic restaurants with over 40 years of tradition.", jp: "40年以上の伝統を持つ本物のグルメ店。", cn: "汇集了40年以上传统的正宗美食店。" },
        app: "Naver",
        followers: "12.5k",
        category: "food"
    },
    {
        id: 2,
        name: { ko: "제주도 오션뷰 카페 모음", en: "Jeju Ocean View Cafes", jp: "済州島オーシャンビューカフェ", cn: "济州岛海景咖啡厅" },
        mainLocations: { ko: "애월, 함덕, 중문", en: "Aewol, Hamdeok, Jungmun", jp: "涯月 (エウォル), 咸徳 (ハムドク)", cn: "涯月, 咸徳" },
        creator: "제주살이1년차",
        count: 15,
        features: { ko: "바다가 바로 보이는 통유리 카페.", en: "Floor-to-ceiling window cafes facing the sea.", jp: "海がすぐ見える全面ガラス張りのカフェ。", cn: "直面大海的落地窗咖啡厅。" },
        app: "Kakao",
        followers: "8.2k",
        category: "cafe"
    },
    {
        id: 3,
        name: { ko: "주말 드라이브 코스", en: "Weekend Drive Courses", jp: "週末ドライブコース", cn: "周末兜风路线" },
        mainLocations: { ko: "양평, 가평, 남양주", en: "Yangpyeong, Gapyeong", jp: "楊平 (ヤンピョン), 加平 (カピョン)", cn: "杨平, 加平" },
        creator: "운전해듀오",
        count: 23,
        features: { ko: "서울 근교 1시간 이내. 주차 편한 곳.", en: "Within 1 hour from Seoul. Easy parking.", jp: "ソウル近郊1時間以内。駐車が楽な場所。", cn: "首尔近郊1小时以内，停车方便。" },
        app: "Naver",
        followers: "25k",
        category: "drive"
    },
    {
        id: 4,
        name: { ko: "강릉 감성 숙소 리스트", en: "Gangneung Aesthetic Stays", jp: "江陵 (カンヌン) 感性宿リスト", cn: "江陵感性住宿清单" },
        mainLocations: { ko: "강릉시내, 경포대", en: "Gangneung City, Gyeongpo", jp: "江陵市内, 鏡浦台 (キョンポデ)", cn: "江陵市内, 镜浦台" },
        creator: "스테이폴리오",
        count: 8,
        features: { ko: "디자인이 예쁜 독채 펜션.", en: "Beautifully designed private pensions.", jp: "デザインが綺麗な一軒家ペンション。", cn: "设计漂亮的独栋膳宿公寓。" },
        app: "Kakao",
        followers: "5.1k",
        category: "accommodation"
    },
    {
        id: 5,
        name: { ko: "조용한 찻집 & 티룸", en: "Quiet Tea Houses", jp: "静かな喫茶店＆ティールーム", cn: "安静茶馆 & 茶室" },
        mainLocations: { ko: "북촌, 서촌, 인사동", en: "Bukchon, Seochon", jp: "北村 (プッチョン), 西村 (ソチョン)", cn: "北村, 西村" },
        creator: "티소믈리에",
        count: 12,
        features: { ko: "직접 우려주는 잎차와 다과.", en: "Hand-brewed leaf tea and refreshments.", jp: "直接淹れてくれる葉茶と茶菓子。", cn: "直接冲泡的叶茶和茶点。" },
        app: "Google",
        followers: "3.4k",
        category: "teahouse"
    },
    {
        id: 6,
        name: { ko: "책 읽기 좋은 북카페", en: "Book Cafes for Reading", jp: "読書に良いブックカフェ", cn: "适合读书的书店咖啡" },
        mainLocations: { ko: "합정, 망원, 파주", en: "Hapjeong, Mangwon", jp: "合井 (ハプチョン), 望遠 (マンウォン)", cn: "合井, 望远" },
        creator: "독서광",
        count: 18,
        features: { ko: "콘센트 많고 조명 좋은 곳.", en: "Good lighting and plenty of outlets.", jp: "コンセントが多く照明が良い場所。", cn: "插座多且光线好的地方。" },
        app: "Naver",
        followers: "9.8k",
        category: "bookcafe"
    },
    {
        id: 7,
        name: { ko: "을지로 힙한 와인바", en: "Hip Wine Bars in Euljiro", jp: "乙支路 (ウルチロ) ヒップなワインバー", cn: "乙支路时髦红酒吧" },
        mainLocations: { ko: "을지로3가, 충무로", en: "Euljiro 3-ga", jp: "乙支路3街", cn: "乙支路3街" },
        creator: "힙지로탐험대",
        count: 27,
        features: { ko: "간판 없는 숨은 바.", en: "Hidden bars without signs.", jp: "看板のない隠れ家バー。", cn: "没有招牌的隐蔽酒吧。" },
        app: "Kakao",
        followers: "15k",
        category: "bar"
    },
    {
        id: 8,
        name: { ko: "전국 빵지순례 지도", en: "National Bakery Tour Map", jp: "全国パン巡礼地図", cn: "全国面包巡礼地图" },
        mainLocations: { ko: "대전, 부산, 광주", en: "Daejeon, Busan", jp: "大田 (テジョン), 釜山 (プサン)", cn: "大田, 釜山" },
        creator: "빵순이",
        count: 55,
        features: { ko: "지역별 대표 빵집 총정리.", en: "Summary of representative bakeries by region.", jp: "地域別代表パン屋総整理。", cn: "各地区代表面包店汇总。" },
        app: "Naver",
        followers: "42k",
        category: "food"
    },
    {
        id: 9,
        name: { ko: "숲속 힐링 카페", en: "Forest Healing Cafes", jp: "森の中のヒーリングカフェ", cn: "森林治愈咖啡厅" },
        mainLocations: { ko: "용인, 과천, 의왕", en: "Yongin, Gwacheon", jp: "龍仁 (ヨンイン), 果川 (カチョン)", cn: "龙仁, 果川" },
        creator: "피톤치드",
        count: 14,
        features: { ko: "도심을 벗어나 숲 속에 있는 곳.", en: "Located in the forest, away from the city.", jp: "都心を離れて森の中にある場所。", cn: "远离市中心，位于森林中的地方。" },
        app: "Google",
        followers: "6.7k",
        category: "cafe"
    },
    {
        id: 10,
        name: { ko: "야경 드라이브 코스", en: "Night View Drive Courses", jp: "夜景ドライブコース", cn: "夜景兜风路线" },
        mainLocations: { ko: "북악스카이웨이, 남산", en: "Bukak Skyway", jp: "北岳スカイウェイ", cn: "北岳空中路" },
        creator: "밤마실",
        count: 11,
        features: { ko: "서울 야경이 한눈에 보이는 코스.", en: "Courses with a panoramic view of Seoul at night.", jp: "ソウルの夜景が一目で見えるコース。", cn: "首尔夜景一览无余的路线。" },
        app: "Kakao",
        followers: "18k",
        category: "drive"
    }
];

const listContainer = document.getElementById('placesList');
const tabs = document.querySelectorAll('.tab-btn');
const langSelect = document.getElementById('langSelect');
const searchInput = document.getElementById('searchInput');

let currentLang = 'ko';
let currentCategory = 'all';
let searchQuery = '';

function updateLanguage(lang) {
    currentLang = lang;

    // Update Static Text
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    document.getElementById('pageSubtitle').textContent = translations[lang]['subtitle'];
    document.getElementById('searchInput').placeholder = translations[lang]['search_placeholder'];

    // Re-render list
    renderList();
}

function renderList() {
    listContainer.innerHTML = '';

    // Filter by Category
    let filtered = currentCategory === 'all'
        ? data
        : data.filter(item => item.category === currentCategory);

    // Filter by Search Query
    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter(item => {
            const name = item.name[currentLang].toLowerCase();
            const location = item.mainLocations[currentLang].toLowerCase();
            const features = item.features[currentLang].toLowerCase();
            return name.includes(query) || location.includes(query) || features.includes(query);
        });
    }

    if (filtered.length === 0) {
        listContainer.innerHTML = `
            <div class="table-row" style="justify-content: center; padding: 3rem; color: var(--text-dim);">
                ${translations[currentLang]['no_data']}
            </div>
        `;
        return;
    }

    filtered.forEach(item => {
        const appClass = item.app === 'Naver' ? 'app-naver' : item.app === 'Kakao' ? 'app-kakao' : 'app-google';

        const row = document.createElement('div');
        row.className = 'table-row';
        row.innerHTML = `
            <div class="col name">
                ${item.name[currentLang]}
                <div class="mobile-meta">
                    <span><i class="fas fa-map-marker-alt"></i> ${item.mainLocations[currentLang]}</span>
                </div>
            </div>
            <div class="col locations">${item.mainLocations[currentLang]}</div>
            <div class="col creator">${item.creator}</div>
            <div class="col count"><span class="count-badge">${item.count}</span></div>
            <div class="col features">${item.features[currentLang]}</div>
            <div class="col app">
                <div class="app-icon ${appClass}"></div>
                ${item.app}
            </div>
            <div class="col followers">${item.followers}</div>
        `;
        listContainer.appendChild(row);
    });
}

// Event Listeners
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        currentCategory = tab.dataset.category;
        renderList();
    });
});

langSelect.addEventListener('change', (e) => {
    updateLanguage(e.target.value);
});

searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderList();
});

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    renderList();
});
