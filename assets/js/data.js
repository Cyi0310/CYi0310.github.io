// ============================================
// Data.js - 資料設定檔
// 包含：UI 翻譯、專案資料、文章資料、多語系
// ============================================

// 1. UI 靜態文字翻譯
export const uiTranslations = {
    'zh-TW': {
        nav_about: "關於我",
        nav_projects: "專案",
        nav_blog: "文章",
        role: "Unity 開發者 / 遊戲程式設計師",
        about_text: `你好！我是一名喜愛遊戲開發的工程師。擅長使用 <strong>Unity</strong> 與 <strong>C#</strong>，目前已在台灣累積四年左右的相關經驗。<br><br>除了平時的工作之外我也對<strong>閱讀技術書籍</strong>、<strong>撰寫心得筆記</strong>有濃厚興趣，我很享受學習的過程，也持續尋找精進技能的方法。<br><br>同時我也很喜歡與人交流<strong>遊戲玩法</strong>、<strong>程式技巧</strong>等內容，希望透過作品和更多人交流與成長！`,
        btn_view_project: "查看專案",
        btn_read_article: "閱讀文章",
        btn_download: "下載"
    },
    'en-US': {
        nav_about: "About Me",
        nav_projects: "Projects",
        nav_blog: "Blog",
        role: "Unity Developer / Game Programmer",
        about_text: `Hello! I am an engineer passionate about game development, specializing in <strong>Unity</strong> and <strong>C#</strong>. I have accumulated about 4 years of relevant experience in Taiwan.<br><br>Beyond my daily work, I have a strong interest in <strong>reading technical books</strong> and <strong>writing study notes</strong>. I enjoy the learning process and constantly seek ways to improve my skills.<br><br>I also love exchanging ideas about <strong>gameplay mechanics</strong> and <strong>programming techniques</strong>. I hope to connect and grow with more people through my work!`,
        btn_view_project: "View Project",
        btn_read_article: "Read Article",
        btn_download: "Download"
    },
    'ja-JP': {
        nav_about: "私について",
        nav_projects: "ポートフォリオ",
        nav_blog: "ブログ",
        role: "Unity 開発者 / ゲームプログラマー",
        about_text: `こんにちは！ゲーム開発が大好きなエンジニアです。<strong>Unity</strong> と <strong>C#</strong> を得意とし、台湾で約4年間の実務経験を積んできました。<br><br>普段の仕事以外にも、<strong>技術書の読書</strong>や<strong>学習ノートの執筆</strong>に強い関心を持っています。学ぶ過程を楽しみ、常にスキルを磨く方法を探求しています。<br><br>また、<strong>ゲームの遊び方</strong>や<strong>プログラミング技術</strong>について交流することも大好きです。作品を通じて、より多くの人と交流し、共に成長できることを願っています！`,
        btn_view_project: "プロジェクトを見る",
        btn_read_article: "記事を読む",
        btn_download: "ダウンロード"
    }
};

