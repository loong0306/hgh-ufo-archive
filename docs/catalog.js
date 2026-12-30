function buildCatalog(archive,refs){
const groups=['全部','同期报道','影像资料','论坛快照','贴吧楼层','海外资料','气象与航图'];
const db=[],seen=new Set();
function add(k,title,note,url,meta='',extra=''){
 if(seen.has(url)||!/^https?:\/\//.test(url))return;
 seen.add(url);
 db.push({cat:groups[k],title,note,url,meta:meta||new URL(url).hostname.replace(/^www\./,''),extra});
}
const core=[
['4-0',1,'机场传媒中心主任确认暂停起降时间','《现代金报》采访阮周长，列出 20:45 至 21:41 和 18 班受影响航班。'],
['4-7',1,'谁在进近时看见闪光？','《都市快报》转述机场工作人员说法，另有航空公司驻场人员的答复。'],
['4-9',2,'麻世俊看到的白光和照片中的红光','浙江在线追访，刊有新街照片和 2007 年读者提供的飞机对照照。'],
['4-6',1,'HGH 回应京沪民间调查','7 月 26 日，机场方面说明民间报告不代表官方结论。'],
['4-13',1,'浙江电台追访机场值班人员','12 班进港备降、6 班出港等待以及临时暂停起降的原因。'],
['4-8',1,'新华社后续报道中的东航与高度说法','7 月 11 日稿件提到 1,000 至 1,200 米，与先前采访有分歧。'],
['4-3',1,'京沪民间联合调查组的初步结论','提及两个机组，将麻世俊的照片解释为正在着陆的飞机。'],
['4-5',1,'民间组有没有采访到机组？','周小强介绍调查范围和缺失的机组陈述。'],
['ma2',2,'麻世俊的快门参数 · 2 秒','早期报道中的 18 mm、ISO 1600、光圈 f/3.5。'],
['ma25',2,'民间调查组的照片分析 · 2.5 秒','红色翼尖灯、白色防撞灯与常亮灯的可能组合。'],
['4-10',2,'王思潮对照片的不同判断','角位移的推算受距离、快门等条件影响。'],
['1-2',2,'青绿色光束 · 展览图录第 46 页','Everything Meat Dept. 作品图，可与网传截图比较。'],
['1-3',2,'青绿色光束 · 图录第 48 页','系列作品年份为 2006–2009 年。'],
['1-4',2,'青绿色光束 · 图录第 61 页','David Nicolas 讲述制作虚构 UFO 视频的过程。'],
['5-23',2,'里尔直升机灯光的长曝光','ChtiTux 2007 年 5 月的法国照片，CC BY 2.0。'],
['4-11',5,'ABC News · 机组报告时间','同期英文报道写约 20:40，未附空地通话。'],
['4-23',5,'美国档案 C05885830 · 第 52 页','OSC 转录英文《中国日报》报道，未见独立观测记录。'],
['4-24',5,'Stratfor 邮件中的新闻链接','上海日报与新华社的消息在邮件中流转。'],
['4-37',5,'Geoff Forden · 黄昏弧线与火箭羽流','推演前提未确认，另有对视频误归杭州的更正。'],
['4-30',6,'NOAA 2010 年地面气象档案','只使用档案中标有 METAR ZSHC 的报文，提取能见度、轻雾、云底与风。'],
['4-32',6,'太阳高度角 · NASA JPL Horizons','每两分钟一条，20:40 为 −18.13°。'],
['4-33',6,'金星方位角 · NASA JPL Horizons','20:40 方位角 280.52°，高度角 10.13°。'],
['5-9',5,'哈通社转引 · 首次发现时间','引述工作人员称约 20:30 发现闪光，无法据此确定上报时间。'],
['4-12',1,'新华社 · 7 月 8 日早期消息','约 21 时的说法、观测仪器和地面目击限制。'],
['0-25',3,'水木社区 MilitaryView 版 · 08:30:44 的转引','KeyFansClub 39339 帖，whoseboy 回复 heavyweight，提到 11 海里、450 米和 07 跑道。没有水木原帖编号。'],
['4-21',1,'对电视素材拍摄地点的质疑','章云华在采访中称部分画面取自异地。具体视频尚未对应。'],
['5-29',2,'YouTube · Jane St','标题写的是 7 月 9 日，与当晚时间不符。仅核对公开页面。'],
['5-30',2,'YouTube · baracine','简介引用 Forden 的假说，片内时间点来自简介。'],
['5-34',2,'YouTube · Eyes On Cinema','2023 年发布，标题中使用事发日期。原始摄录者未核实。'],
['5-35',2,'YouTube · Forbidden Files','标题提到目击者录音，未取得可校时的当晚录音。'],
['4-19',2,'YouTube · knightskross','说明复述停航消息，未核实在场身份。'],
['4-20',2,'YouTube · 标题带 REAL 的上传','说明提及三角形目击，没有可校验的相机原片。']
];
for(const [id,k,title,note] of core)add(k,title,note,archive.links[id][1]);
for(const [date,bar,id,floor,typ,note,bj,utc,url] of archive.posts)
 add(4,bar+' · '+id+' / '+floor+' 楼 · '+typ,note+'　抓取于 '+bj+'（北京时间）',url,date);
for(const [title,date,id,duration,utc,comment,url] of archive.web)
 add(/贴吧|回帖|楼|水木|时段|指路|相似/.test(title)?3:2,title+' · '+id+(duration?' · '+duration:''),[date,comment,utc?'存档 '+utc+' UTC':''].filter(Boolean).join('　'),url);
for(const [title,field,note,utc,url] of archive.av)
 add(/1984|KeyFans|UFO 吧/.test(title)?3:/年.*图/.test(title)?6:/都市快报|新华网/.test(title)?1:2,title,field+'。'+note+(utc?'　存档 '+utc+' UTC':''),url);
const topic=['历史网页与视频存档','光束视频出处对照','早期视频与进近记录','贴吧主题与消息来源','目击调查与技术资料','报道及海外影像复核'];
for(const [id,[name,url]] of Object.entries(archive.links)){
 const [i,n]=id.split('-').map(Number);
 if(!name||/^(1:00|2:40)$/.test(name))continue;
 const k=i===3?3:i===4?(n<19||n===21||n===22||n===27||n===28?1:n>=29&&n!==37&&n!==38?6:5):i===5?(n<16?1:n<=24?2:n>=38&&n<=44?6:5):i===0&&n>=11&&n<=30?3:i===2&&n>=25&&n<=26?5:2;
 add(k,refs[id]||name,(topic[i]||'图像资料')+' · '+name,url);
}
return {groups,db};
}
if(typeof module!=="undefined") module.exports=buildCatalog;
