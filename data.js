/* ============================================================
 * horseWin レースデータ
 * ------------------------------------------------------------
 * このファイルを編集して git push すると、スマホ側にも反映されます。
 *
 * ▼ 各馬の factors は 0〜100 で入力（大きいほど高評価）
 *   form  : 近走成績       speed : スピード指数
 *   course: コース適性     dist  : 距離適性
 *   going : 馬場適性       jockey: 騎手
 *   train : 調教
 *
 * ▼ postTime は日本時間 (JST)。発走45分前になると
 *   ダッシュボードが自動で「パドックモード」に切り替わります。
 * ============================================================ */
window.RACE_DATA = {
  updated: "2026-07-08",
  races: [
    {
      id: "20260712-fukushima-11",
      name: "七夕賞 (GIII)",
      venue: "福島",
      raceNo: 11,
      date: "2026-07-12",
      postTime: "15:45",
      course: "芝2000m・右",
      going: "良（想定）",
      note: "※サンプルデータ（馬名・騎手名は架空）",
      horses: [
        { num: 1,  name: "シルクファンタジア",   jockey: "佐藤",  weight: 54, odds: 12.4,
          factors: { form: 68, speed: 72, course: 74, dist: 76, going: 70, jockey: 66, train: 71 } },
        { num: 2,  name: "テンペストロード",     jockey: "鈴木",  weight: 57, odds: 4.2,
          factors: { form: 84, speed: 86, course: 72, dist: 80, going: 74, jockey: 82, train: 78 } },
        { num: 3,  name: "ハヤテノゴトク",       jockey: "高橋",  weight: 56, odds: 6.8,
          factors: { form: 78, speed: 81, course: 68, dist: 74, going: 79, jockey: 75, train: 83 } },
        { num: 4,  name: "ミッドナイトオペラ",   jockey: "田中",  weight: 55, odds: 18.9,
          factors: { form: 62, speed: 70, course: 71, dist: 69, going: 66, jockey: 72, train: 68 } },
        { num: 5,  name: "サクラハーモニー",     jockey: "伊藤",  weight: 54, odds: 9.5,
          factors: { form: 74, speed: 73, course: 80, dist: 77, going: 72, jockey: 70, train: 74 } },
        { num: 6,  name: "ゴールドラプソディ",   jockey: "渡辺",  weight: 57.5, odds: 3.1,
          factors: { form: 88, speed: 85, course: 76, dist: 82, going: 78, jockey: 85, train: 80 } },
        { num: 7,  name: "ナツノシズク",         jockey: "山本",  weight: 53, odds: 24.7,
          factors: { form: 58, speed: 66, course: 70, dist: 72, going: 74, jockey: 64, train: 70 } },
        { num: 8,  name: "ヴェルデクレシェンド", jockey: "中村",  weight: 56, odds: 7.7,
          factors: { form: 76, speed: 79, course: 73, dist: 75, going: 71, jockey: 78, train: 76 } },
        { num: 9,  name: "アカツキボシ",         jockey: "小林",  weight: 55, odds: 15.2,
          factors: { form: 66, speed: 71, course: 69, dist: 73, going: 75, jockey: 68, train: 72 } },
        { num: 10, name: "ホシフルヨルニ",       jockey: "加藤",  weight: 54, odds: 31.0,
          factors: { form: 55, speed: 63, course: 66, dist: 68, going: 69, jockey: 62, train: 65 } },
        { num: 11, name: "カゼノメロディ",       jockey: "吉田",  weight: 56, odds: 5.9,
          factors: { form: 80, speed: 77, course: 78, dist: 79, going: 76, jockey: 74, train: 79 } },
        { num: 12, name: "ダイヤモンドダスト",   jockey: "山田",  weight: 55, odds: 11.3,
          factors: { form: 70, speed: 75, course: 72, dist: 70, going: 68, jockey: 76, train: 73 } }
      ]
    },
    {
      id: "20260712-kokura-11",
      name: "プロキオンS (GIII)",
      venue: "小倉",
      raceNo: 11,
      date: "2026-07-12",
      postTime: "15:35",
      course: "ダート1700m・右",
      going: "稍重（想定）",
      note: "※サンプルデータ（馬名・騎手名は架空）",
      horses: [
        { num: 1,  name: "ゴールドシャリオ",   jockey: "松本",  weight: 57, odds: 3.8,
          factors: { form: 85, speed: 83, course: 75, dist: 81, going: 80, jockey: 79, train: 77 } },
        { num: 2,  name: "デザートストーム",   jockey: "井上",  weight: 56, odds: 5.5,
          factors: { form: 79, speed: 84, course: 71, dist: 76, going: 82, jockey: 74, train: 80 } },
        { num: 3,  name: "ネオンサンダー",     jockey: "木村",  weight: 54, odds: 14.6,
          factors: { form: 65, speed: 72, course: 68, dist: 70, going: 71, jockey: 69, train: 72 } },
        { num: 4,  name: "ブレイブメテオ",     jockey: "林",    weight: 55, odds: 8.2,
          factors: { form: 74, speed: 78, course: 73, dist: 74, going: 75, jockey: 72, train: 75 } },
        { num: 5,  name: "キングオブダスト",   jockey: "斎藤",  weight: 57.5, odds: 4.4,
          factors: { form: 82, speed: 80, course: 79, dist: 78, going: 77, jockey: 81, train: 74 } },
        { num: 6,  name: "スナノアラシ",       jockey: "清水",  weight: 54, odds: 22.1,
          factors: { form: 60, speed: 68, course: 72, dist: 69, going: 73, jockey: 65, train: 69 } },
        { num: 7,  name: "ラピッドフレイム",   jockey: "山口",  weight: 56, odds: 7.0,
          factors: { form: 77, speed: 81, course: 70, dist: 75, going: 74, jockey: 76, train: 78 } },
        { num: 8,  name: "トワイライトダンス", jockey: "森",    weight: 53, odds: 35.8,
          factors: { form: 54, speed: 62, course: 65, dist: 66, going: 68, jockey: 61, train: 66 } },
        { num: 9,  name: "マッハブリーズ",     jockey: "池田",  weight: 55, odds: 10.9,
          factors: { form: 71, speed: 76, course: 69, dist: 72, going: 70, jockey: 73, train: 71 } },
        { num: 10, name: "ダートエンペラー",   jockey: "橋本",  weight: 56, odds: 6.3,
          factors: { form: 78, speed: 77, course: 76, dist: 77, going: 76, jockey: 75, train: 76 } }
      ]
    },
    {
      id: "20260711-fukushima-11",
      name: "安達太良S (L)",
      venue: "福島",
      raceNo: 11,
      date: "2026-07-11",
      postTime: "15:20",
      course: "ダート1150m・右",
      going: "良（想定）",
      note: "※サンプルデータ（馬名・騎手名は架空）",
      horses: [
        { num: 1, name: "アヅマノサクラ",       jockey: "石井",  weight: 55, odds: 6.1,
          factors: { form: 76, speed: 79, course: 72, dist: 78, going: 74, jockey: 71, train: 75 } },
        { num: 2, name: "グリーンシグナル",     jockey: "近藤",  weight: 57, odds: 3.4,
          factors: { form: 84, speed: 82, course: 77, dist: 80, going: 78, jockey: 80, train: 79 } },
        { num: 3, name: "ホワイトプリズム",     jockey: "坂本",  weight: 54, odds: 12.8,
          factors: { form: 66, speed: 73, course: 69, dist: 71, going: 70, jockey: 68, train: 71 } },
        { num: 4, name: "ヤマビコエコー",       jockey: "遠藤",  weight: 56, odds: 5.0,
          factors: { form: 80, speed: 78, course: 74, dist: 76, going: 75, jockey: 77, train: 76 } },
        { num: 5, name: "フジノタカネ",         jockey: "青木",  weight: 55, odds: 9.7,
          factors: { form: 72, speed: 75, course: 70, dist: 73, going: 72, jockey: 70, train: 73 } },
        { num: 6, name: "ルビーカーネリアン",   jockey: "藤田",  weight: 54, odds: 17.5,
          factors: { form: 63, speed: 69, course: 67, dist: 68, going: 69, jockey: 66, train: 68 } },
        { num: 7, name: "スカイウォーデン",     jockey: "西村",  weight: 56, odds: 7.4,
          factors: { form: 75, speed: 77, course: 73, dist: 74, going: 73, jockey: 74, train: 77 } },
        { num: 8, name: "モモイロリボン",       jockey: "福田",  weight: 53, odds: 28.3,
          factors: { form: 57, speed: 64, course: 66, dist: 65, going: 67, jockey: 62, train: 64 } }
      ]
    }
  ]
};
