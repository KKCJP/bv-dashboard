import { Presentation, PresentationFile } from "@oai/artifact-tool";

const OUT = "/Users/kkbjp-pc165/Documents/ChatGPT/BV Tool/AiM_年間Credits試算報告_v2.pptx";
const W = 1280, H = 720;
const C = { ink: "#111111", gray: "#666B73", panel: "#F1F2F4", rule: "#C9CDD3", blue: "#3D8DFF", light: "#DCEEFF", teal: "#0E7C78", white: "#FFFFFF" };
const FONT = "Noto Sans JP";

function text(slide, value, left, top, width, height, size=20, opts={}) {
  const sh = slide.shapes.add({
    geometry: "textbox",
    name: opts.name || `text-${Math.random().toString(36).slice(2,8)}`,
    position: { left, top, width, height },
    fill: "none",
    line: { style: "solid", fill: "none", width: 0 },
  });
  sh.text = value;
  sh.text.style = {
    fontSize: size,
    typeface: FONT,
    color: opts.color || C.ink,
    bold: !!opts.bold,
    alignment: opts.align || "left",
    verticalAlignment: opts.valign || "top",
    autoFit: opts.autoFit || "shrinkText",
  };
  return sh;
}

function panel(slide, left, top, width, height, fill=C.panel, radius="roundRect") {
  return slide.shapes.add({
    geometry: radius,
    position: { left, top, width, height },
    fill,
    line: { style: "solid", fill: fill, width: 0 },
  });
}

function title(slide, value, page) {
  text(slide, value, 42, 32, 1120, 78, 38, { bold: true, name: `slide-${page}-title` });
  text(slide, String(page).padStart(2,"0"), 1182, 42, 56, 32, 15, { color: C.gray, align: "right" });
}

function footer(slide, value="前提：1GB＝1,024MB。金額・creditsは概算。") {
  text(slide, value, 42, 672, 1120, 24, 13, { color: C.gray });
}

function notes(slide, lines) {
  slide.speakerNotes.textFrame.setText(`[Sources]\n${lines.map(x=>`- ${x}`).join("\n")}\n[/Sources]`);
}

function styleTable(table, rows, cols, highlightRow=-1) {
  table.borders.assign({ style: "solid", fill: C.rule, width: 1 });
  table.cells.block({ row:0, column:0, rowCount:1, columnCount:cols }).assign({
    fill: C.ink,
    textStyle: { color: C.white, bold: true, fontSize: 17, typeface: FONT },
    margins: { top: 8, right: 8, bottom: 8, left: 8 },
    anchor: "middle",
  });
  if (rows > 1) table.cells.block({ row:1, column:0, rowCount:rows-1, columnCount:cols }).assign({
    textStyle: { color: C.ink, fontSize: 17, typeface: FONT },
    margins: { top: 7, right: 8, bottom: 7, left: 8 },
    anchor: "middle",
  });
  if (highlightRow >= 1) table.cells.block({ row:highlightRow, column:0, rowCount:1, columnCount:cols }).assign({
    fill: C.light,
    textStyle: { color: C.ink, bold: true, fontSize: 18, typeface: FONT },
  });
}

const pres = Presentation.create({ slideSize: { width: W, height: H } });

// 1 — Cover
{
  const s = pres.slides.add(); s.background.fill = C.white;
  text(s, "BlendVision AiM", 42, 40, 500, 40, 23, { color:C.gray, bold:true });
  text(s, "年間360万creditsで\n1人何本見られるか", 42, 180, 1040, 220, 64, { bold:true, name:"cover-title" });
  text(s, "Kグループ向け 年間利用量試算｜平均10分動画", 42, 510, 850, 54, 27, { color:C.gray });
  text(s, "2026.08", 42, 622, 250, 30, 18, { color:C.gray });
  notes(s, ["ユーザー提供情報：年間予算300万円、年間3,600,000 credits、対象人数・コンテンツ内訳。"]);
}

// 2 — Executive answer
{
  const s = pres.slides.add(); s.background.fill = C.white; title(s, "結論：36,000名なら、標準12本・安全10本", 2);
  text(s, "平均10分・720pの動画を前提に、creditsを共通プールとして逆算。", 42, 112, 1100, 42, 22, { color:C.gray });
  const xs=[42,452,862], vals=["13.7本","11〜12本","10本"], labs=["理論上限","現実的な標準値","対外説明の安全値"];
  for(let i=0;i<3;i++){
    panel(s,xs[i],250,376,300,i===1?C.light:C.panel);
    text(s,vals[i],xs[i]+28,310,320,92,48,{bold:true,color:i===1?C.blue:C.ink});
    text(s,labs[i],xs[i]+28,426,320,42,21,{bold:true});
    text(s,i===0?"他用途を一切引かない最大値":i===1?"内容処理・AI検索を控除":"10%前後の予備枠を確保",xs[i]+28,488,310,64,17,{color:C.gray});
  }
  footer(s,"「本数」は1人ごとの上限ではなく、年間共通creditsを人数で割った等価平均。 ");
  notes(s,["計算：3,600,000 creditsを動画視聴に配分。36,000名で除算。","標準値は動画視聴への配分80〜90%の中間を採用。"]);
}