// 2. 作品集資料
export const projects = [
    {
        title: {
            'zh-TW': "Atlas Repeat Checker",
            'en-US': "Atlas Repeat Checker",
            'ja-JP': "Atlas Repeat Checker"
        },
        desc: {
            'zh-TW': "Unity 編輯器工具，透過分析圖集(Sprite Atlas)內部的圖片(Sprite/Texture)，並檢測是否有重複的圖集關聯著相同的圖片。",
            'en-US': "A Unity Editor tool that analyzes images (Sprite/Texture) within Sprite Atlases to detect if duplicate atlases are referencing the same images.",
            'ja-JP': "Sprite Atlas内の画像を分析し、重複したアトラスが同じ画像を参照していないか検出するUnityエディタ拡張ツール。"
        },
        tags: ["Tool", "C#", "Unity", "Analyzes"],
        image: "assets/images/Blogs_AtlasRepeatChecker.gif",
        date: "Jun 20, 2025 ~",
        download: "",
        link: "https://github.com/Cyi0310/AtlasRepeatChecker"
    },
    {
        title: {
            'zh-TW': "Animator Parameter",
            'en-US': "Animator Parameter",
            'ja-JP': "Animator Parameter"
        },
        desc: {
            'zh-TW': "在Unity的專案環境下，使用指定的Attribute，能取得Animator內部的Parameter功能。",
            'en-US': "Access Animator Parameters within Unity projects using specified Attributes.",
            'ja-JP': "指定されたAttributeを使用して、Unityプロジェクト内のAnimatorパラメータにアクセスする機能。"
        },
        tags: ["Tool", "C#", "Unity", "Attribute"],
        image: "assets/images/Blogs_AnimatorParameter.gif",
        date: "Apr 13, 2025 ~",
        download: "",
        link: "https://github.com/Cyi0310/Animator-Parameter"
    },
    {
        title: {
            'zh-TW': "Moerusa",
            'en-US': "Moerusa",
            'ja-JP': "Moerusa"
        },
        desc: {
            'zh-TW': "Moerusa是一款ARPG的劇情動作遊戲，以2.5D第三人稱為視角，並主打美式卡通風格而打造的遊戲。\n是我在大學期間與四位 2、3D美術同學 一同製作的大學最後的波紋(專題)",
            'en-US': "Moerusa is a story-driven ARPG action game with a 2.5D third-person perspective, featuring an American cartoon art style.\nMy university capstone project, developed together with four classmates specializing in 2D and 3D art.",
            'ja-JP': "Moerusaは、2.5Dの三人称視点を採用し、アメリカンカートゥーンスタイルを特徴とするストーリー主導型のARPGアクションゲームです。\n大学生活最後の集大成として、2D・3Dアートの同級生4人と一緒に作り上げた卒業制作です。"
        },
        tags: ["大學專案", "C#", "Unity"],
        image: "https://img.youtube.com/vi/ic1C4ENIRlE/sddefault.jpg",
        videoId: "ic1C4ENIRlE",
        date: "May 22, 2022",
        download: "https://drive.google.com/drive/folders/1gzCll_0_Yb-rdqGcTrkWmgQbDdd_FoLC?usp=sharing",
        link: "https://www.youtube.com/watch?v=GklFfVLfeUk"
    },
    {
        title: {
            'zh-TW': "磁力卡爾",
            'en-US': "磁力卡爾",
            'ja-JP': "磁力卡爾"
        },
        desc: {
            'zh-TW': "玩家本身是一個磁鐵，要藉由切換本身極性來反彈敵人的攻擊，一旦防禦失誤玩家就會遭受傷害，攻防戰途中會有特殊道具出現，將其吸起就會給予回復。\n第一次參加GameJam的作品就遇到了COVID-19 (QAQ)，是與其他五位成員一起製作的作品。",
            'en-US': "You play as a magnet! Switch your polarity to bounce back enemy attacks, but if you mess up your defense, you take damage. Special items show up during the fight, and if you pull one in, you get healed.\nThis was our first Game Jam, and we ran into COVID-19 (QAQ). We made it together with five other teammates.",
            'ja-JP': "プレイヤーは磁石！極性を切り替えて、敵の攻撃を跳ね返そう。ガードに失敗するとダメージを受けちゃうよ。バトル中にはスペシャルアイテムが出てくるので、吸い寄せると回復できる！\n初めてのゲームジャムなのに、COVID-19に当たってしまった（QAQ）。仲間5人と一緒に作った作品です。"
        },
        tags: ["Global GameJam", "C#", "Unity"],
        image: "assets/images/Karl.png",
        date: "Jan 21 ~ Jan 23, 2022",
        download: "https://drive.google.com/file/d/1CuKxZ2j-QKfAJkAGVoXTyjWtVHjccm45/view",
        link: "https://youtu.be/VuHr2w_vSWo?si=jSyfXXeDAdZG0jet"
    },
    {
        title: {
            'zh-TW': "Abyss深淵旅人",
            'en-US': "Abyss",
            'ja-JP': "Abyss"
        },
        desc: {
            'zh-TW': "是我和兩位2D美術的同學在大學期間製作的第一款遊戲！",
            'en-US': "This is the first game I made in college with two 2D artist classmates!",
            'ja-JP': "大学時代に、2D美術担当の同級生2人と一緒に作った、初めてのゲームです！"
        },
        tags: ["C#", "Unity"],
        image: "assets/images/Abyss.png",
        date: "Mar, 2020 ~ Jun, 2020",
        download: "https://drive.google.com/drive/folders/1W7ZzPT9kxFKSASfGxyABnAyLj75403vB?usp=sharing",
        link: "https://youtu.be/-kCuoCW7mFw?si=oDKcViBxEC0EyCBU"
    },
    // 其他專案 (YouTube 播放清單)，請固定放在最後一個，新專案加在它前面
    {
        title: {
            'zh-TW': "其他專案...",
            'en-US': "Other Projects...",
            'ja-JP': "その他のプロジェクト..."
        },
        desc: {
            'zh-TW': "這邊放置了目前為止的專案以及練習作品，可至YouTube的播放清單觀看。",
            'en-US': "Here are my projects and practice works so far. You can watch them in my YouTube playlist.",
            'ja-JP': "これまでのプロジェクトや練習作品をまとめています。YouTubeの再生リストからご覧いただけます。"
        },
        tags: ["YouTube Playlist"],
        image: "assets/images/MoreProjects.png",
        date: "",
        download: "",
        link: "https://youtube.com/playlist?list=PLFWEdosP3SXA&si=8V446ynRd78sboiV"
    }
];