// 3 — Formula
{
  const s=pres.slides.add(); s.background.fill=C.white; title(s,"10分動画1回の視聴は約7.3 credits",3);
  text(s,"動画視聴creditsは、視聴本数ではなくCDN転送量から決まる。",42,112,1100,44,22,{color:C.gray});
  const steps=[
    ["① CDN量","5Mbps × 600秒 ÷ 8 ÷ 1,024","0.366GB"],
    ["② Credits","0.366GB × 20 credits/GB","7.324 credits"],
    ["③ 年間総視聴","3,600,000 ÷ 7.324","491,520回"],
  ];
  for(let i=0;i<3;i++){
    panel(s,42+i*410,224,374,308,i===2?C.light:C.panel);
    text(s,steps[i][0],68+i*410,254,320,38,24,{bold:true,color:C.blue});
    text(s,steps[i][1],68+i*410,326,320,72,20,{bold:true});
    text(s,steps[i][2],68+i*410,436,320,54,34,{bold:true});
  }
  text(s,"視聴時間が5分なら約2倍、15分なら約3分の2。",42,586,900,38,23,{bold:true}); footer(s);
  notes(s,["AiM現行試算ロジック：CDN 20 credits/GB、720p 5Mbps。","計算式は1GB=1,024MBで換算。"]);
}

// 4 — Population comparison
{
  const s=pres.slides.add(); s.background.fill=C.white; title(s,"対象人数の定義で、1人あたり本数は大きく変わる",4);
  s.charts.add("bar",{
    position:{left:42,top:126,width:740,height:500},
    categories:["Kグループ\n36,000名","契約想定\n30,000 ID","K単体\n9,500名"],
    series:[
      {name:"標準（85%を視聴へ）",values:[11.6,13.9,44.0],fill:C.blue},
      {name:"理論最大",values:[13.7,16.4,51.7],fill:C.light},
    ],
    hasLegend:true, legend:{position:"bottom",overlay:false,textStyle:{fontSize:15,fill:C.ink}},
    dataLabels:{showValue:true,position:"outEnd",textStyle:{fontSize:16,fill:C.ink,bold:true}},
    chartFill:C.white, chartLine:{style:"solid",fill:C.white,width:0}, plotAreaFill:{type:"none"}, plotAreaLine:{style:"solid",fill:C.white,width:0},
    xAxis:{visible:true,line:{style:"solid",fill:C.rule,width:1},textStyle:{fontSize:16,fill:C.ink}},
    yAxis:{visible:true,min:0,max:55,majorUnit:10,title:{text:"10分動画／人／年",textStyle:{fontSize:14,fill:C.gray}},majorGridlines:{style:"solid",fill:C.panel,width:1},line:{style:"solid",fill:C.white,width:0},textStyle:{fontSize:14,fill:C.gray}},
    barOptions:{direction:"column",grouping:"clustered",gapWidth:75},
  });
  panel(s,826,170,412,320,C.panel);
  text(s,"商務IDと利用者母数を分ける",854,204,356,52,25,{bold:true});
  text(s,"契約単価は30,000 IDで計算。\n利用可能範囲がKグループなら、\n利用量は36,000名で割る。",854,286,350,140,19,{});
  text(s,"推奨：報告では36,000名を基準",854,448,350,42,21,{bold:true,color:C.blue});
  footer(s); notes(s,["ユーザー提供情報：Kグループ36,000名、K単体9,500名、年間約100円/ID未満。","標準値は年間creditsの85%を動画視聴に配分した試算。"]);
}