// 3. 文章資料
export const blogs = [
    {
        title: {
            'zh-TW': "TGDF｜遊戲軟體工程師生存守則｜筆記&心得整理",
            'en-US': "TGDF｜遊戲軟體工程師生存守則｜筆記&心得整理",
            'ja-JP': "TGDF｜遊戲軟體工程師生存守則｜筆記&心得整理",
        },
        desc: {
            'zh-TW': "「遊戲軟體工程師生存守則」的三大核心：Coding Skill、Knowledge、Direction。這三個方向...",
            'en-US': "「遊戲軟體工程師生存守則」的三大核心：Coding Skill、Knowledge、Direction。這三個方向...",
            'ja-JP': "「遊戲軟體工程師生存守則」的三大核心：Coding Skill、Knowledge、Direction。這三個方向...",
        },
        tags: ["TGDF", "軟體工程師", "筆記&心得整理"],
        date: "Apr 9, 2025",
        link: "https://medium.com/@cpa11225637/tgdf-%E9%81%8A%E6%88%B2%E8%BB%9F%E9%AB%94%E5%B7%A5%E7%A8%8B%E5%B8%AB%E7%94%9F%E5%AD%98%E5%AE%88%E5%89%87-%E7%AD%86%E8%A8%98-%E5%BF%83%E5%BE%97%E6%95%B4%E7%90%86-fa556f448185"
    },
    {
        title: {
            'zh-TW': "TGDF｜別太敏捷遊戲開發｜筆記&心得整理",
            'en-US': "TGDF｜別太敏捷遊戲開發｜筆記&心得整理",
            'ja-JP': "TGDF｜別太敏捷遊戲開發｜筆記&心得整理",
        },
        desc: {
            'zh-TW': "開發遊戲 90% 都是人與人的互動，唯有真正的文化，才能影響人與人的互動， 最後提升...",
            'en-US': "開發遊戲 90% 都是人與人的互動，唯有真正的文化，才能影響人與人的互動， 最後提升...",
            'ja-JP': "開發遊戲 90% 都是人與人的互動，唯有真正的文化，才能影響人與人的互動， 最後提升...",
        },
        tags: ["TGDF", "敏捷開發", "筆記&心得整理"],
        date: "Mar 23, 2025",
        link: "https://medium.com/@cpa11225637/tgdf-%E5%88%A5%E5%A4%AA%E6%95%8F%E6%8D%B7%E9%81%8A%E6%88%B2%E9%96%8B%E7%99%BC-%E7%AD%86%E8%A8%98-%E5%BF%83%E5%BE%97%E6%95%B4%E7%90%86-4b793e4c4e5a"
    },
    {
        title: {
            'zh-TW': "TGDF｜以小博大：談小型技術團隊的建構｜筆記&心得整理",
            'en-US': "TGDF｜以小博大：談小型技術團隊的建構｜筆記&心得整理",
            'ja-JP': "TGDF｜以小博大：談小型技術團隊的建構｜筆記&心得整理",
        },
        desc: {
            'zh-TW': "開發階段，迭代的是介面，當介面決定完後，就可以進入量產期。介面決定了，即使...",
            'en-US': "開發階段，迭代的是介面，當介面決定完後，就可以進入量產期。介面決定了，即使...",
            'ja-JP': "開發階段，迭代的是介面，當介面決定完後，就可以進入量產期。介面決定了，即使...",
        },
        tags: ["TGDF", "製成規劃", "筆記&心得整理"],
        date: "Mar 15, 2025",
        link: "https://medium.com/@cpa11225637/tgdf-%E4%BB%A5%E5%B0%8F%E5%8D%9A%E5%A4%A7-%E8%AB%87%E5%B0%8F%E5%9E%8B%E6%8A%80%E8%A1%93%E5%9C%98%E9%9A%8A%E7%9A%84%E5%BB%BA%E6%A7%8B%E8%88%87%E5%8F%AF%E8%BF%AD%E4%BB%A3%E7%9A%84%E9%96%8B%E7%99%BC%E6%9E%B6%E6%A7%8B-%E7%AD%86%E8%A8%98-%E5%BF%83%E5%BE%97%E6%95%B4%E7%90%86-c89886ffece5"
    },
    {
        title: {
            'zh-TW': "不是資工畢業，也能當遊戲工程師嗎！｜心得分享",
            'en-US': "不是資工畢業，也能當遊戲工程師嗎！｜心得分享",
            'ja-JP': "不是資工畢業，也能當遊戲工程師嗎！｜心得分享",
        },
        desc: {
            'zh-TW': "「開發」的話，製作初期會收到一份企劃書，裡面包含各種功能需求。在這個階段...",
            'en-US': "「開發」的話，製作初期會收到一份企劃書，裡面包含各種功能需求。在這個階段...",
            'ja-JP': "「開發」的話，製作初期會收到一份企劃書，裡面包含各種功能需求。在這個階段...",
        },
        tags: ["心得分享"],
        date: "Jul 15, 2023",
        link: "https://medium.com/@cpa11225637/%E4%B8%8D%E6%98%AF%E8%B3%87%E5%B7%A5%E7%95%A2%E6%A5%AD-%E4%B9%9F%E8%83%BD%E7%95%B6%E9%81%8A%E6%88%B2%E5%B7%A5%E7%A8%8B%E5%B8%AB%E5%97%8E-%E5%BF%83%E5%BE%97%E5%88%86%E4%BA%AB-d4d192e8262f"
    }
];