// 5 — Fixed content and search demand
{
  const s=pres.slides.add(); s.background.fill=C.white; title(s,"コンテンツ処理は小さく、AI検索の使われ方が次の変動要因",5);
  s.charts.add("bar",{
    position:{left:42,top:142,width:520,height:420}, categories:["2026/4","2026/5\n(5/21時点)"],
    series:[
      {name:"受講者用",values:[536,216],fill:C.blue},
      {name:"上長・組織Mgr用",values:[109,29],fill:"#79B6FF"},
      {name:"トレーナー用",values:[190,91],fill:"#B9D9FF"},
    ], hasLegend:true,legend:{position:"bottom",overlay:false,textStyle:{fontSize:14,fill:C.ink}},
    dataLabels:{showValue:true,position:"outEnd",textStyle:{fontSize:13,fill:C.ink}},
    chartFill:C.white,chartLine:{style:"solid",fill:C.white,width:0},plotAreaFill:{type:"none"},plotAreaLine:{style:"solid",fill:C.white,width:0},
    xAxis:{visible:true,line:{style:"solid",fill:C.rule,width:1},textStyle:{fontSize:16,fill:C.ink}},
    yAxis:{visible:true,min:0,max:900,majorUnit:200,majorGridlines:{style:"solid",fill:C.panel,width:1},line:{style:"solid",fill:C.white,width:0},textStyle:{fontSize:13,fill:C.gray}},
    barOptions:{direction:"column",grouping:"stacked",gapWidth:70},
  });
  panel(s,612,142,626,174,C.panel); text(s,"固定コンテンツ",640,170,260,32,22,{bold:true,color:C.blue});
  text(s,"動画20〜30本（平均10分）＋テキスト30〜40ファイル",640,218,548,54,20,{bold:true});
  text(s,"動画側の固定消費は年3〜5万credits程度。テキストはページ数／文字数の確認が必要。",640,274,548,64,17,{color:C.gray});
  panel(s,612,352,626,210,C.light); text(s,"AI検索",640,382,260,32,22,{bold:true,color:C.blue});
  text(s,"キーワード検索をデフォルトにすれば、AI検索率を抑えられる",640,428,548,54,19,{bold:true});
  text(s,"手冊DLを検索需要の代理指標として使い、AI切替率と1回あたり質問数を別に置く。",640,492,548,50,17,{color:C.gray});
  footer(s,"5月は5/21時点。DL件数はK単体のみ。グループ会社分は別管理。 ");
  notes(s,["ユーザー提供情報：手冊DL 2026/4=835件、2026/5(5/21時点)=336件。","ユーザー提供情報：動画20〜30本、平均10分、テキスト30〜40ファイル。","固定creditsは現行AiM rate（STT 885/hr、Tag 615/hr、Storage 90/GB等）による概算。"]);
}

// 6 — Monthly capacity by active-user rate
{
  const s=pres.slides.add(); s.background.fill=C.white; title(s,"36,000名、活躍率6%で1人あたり月16本",6);
  text(s,"年間360万creditsを共通プールとして提供する場合、平均10分動画で年間約42万回、月間約3.5万回（約5,803時間）の視聴容量を確保できます。",42,108,1160,62,21,{color:C.gray});
  const vals=[
    ["月間活躍率","月間活躍人数","月間総視聴回数","1人あたり／月"],
    ["6%","2,160名","約3.5万回","16本"],
    ["8%","2,880名","約3.5万回","12本"],
    ["10%","3,600名","約3.5万回","10本"],
    ["12%","4,320名","約3.5万回","8本"],
    ["15%","5,400名","約3.5万回","6本"],
  ];
  const t=s.tables.add({rows:6,columns:4,left:148,top:188,width:984,height:336,columnWidths:[198,238,310,238],values:vals});
  styleTable(t,6,4,1);
  panel(s,42,570,1196,64,C.light); text(s,"5年契約＋未使用credits繰越の場合：累計約209万回分を年度間で柔軟に配分できます。",70,585,1138,36,23,{bold:true,color:C.blue});
  footer(s,"前提：年間360万creditsの85%を動画視聴に配分。1GB＝1,024MB。");
  notes(s,["ユーザー提供情報：対象36,000名。月間活躍率は6%、8%、10%、12%、15%の比較シナリオ。","算定：10分動画1回=7.324 credits。年間360万creditsの85%=306万creditsを動画視聴に配分。","年間417,792回、月間34,816回、月間5,802.7時間。5年間は未使用creditsの繰越が契約上認められる場合のみ累計配分可能。"]);
}

// 7 — Decision and follow-ups
{
  const s=pres.slides.add(); s.background.fill=C.white; title(s,"提案：年10本を安全値、年12本を運用目標にする",7);
  panel(s,42,148,470,422,C.light); text(s,"推奨する伝え方",72,180,390,34,24,{bold:true,color:C.blue});
  text(s,"「36,000名を対象に、\n平均10分動画を1人あたり\n年10本まで安全にカバー。\n利用状況を見ながら年12本相当を\n運用目標とする」",72,246,384,220,22,{bold:true});
  text(s,"creditsは共通プールのため、個人上限ではなく等価平均。",72,482,380,54,18,{color:C.gray});
  text(s,"決定前に確認する3点",570,160,590,38,25,{bold:true});
  const items=[
    ["01","利用者母数","契約30,000 IDか、利用可能36,000名か"],
    ["02","テキスト量","30〜40ファイルの総ページ数／総文字数"],
    ["03","AI利用率","キーワード検索からAIへ切り替える割合"],
  ];
  for(let i=0;i<3;i++){
    text(s,items[i][0],570,232+i*110,54,34,21,{bold:true,color:C.blue});
    text(s,items[i][1],646,226+i*110,220,34,22,{bold:true});
    text(s,items[i][2],646,264+i*110,520,48,17,{color:C.gray});
  }
  footer(s,"次のアクション：PDFページ数とAI検索率の仮説を確定し、最終credits配分を更新。 ");
  notes(s,["推奨値は前頁の安全・標準シナリオに基づく。","未確定情報：テキスト総量、AI検索率、契約IDと利用可能者の差。"]);
}

const pptx = await PresentationFile.exportPptx(pres);
await pptx.save(OUT);
console.log(OUT);
