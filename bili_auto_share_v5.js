// ============================================================
// B站刷视频 · 自动分享 v5.2 稳定增强版（带界面 · 可打包独立 App）
// 功能：竖屏视频流识别、标题/tag 快筛、B站/微信/QQ 精确匹配防误发、配置持久化、去重、日志查看、音量键秒停
// 首次使用需开启本 App「无障碍服务」；详细用法见项目根目录《使用说明.md》
// ============================================================
"ui";

// ================= 界面 =================
ui.layout(
  <vertical bg="#f5f6f7">
    <vertical bg="#fb7299" padding="14 12 12 12">
      <horizontal gravity="center_vertical">
        <text text="B站自动分享 (≧▽≦)ﾉ" textSize="20sp" textStyle="bold" typeface="serif" textColor="#ffffff" layout_weight="1"/>
        <text text="v5.2" textSize="11sp" typeface="monospace" textColor="#ffe4ec" marginRight="8"/>
      </horizontal>
      <horizontal gravity="center_vertical" marginTop="3">
        <text text="哔哩哔哩 (゜-゜)つロ 干杯~" textSize="11sp" textColor="#ffe4ec" layout_weight="1"/>
        <card id="accCard" cardBackgroundColor="#ffffff" cardCornerRadius="12" cardElevation="0dp" contentPadding="0">
          <text id="openAcc" text="去开启「无障碍服务」(・ω・)ノ" textSize="11sp" textColor="#fb7299" padding="8 4 8 4"/>
        </card>
      </horizontal>
    </vertical>

    <scroll scrollbars="none" layout_weight="1">
      <vertical padding="12">
        <card cardBackgroundColor="#ffffff" cardCornerRadius="16" cardElevation="1dp" contentPadding="12">
          <vertical>
            <text text="好友设置 (｡･ω･｡)ﾉ♡" textSize="15sp" textStyle="bold" textColor="#fb7299" marginBottom="6"/>
            <text text="好友昵称（空格或逗号分隔，也可换行）" textSize="12sp" textColor="#999999"/>
            <card cardBackgroundColor="#f7f8fa" cardCornerRadius="12" cardElevation="0dp" contentPadding="0" marginTop="5">
              <input id="friends" hint="例如：张三" lines="3" inputType="textMultiLine" textSize="15sp"
                 bg="#00000000" padding="10" textColor="#222222"/>
            </card>
          </vertical>
        </card>

        <card cardBackgroundColor="#ffffff" cardCornerRadius="16" cardElevation="1dp" contentPadding="12" marginTop="8">
          <vertical>
            <text text="外部平台（可选，默认关闭）(・ω・)ノ" textSize="15sp" textStyle="bold" textColor="#fb7299"/>
            <text text="只打开需要的平台；朋友圈 / QQ空间 / 微博为公开发布 (；ω；)" textSize="11sp" textColor="#e57373" marginTop="3" marginBottom="6"/>
            <horizontal>
              <card cardBackgroundColor="#fafafa" cardCornerRadius="10" cardElevation="0dp" contentPadding="0" layout_weight="1" marginRight="4">
                <horizontal padding="8 4 8 4" gravity="center_vertical">
                  <text text="微信好友" textSize="13sp" textColor="#333333" layout_weight="1"/>
                  <Switch id="extWechat"/>
                </horizontal>
              </card>
              <card cardBackgroundColor="#fafafa" cardCornerRadius="10" cardElevation="0dp" contentPadding="0" layout_weight="1" marginLeft="4">
                <horizontal padding="8 4 8 4" gravity="center_vertical">
                  <text text="微信朋友圈" textSize="13sp" textColor="#333333" layout_weight="1"/>
                  <Switch id="extMoments"/>
                </horizontal>
              </card>
            </horizontal>
            <horizontal marginTop="6">
              <card cardBackgroundColor="#fafafa" cardCornerRadius="10" cardElevation="0dp" contentPadding="0" layout_weight="1" marginRight="4">
                <horizontal padding="8 4 8 4" gravity="center_vertical">
                  <text text="QQ好友" textSize="13sp" textColor="#333333" layout_weight="1"/>
                  <Switch id="extQQ"/>
                </horizontal>
              </card>
              <card cardBackgroundColor="#fafafa" cardCornerRadius="10" cardElevation="0dp" contentPadding="0" layout_weight="1" marginLeft="4">
                <horizontal padding="8 4 8 4" gravity="center_vertical">
                  <text text="QQ空间" textSize="13sp" textColor="#333333" layout_weight="1"/>
                  <Switch id="extQzone"/>
                </horizontal>
              </card>
            </horizontal>
            <horizontal marginTop="6">
              <card cardBackgroundColor="#fafafa" cardCornerRadius="10" cardElevation="0dp" contentPadding="0" layout_weight="1" marginRight="4">
                <horizontal padding="8 4 8 4" gravity="center_vertical">
                  <text text="微博" textSize="13sp" textColor="#333333" layout_weight="1"/>
                  <Switch id="extWeibo"/>
                </horizontal>
              </card>
              <horizontal layout_weight="1" marginLeft="4"/>
            </horizontal>
            <card cardBackgroundColor="#fff7fa" cardCornerRadius="12" cardElevation="0dp" contentPadding="8" marginTop="8">
              <vertical>
                <text text="外部接收人（微信/QQ 好友必填，需完全匹配昵称）(・ω・)ノ" textSize="11sp" textColor="#e05a7b" textStyle="bold"/>
                <text text="微信接收人昵称/群名（默认空格或逗号分隔）" textSize="11sp" textColor="#999999" marginTop="5"/>
                <card cardBackgroundColor="#ffffff" cardCornerRadius="10" cardElevation="0dp" contentPadding="0" marginTop="2">
                  <input id="wechatTarget" hint="例如：文件传输助手 相亲相爱一家人" lines="2" inputType="textMultiLine" textSize="14sp"
                     bg="#00000000" padding="8" textColor="#222222"/>
                </card>
                <text text="QQ 接收人昵称/群名（默认空格或逗号分隔）" textSize="11sp" textColor="#999999" marginTop="6"/>
                <card cardBackgroundColor="#ffffff" cardCornerRadius="10" cardElevation="0dp" contentPadding="0" marginTop="2">
                  <input id="qqTarget" hint="例如：我的电脑 同学群" lines="2" inputType="textMultiLine" textSize="14sp"
                     bg="#00000000" padding="8" textColor="#222222"/>
                </card>
                <horizontal padding="2 6 2 0" gravity="center_vertical">
                  <text text="昵称/群名含空格（仅按逗号/换行分隔）" textSize="11sp" textColor="#666666" layout_weight="1"/>
                  <Switch id="targetStrictSep"/>
                </horizontal>
              </vertical>
            </card>
          </vertical>
        </card>

        <card cardBackgroundColor="#ffffff" cardCornerRadius="16" cardElevation="1dp" contentPadding="12" marginTop="8">
          <vertical>
            <text text="筛选规则 (≧∇≦)ﾉ" textSize="15sp" textStyle="bold" textColor="#fb7299" marginBottom="6"/>
            <text text="兴趣词 / 白名单（命中才发，留空则全发）(・∀・)" textSize="12sp" textColor="#999999"/>
            <card cardBackgroundColor="#f7f8fa" cardCornerRadius="12" cardElevation="0dp" contentPadding="0" marginTop="5">
              <input id="whiteKeywords" hint="例如：科普 编程 猫咪（空格 / 逗号 / 顿号分隔，留空全发）" text="" lines="3" inputType="textMultiLine" textSize="15sp"
                 bg="#00000000" padding="10" textColor="#222222"/>
            </card>
            <text id="whitePreview" text="已识别 0 词" textSize="11sp" textColor="#999999" marginTop="4"/>
            <text text="排除词 / 黑名单（命中直接跳过）" textSize="12sp" textColor="#999999" marginTop="9"/>
            <card cardBackgroundColor="#f7f8fa" cardCornerRadius="12" cardElevation="0dp" contentPadding="0" marginTop="5">
              <input id="blackKeywords" hint="空格 / 逗号 / 顿号均可分隔，也可换行" lines="2" inputType="textMultiLine" textSize="15sp"
                 bg="#00000000" padding="10" textColor="#222222"/>
            </card>
            <text id="blackPreview" text="已识别 0 词" textSize="11sp" textColor="#999999" marginTop="4"/>
            <card cardBackgroundColor="#fafafa" cardCornerRadius="10" cardElevation="0dp" contentPadding="0" marginTop="7">
              <horizontal padding="8 4 8 4" gravity="center_vertical">
                <text text="匹配标题" textSize="14sp" textColor="#333333" layout_weight="1"/>
                <Switch id="matchTitle" checked="true"/>
              </horizontal>
            </card>
            <card cardBackgroundColor="#fafafa" cardCornerRadius="10" cardElevation="0dp" contentPadding="0" marginTop="5">
              <horizontal padding="8 4 8 4" gravity="center_vertical">
                <text text="匹配标签 tag" textSize="14sp" textColor="#333333" layout_weight="1"/>
                <Switch id="matchTag" checked="true"/>
              </horizontal>
            </card>
            <card cardBackgroundColor="#fafafa" cardCornerRadius="10" cardElevation="0dp" contentPadding="0" marginTop="5">
              <horizontal padding="8 4 8 4" gravity="center_vertical">
                <text text="tag 读不到时点开详情补读（较慢）" textSize="14sp" textColor="#333333" layout_weight="1"/>
                <Switch id="tagDetailFallback" checked="true"/>
              </horizontal>
            </card>
          </vertical>
        </card>

        <card cardBackgroundColor="#ffffff" cardCornerRadius="16" cardElevation="1dp" contentPadding="12" marginTop="8">
          <vertical>
            <text text="运行参数 (*ﾟ▽ﾟ*)" textSize="15sp" textStyle="bold" textColor="#fb7299" marginBottom="6"/>
            <horizontal>
              <vertical layout_weight="1" marginRight="6">
                <text text="每个视频看多少秒" textSize="12sp" textColor="#999999"/>
                <card cardBackgroundColor="#f7f8fa" cardCornerRadius="12" cardElevation="0dp" contentPadding="0" marginTop="5">
                  <input id="watchSec" hint="5" inputType="number" text="5" textSize="15sp"
                     bg="#00000000" padding="10" textColor="#222222"/>
                </card>
              </vertical>
              <vertical layout_weight="1" marginLeft="6">
                <text text="最多分享多少次" textSize="12sp" textColor="#999999"/>
                <card cardBackgroundColor="#f7f8fa" cardCornerRadius="12" cardElevation="0dp" contentPadding="0" marginTop="5">
                  <input id="maxShare" hint="30" inputType="number" text="30" textSize="15sp"
                     bg="#00000000" padding="10" textColor="#222222"/>
                </card>
              </vertical>
            </horizontal>
            <text text="实际观看会在设定秒数上下随机浮动 0.5 秒，每个视频独立变化 (*^▽^*)" textSize="11sp" textColor="#999999" marginTop="6"/>
            <card cardBackgroundColor="#fafafa" cardCornerRadius="10" cardElevation="0dp" contentPadding="0" marginTop="8">
              <horizontal padding="8 4 8 4" gravity="center_vertical">
                <text text="跳过已分享过的视频（防重复）" textSize="13sp" textColor="#333333" layout_weight="1"/>
                <Switch id="skipDuplicate" checked="true"/>
              </horizontal>
            </card>
            <horizontal gravity="center_vertical" marginTop="8">
              <text id="historyHint" text="已记录 0 条分享历史" textSize="11sp" textColor="#999999" layout_weight="1"/>
              <card cardBackgroundColor="#f7f8fa" cardCornerRadius="10" cardElevation="0dp" contentPadding="0" marginRight="6">
                <text id="clearHistory" text="清空历史" textSize="11sp" textColor="#666666" padding="9 4 9 4"/>
              </card>
              <card cardBackgroundColor="#fff0f5" cardCornerRadius="10" cardElevation="0dp" contentPadding="0">
                <text id="viewLog" text="查看日志" textSize="11sp" textColor="#fb7299" padding="9 4 9 4"/>
              </card>
            </horizontal>
          </vertical>
        </card>
      </vertical>
    </scroll>

    <card cardBackgroundColor="#ffffff" cardCornerRadius="0" cardElevation="4dp" contentPadding="12 8 12 8">
      <vertical>
        <horizontal>
          <card id="startCard" cardBackgroundColor="#fb7299" cardCornerRadius="18" cardElevation="0dp" contentPadding="0" layout_weight="1" marginRight="5">
            <text id="start" text="开始 (≧▽≦)" gravity="center" textColor="#ffffff" textSize="15sp" textStyle="bold" padding="10 9 10 9"/>
          </card>
          <card id="stopCard" cardBackgroundColor="#f1f2f5" cardCornerRadius="18" cardElevation="0dp" contentPadding="0" layout_weight="1" marginLeft="5">
            <text id="stop" text="停止 (´･ω･`)" gravity="center" textColor="#555555" textSize="15sp" textStyle="bold" padding="10 9 10 9"/>
          </card>
        </horizontal>
        <card cardBackgroundColor="#fff7fa" cardCornerRadius="10" cardElevation="0dp" contentPadding="0" marginTop="6">
          <text id="status" text="就绪啦 (｡･ω･｡)ﾉ 填好参数后点「开始」" textSize="12sp" textColor="#666666" lines="2" padding="7"/>
        </card>
      </vertical>
    </card>
  </vertical>
);
try { ui.statusBarColor("#fb7299"); } catch (eStatusBar) {}

// ================= 配置（分享流程参数，一般不用改） =================
var GAP_SHARE_PANEL    = 1000;  // 点分享 → 面板加载
var GAP_PICK_FRIEND    = 1200;  // 点头像 → 等「发送」按钮出现
var GAP_AFTER_SEND     = 600;   // 点发送后停留
var FIND_SHARE_TRIES   = 6;     // 找"分享"按钮找几次（每次隔400ms）
var LIVE_SKIP_WAIT     = 800;   // 认出直播间后等多久再滑走
var LOG_FILE = "/sdcard/bili_log.txt";
var LOG_MAX_BYTES = 512 * 1024;   // 日志文件超过 512KB 自动截断保留末尾
var LOG_CHECK_EVERY = 50;         // 每写入 50 行检查一次文件体积
var STORAGE_NAME = "bili_auto_share_v5";
var MAX_SHARED_HISTORY = 200;     // 最多记住最近 200 条已分享视频
var EXT_FAIL_BREAK_THRESHOLD = 2; // 外部平台连续未跳转/无入口达此次数后本次运行熔断跳过
var SLEEP_CHUNK_MS = 200;         // 可中断等待的分段间隔

var BILI_PKG = "tv.danmaku.bili";
var PANEL_WAIT = 2500;          // 分享面板内找平台入口的总等待
var EXT_JUMP_WAIT = 6000;       // 点入口后等待进入目标 App（兼容中转页与较慢机型）
var EXT_QQ_WINDOW_WAIT = 1600;  // 进入 QQ 后等待半屏/小窗完全加载
var EXT_WECHAT_WINDOW_WAIT = 1000; // 进入微信后等待选择窗口加载
var EXT_CONFIRM_WAIT = 3500;    // 目标 App 内等确认按钮
var EXT_SUCCESS_WAIT = 4000;    // 点确认后等成功/失败信号
var EXT_POLL = 300;             // 外部流程轮询间隔
var WATCH_JITTER_MS = 500;      // 每个视频观看时长随机浮动 ±500ms

// 状态恢复 / 详情页补读 有界常量
var ENSURE_POLL = 450;            // 恢复状态机轮询间隔
var ENSURE_DEFAULT_WAIT = 6000;   // ensureVerticalFeedReady 默认最大等待
var ENSURE_MAX_STEPS = 24;        // 恢复状态机最大步数
var ENSURE_MAX_BACKS = 3;         // 恢复状态机最多 back 次数
var ENSURE_MAX_CLEAR = 2;         // 沉浸「清屏」最多点击次数
var ENSURE_MAX_SCROLLS = 3;       // 首页查找竖屏入口最多上滑次数
var ENSURE_MAX_ENTRY = 2;         // 首页竖屏入口最多点击次数
var ENSURE_MAX_LAUNCH = 1;        // 恢复时最多拉起 B 站次数
var DETAIL_OPEN_WAIT = 3000;      // 等详情页打开超时
var DETAIL_POLL = 400;            // 等详情页轮询间隔
var DETAIL_EXPAND_MAX = 2;        // 详情页点标题展开最多尝试次数
var DETAIL_BACK_MAX = 2;          // 从详情页返回最多 back 次数

// 调试开关：true 时输出标题候选与整页节点 dump（会明显增加日志量）
var DEBUG_DUMP = false;

var W = device.width, H = device.height;
var stopFlag = false;
var autoRunning = false; // 自动化线程是否正在运行（用于防重入与音量键停止判定）
var volumeMonitorRunning = false; // 媒体音量轮询兜底（部分机型按键回调不触发时靠音量变化判定）
var VOLUME_POLL_MS = 200; // 媒体音量轮询间隔
var logWriteCount = 0;
var appStore = null;
var sharedHistory = [];
try { appStore = storages.create(STORAGE_NAME); } catch (eStore) { appStore = null; }

// ===== 纯逻辑（可独立测试）=====
// 本区域只做字符串/数组/正则运算，不调用任何设备或界面 API，
// 供离线单元测试整段抽取使用。

var EXT_PLATFORMS = {
  wechat: {
    key: "wechat",
    label: "微信好友",
    referencePkg: "com.tencent.mm",
    entryAliases: ["微信好友", "微信", "分享到微信", "发送给微信好友"],
    entryExcludes: ["朋友圈"],
    needTarget: true,
    confirmTexts: ["发送", "分享", "确定"],
    successTexts: ["已发送", "发送成功", "分享成功", "返回哔哩哔哩"],
    failTexts: ["分享失败", "发送失败", "未安装", "取消分享"]
  },
  moments: {
    key: "moments",
    label: "微信朋友圈",
    referencePkg: "com.tencent.mm",
    entryAliases: ["微信朋友圈", "朋友圈", "分享到朋友圈"],
    entryExcludes: [],
    needTarget: false,
    confirmTexts: ["发表", "发送", "确定"],
    successTexts: ["发表成功", "已发表", "分享成功", "发送成功"],
    failTexts: ["发表失败", "分享失败", "未安装"]
  },
  qq: {
    key: "qq",
    label: "QQ好友",
    referencePkg: "com.tencent.mobileqq",
    entryAliases: ["QQ好友", "QQ", "分享到QQ", "发送给QQ好友"],
    entryExcludes: ["QQ空间", "QQ浏览器"],
    needTarget: true,
    confirmTexts: ["发送", "确定", "分享"],
    successTexts: ["已发送", "发送成功", "分享成功", "返回哔哩哔哩"],
    failTexts: ["分享失败", "发送失败", "未安装", "取消分享"]
  },
  qzone: {
    key: "qzone",
    label: "QQ空间",
    referencePkg: "com.qzone",
    entryAliases: ["QQ空间", "分享到QQ空间", "空间"],
    entryExcludes: ["QQ浏览器"],
    needTarget: false,
    confirmTexts: ["发表", "发送", "确定"],
    successTexts: ["发表成功", "已发表", "分享成功"],
    failTexts: ["发表失败", "分享失败", "未安装"]
  },
  weibo: {
    key: "weibo",
    label: "微博",
    referencePkg: "com.sina.weibo",
    entryAliases: ["微博", "分享到微博", "新浪微博"],
    entryExcludes: [],
    needTarget: false,
    confirmTexts: ["发送", "发表", "发布"],
    successTexts: ["发送成功", "分享成功", "已发布", "已发送"],
    failTexts: ["发送失败", "分享失败", "未安装"]
  }
};

var EXT_PLATFORM_ORDER = ["wechat", "moments", "qq", "qzone", "weibo"];

// 统一分词：空白（含全角空格）/逗号/顿号/分号/竖线 均可分隔，不拆 "/" 与 "+"
function splitTokens(text) {
  if (text === null || text === undefined) return [];
  var arr = String(text).split(/[\s,，、;；|｜]+/);
  var out = [];
  for (var i = 0; i < arr.length; i++) {
    var s = arr[i].trim();
    if (s !== "") out.push(s);
  }
  return out;
}

// 接收人分词：strictSep=true 时保留昵称/群名内部空格，仅按逗号/顿号/分号/竖线/换行分隔
function splitTargets(text, strictSep) {
  if (!strictSep) return splitTokens(text);
  if (text === null || text === undefined) return [];
  var arr = String(text).split(/[,，、;；|｜\r\n]+/);
  var out = [];
  for (var i = 0; i < arr.length; i++) {
    var s = arr[i].trim();
    if (s !== "") out.push(s);
  }
  return out;
}

// 归一化视频标题指纹（用于去重）
function normalizeVideoKey(title) {
  if (title === null || title === undefined) return "";
  var s = cleanFeedTitle(title).toLowerCase();
  s = s.replace(/[\s…\.。！!？?，,；;：:"'“”‘’()（）【】《》\[\]]+/g, "");
  if (s.length > 40) s = s.substring(0, 40);
  return s;
}

// 判断两个标题是否指同一视频（兼容截断标题与详情页完整标题）
function isSameVideoTitle(beforeTitle, afterTitle, fullTitle) {
  if (!beforeTitle || !afterTitle) return true;
  var beforeClean = cleanFeedTitle(beforeTitle).replace(/[\s…\.。]+$/g, "");
  var afterClean = cleanFeedTitle(afterTitle).replace(/[\s…\.。]+$/g, "");
  var fullClean = fullTitle ? cleanFeedTitle(fullTitle).replace(/[\s…\.。]+$/g, "") : "";
  var n1 = Math.min(6, beforeClean.length, afterClean.length);
  if (n1 > 0 && beforeClean.substring(0, n1) === afterClean.substring(0, n1)) return true;
  if (fullClean !== "") {
    var n2 = Math.min(6, afterClean.length, fullClean.length);
    if (n2 > 0 && afterClean.substring(0, n2) === fullClean.substring(0, n2)) return true;
  }
  return false;
}

// 关键词：基于 splitTokens，转小写、保序去重
function parseKeywords(text) {
  var toks = splitTokens(text);
  var out = [];
  for (var i = 0; i < toks.length; i++) {
    var k = toks[i].toLowerCase();
    if (k === "") continue;
    if (out.indexOf(k) >= 0) continue;
    out.push(k);
  }
  return out;
}

// 判断是否噪音文本：纯数字、播放量等数据、常见 UI 按钮文案
function isNoiseText(t) {
  if (!t) return true;
  t = String(t).trim();
  if (t === "") return true;
  if (/^\d+$/.test(t)) return true;
  if (/^\d+(\.\d+)?[万亿]?(播放|观看|赞|点赞|评论|投币|收藏|分享|转发|粉丝|视频|条弹幕|弹幕|人在看|人正在看|人看过|关注)$/.test(t)) return true;
  if (/^\d+人(正在看|看过)$/.test(t)) return true;
  if (/^\d{1,2}:\d{2}\s*\/\s*\d{1,2}:\d{2}$/.test(t)) return true;
  if (/^\d+(\.\d+)?[万亿]$/.test(t)) return true;
  if (/^(点赞|分享|收藏|投币|评论)[，,]\s*\d+(\.\d+)?[万亿]?\s*个(点赞|分享|收藏|投币|评论)$/.test(t)) return true;
  if (/^\d{4}年\d{1,2}月\d{1,2}日(\s+\d{1,2}:\d{2})?$/.test(t)) return true;
  if (/^\d{4}-\d{1,2}-\d{1,2}(\s+\d{1,2}:\d{2})?$/.test(t)) return true;
  if (/^\d{1,2}:\d{2}$/.test(t)) return true;
  if (/^搜索[·•]/.test(t)) return true;
  if (t.indexOf("未经作者授权") >= 0) return true;
  if (/^playCount/i.test(t)) return true;
  if (t.indexOf("广告") >= 0) return true;
  if (/^(搜索|发弹幕|详情|详情页|弹幕|评论|关注|投稿|首页|点赞|投币|收藏|分享|转发|回复|展开|收起|已关注|简介|更多|倍速|清晰度|自动|连播|清屏|沉浸|全屏|不喜欢|含虚构演绎内容|关闭弹幕|点我发弹幕|发送弹幕|相关视频|发送|取消|稍后再看|下载|举报|不感兴趣|返回|我的|动态|推荐|热门|直播|追番|影视|标签|视频标签)$/.test(t)) return true;
  return false;
}

// 提取文本内嵌话题：#话题# 或 #话题；C# / C#语言 不误提；小写去重保序
function extractInlineTags(text) {
  if (!text) return [];
  var s = String(text);
  var re = /(^|[^A-Za-z0-9_])#([^#\s]{1,20})#?/g;
  var out = [], seen = [];
  var m;
  while ((m = re.exec(s)) !== null) {
    var tag = (m[2] || "").trim();
    if (tag === "") continue;
    var lk = tag.toLowerCase();
    if (seen.indexOf(lk) >= 0) continue;
    if (out.length >= 12) break;
    seen.push(lk);
    out.push(tag);
  }
  return out;
}

// 标题选取：排除噪音后，优先可见节点(h>0)最长文本；无可见候选降级全部节点；
function pickTitle(nodes) {
  var empty = { text: "", cx: 0, cy: 0, w: 0, h: 0, clickable: false, kind: "generic", rawText: "" };
  if (!nodes || !nodes.length) return empty;
  var bestVis = null, bestVisLen = 0;
  var bestAll = null, bestAllLen = 0;
  var i, n, t;
  for (i = 0; i < nodes.length; i++) {
    n = nodes[i];
    if (!n) continue;
    t = n.text ? String(n.text).trim() : "";
    if (t === "" || isNoiseText(t)) continue;
    if (n.h > 0 && t.length > bestVisLen) { bestVis = n; bestVisLen = t.length; }
    if (t.length > bestAllLen) { bestAll = n; bestAllLen = t.length; }
  }
  var pick = bestVis || bestAll;
  if (!pick) {
    // text 候选全部为空时，才尝试 desc 兜底
    var bestDescVis = null, bestDescVisLen = 0;
    var bestDescAll = null, bestDescAllLen = 0;
    for (i = 0; i < nodes.length; i++) {
      n = nodes[i];
      if (!n) continue;
      t = n.desc ? String(n.desc).trim() : "";
      if (t === "" || isNoiseText(t)) continue;
      if (n.h > 0 && t.length > bestDescVisLen) { bestDescVis = n; bestDescVisLen = t.length; }
      if (t.length > bestDescAllLen) { bestDescAll = n; bestDescAllLen = t.length; }
    }
    pick = bestDescVis || bestDescAll;
  }
  if (!pick) return empty;
  var rawVal = "";
  if (pick.text && String(pick.text).trim() !== "") rawVal = String(pick.text);
  else if (pick.desc) rawVal = String(pick.desc);
  var rawTrimmed = rawVal.trim();

  // 页面类型特征扫描（纯节点文本判断）
  var hasFaDanmu = false, hasFeedBar = false, hasDetailFeat = false;
  for (i = 0; i < nodes.length; i++) {
    n = nodes[i];
    if (!n) continue;
    var ntx = n.text ? String(n.text).trim() : "";
    var nds = n.desc ? String(n.desc).trim() : "";
    if (ntx === "发弹幕" || nds === "发弹幕") hasFaDanmu = true;
    if (ntx === "详情页" || nds === "详情页" || ntx === "沉浸" || nds === "沉浸" ||
      ntx === "全屏" || nds === "全屏") hasFeedBar = true;
    if (nds.indexOf("互动视频，") === 0 || ntx === "点我发弹幕" || ntx === "相关视频" ||
      /^评论（\d+）$/.test(ntx)) hasDetailFeat = true;
  }
  var feedTitleHint = false;
  if (/[\s\u200e\u200f\u202a-\u202e\u2066-\u2069]*\d+(\.\d+)?[万亿]?\s*(播放|观看)(?:\s*\d+)?[\s\u200e\u200f\u202a-\u202e\u2066-\u2069]*$/.test(rawTrimmed)) {
    feedTitleHint = true;
  }
  if (/^[\s\u200e\u200f\u202a-\u202e\u2066-\u2069]*(?:合集|分集|系列)\s*·\s*第\s*\d+\s*集/.test(rawTrimmed)) {
    feedTitleHint = true;
  }
  var kind = "generic";
  if ((hasFaDanmu && hasFeedBar) || feedTitleHint) kind = "feed";
  else if (hasDetailFeat) kind = "detail";

  var outText = (kind === "feed") ? cleanFeedTitle(rawTrimmed) : rawTrimmed;
  return {
    text: outText,
    cx: (typeof pick.cx === "number") ? pick.cx : 0,
    cy: (typeof pick.cy === "number") ? pick.cy : 0,
    w: (typeof pick.w === "number") ? pick.w : 0,
    h: (typeof pick.h === "number") ? pick.h : 0,
    clickable: pick.clickable === true,
    kind: kind,
    rawText: rawVal
  };
}

// tag 提取：标题内嵌话题 + 显式 # 标签（不受 h>0 限制）+ 标题附近短文本
function extractTags(nodes, titleInfo, screenH) {
  var tags = [], seen = [];
  var info = titleInfo || { text: "", cy: 0 };
  var titleText = info.text ? String(info.text).trim() : "";
  var titleCy = (typeof info.cy === "number") ? info.cy : 0;
  var sh = (typeof screenH === "number" && screenH > 0) ? screenH : 0;

  function addRaw(raw) {
    if (raw === null || raw === undefined) return;
    var t = String(raw).trim();
    if (t === "") return;
    if (t.length < 1 || t.length > 20) return;
    if (isNoiseText(t)) return;
    var lk = t.toLowerCase();
    if (seen.indexOf(lk) >= 0) return;
    if (tags.length >= 12) return;
    seen.push(lk);
    tags.push(t);
  }

  var inlineTitle = extractInlineTags(titleText);
  var a;
  for (a = 0; a < inlineTitle.length; a++) addRaw(inlineTitle[a]);

  // feed 标题只收标题内嵌 # 与页面显式 # 标签，不再收「附近短文本」
  var feedOnly = (info.kind === "feed");

  if (!nodes) return tags;
  for (var i = 0; i < nodes.length && tags.length < 12; i++) {
    var n = nodes[i];
    if (!n) continue;
    var nText = n.text ? String(n.text).trim() : "";
    var nDesc = n.desc ? String(n.desc).trim() : "";
    var vals = [];
    if (nText !== "") vals.push(nText);
    if (nDesc !== "" && nDesc !== nText) vals.push(nDesc);
    for (var v = 0; v < vals.length && tags.length < 12; v++) {
      var val = vals[v];
      if (val.indexOf("#") >= 0) {
        var extracted = [];
        if (/^#+[^\s#]{1,20}#*$/.test(val)) {
          var inner = val.replace(/^#+/, "").replace(/#+$/, "");
          if (inner !== "") extracted.push(inner);
        } else {
          extracted = extractInlineTags(val);
        }
        for (var e = 0; e < extracted.length; e++) addRaw(extracted[e]);
      } else {
        if (feedOnly) continue;
        if (!(n.h > 0)) continue;
        if (!(titleCy > 0)) continue;
        if (!(sh > 0)) continue;
        if (Math.abs((n.cy || 0) - titleCy) > sh * 0.08) continue;
        if (val.length < 2 || val.length > 15) continue;
        if (isNoiseText(val)) continue;
        if (val.charAt(0) === "@") continue;
        if (titleText !== "" && val === titleText) continue;
        if (val === titleText && n.cy === titleCy) continue;
        addRaw(val);
      }
    }
  }
  return tags;
}

// 内容筛选判定：逐条 tag 匹配，不拼接 title 与 tags
function judgeContent(title, tags, cfg) {
  cfg = cfg || {};
  var white = cfg.white || [];
  var black = cfg.black || [];
  var matchTitle = cfg.matchTitle === true;
  var matchTag = cfg.matchTag === true;
  var t = title ? String(title) : "";
  var tagArr = tags || [];
  var tl = t.toLowerCase();
  var i, j, kw, k, tg;

  for (i = 0; i < black.length; i++) {
    kw = black[i];
    if (kw === null || kw === undefined || String(kw) === "") continue;
    k = String(kw).toLowerCase();
    if (matchTitle && tl.indexOf(k) >= 0) {
      return { action: "skip", reason: "black:" + kw, matched: kw };
    }
    if (matchTag) {
      for (j = 0; j < tagArr.length; j++) {
        tg = tagArr[j] ? String(tagArr[j]) : "";
        if (tg.toLowerCase().indexOf(k) >= 0) {
          return { action: "skip", reason: "black:" + kw, matched: tg };
        }
      }
    }
  }

  if (white.length === 0) {
    return { action: "share", reason: "white-empty", matched: "" };
  }

  for (i = 0; i < white.length; i++) {
    kw = white[i];
    if (kw === null || kw === undefined || String(kw) === "") continue;
    k = String(kw).toLowerCase();
    if (matchTitle && tl.indexOf(k) >= 0) {
      return { action: "share", reason: "white:" + kw + "@title", matched: kw };
    }
    if (matchTag) {
      for (j = 0; j < tagArr.length; j++) {
        tg = tagArr[j] ? String(tagArr[j]) : "";
        if (tg.toLowerCase().indexOf(k) >= 0) {
          return { action: "share", reason: "white:" + kw + "@tag:" + tg, matched: tg };
        }
      }
    }
  }
  return { action: "skip", reason: "no-match", matched: "" };
}

// 外部平台任务计划：固定顺序 wechat -> moments -> qq -> qzone -> weibo
function buildExtPlan(flags, wechatTargets, qqTargets) {
  flags = flags || {};
  var wt = wechatTargets || [];
  var qt = qqTargets || [];
  var plan = [];
  for (var i = 0; i < EXT_PLATFORM_ORDER.length; i++) {
    var key = EXT_PLATFORM_ORDER[i];
    if (!flags[key]) continue;
    var def = EXT_PLATFORMS[key];
    var targets = [];
    var src = null;
    if (key === "wechat") src = wt;
    else if (key === "qq") src = qt;
    if (src !== null) {
      for (var j = 0; j < src.length; j++) {
        if (src[j] === null || src[j] === undefined) continue;
        var s = String(src[j]).trim();
        if (s === "") continue;
        if (targets.indexOf(s) >= 0) continue;
        targets.push(s);
      }
      if (targets.length === 0) continue;
    } else {
      targets = [null];
    }
    plan.push({ key: key, label: def.label, targets: targets });
  }
  return plan;
}

// 在分享面板节点里挑选平台入口，返回得分最高节点信息或 null
function pickPlatformEntry(nodes, platformDef, screenW, screenH) {
  if (!nodes || !platformDef) return null;
  var aliases = platformDef.entryAliases || [];
  var excludes = platformDef.entryExcludes || [];
  var bestNode = null, bestScore = -999999;
  for (var i = 0; i < nodes.length; i++) {
    var n = nodes[i];
    if (!n) continue;
    if (!(n.w > 0 && n.h > 0)) continue;
    var vals = [n.text, n.desc];
    for (var v = 0; v < vals.length; v++) {
      var raw = vals[v];
      if (raw === null || raw === undefined) continue;
      var val = String(raw).trim();
      if (val === "") continue;
      var lv = val.toLowerCase();
      var excluded = false;
      for (var x = 0; x < excludes.length; x++) {
        var ex = excludes[x] ? String(excludes[x]).toLowerCase() : "";
        if (ex !== "" && lv.indexOf(ex) >= 0) { excluded = true; break; }
      }
      if (excluded) continue;
      var bestBase = 0, bestAliasLen = 0;
      for (var a = 0; a < aliases.length; a++) {
        if (aliases[a] === null || aliases[a] === undefined) continue;
        var al = String(aliases[a]).toLowerCase();
        if (al === "") continue;
        var base = 0;
        if (lv === al) base = 3;
        else if (lv.indexOf(al) === 0) base = 2;
        else if (lv.indexOf(al) >= 0) base = 1;
        if (base > 0) {
          var diff = Math.abs(val.length - al.length);
          if (base > bestBase || (base === bestBase && diff < Math.abs(val.length - bestAliasLen))) {
            bestBase = base;
            bestAliasLen = al.length;
          }
        }
      }
      if (bestBase === 0) continue;
      var score = bestBase * 100;
      if (n.cy > screenH * 0.45) score += 10;
      score -= Math.abs(val.length - bestAliasLen);
      if (score > bestScore) { bestScore = score; bestNode = n; }
    }
  }
  return bestNode;
}

// 在目标 App 页面里挑选确认按钮，返回最高分节点或 null
function pickActionButton(nodes, texts) {
  if (!nodes || !texts || texts.length === 0) return null;
  var bestNode = null, bestScore = -1;
  for (var i = 0; i < nodes.length; i++) {
    var n = nodes[i];
    if (!n) continue;
    if (!(n.w > 0 && n.h > 0)) continue;
    var vals = [n.text, n.desc];
    for (var v = 0; v < vals.length; v++) {
      var raw = vals[v];
      if (raw === null || raw === undefined) continue;
      var val = String(raw).trim();
      if (val === "") continue;
      var lv = val.toLowerCase();
      var base = 0;
      for (var t = 0; t < texts.length; t++) {
        if (texts[t] === null || texts[t] === undefined) continue;
        var tx = String(texts[t]).toLowerCase();
        if (tx === "") continue;
        var b = 0;
        if (lv === tx) b = 3;
        else if (lv.indexOf(tx) === 0) b = 2;
        else if (lv.indexOf(tx) >= 0) b = 1;
        if (b > base) base = b;
      }
      if (base === 0) continue;
      var score = base * 100 + (n.clickable === true ? 5 : 0);
      var better = false;
      if (score > bestScore) better = true;
      else if (score === bestScore && bestNode) {
        if (n.cy > bestNode.cy) better = true;
        else if (n.cy === bestNode.cy && n.cx > bestNode.cx) better = true;
      }
      if (better) { bestScore = score; bestNode = n; }
    }
  }
  return bestNode;
}


// 清洗竖屏 feed 标题：去首尾空白/方向字符、尾部播放量片段、前缀合集/分集/系列片段
function cleanFeedTitle(text) {
  if (text === null || text === undefined) return "";
  var edgeRe = /^[\s\u200e\u200f\u202a-\u202e\u2066-\u2069]+|[\s\u200e\u200f\u202a-\u202e\u2066-\u2069]+$/g;
  var s = String(text).replace(edgeRe, "");
  s = s.replace(/[\s\u200e\u200f\u202a-\u202e\u2066-\u2069]*\d+(\.\d+)?[万亿]?\s*(播放|观看)[\s\u200e\u200f\u202a-\u202e\u2066-\u2069]*(?:\d+[\s\u200e\u200f\u202a-\u202e\u2066-\u2069]*)?$/, "");
  s = s.replace(/^[\s\u200e\u200f\u202a-\u202e\u2066-\u2069]*(?:合集|分集|系列)\s*·\s*第\s*\d+\s*集\s*/, "");
  s = s.replace(edgeRe, "");
  return s;
}

// 详情页标题行 -> 完整标题：去尾部「，展开/，收起」与开头「互动视频，」
function extractDetailTitle(raw) {
  if (raw === null || raw === undefined) return "";
  var s = String(raw).trim();
  if (s === "") return "";
  s = s.replace(/[，,]\s*(展开|收起)$/, "");
  s = s.replace(/^互动视频[，,]\s*/, "");
  return s.trim();
}

// 解析真实详情页正文节点：含 BV 且多行，取最后一个非空行按空白切词校验为标签
function extractDetailTags(nodes) {
  if (!nodes || !nodes.length) return [];
  var nlCheck = /(?:\r\n|\r|\n|&#10;|&#13;|&#x0*a;|&#x0*d;)/i;
  var splitRe = /\r\n|\r|\n|&#10;|&#13;|&#x0*a;|&#x0*d;/i;
  var bvRe = /BV[0-9A-Za-z]{6,}/i;
  var punctRe = /[。！？!?，,；;：:（）()《》【】]/;
  var body = "";
  var i, j;
  for (i = 0; i < nodes.length; i++) {
    var n = nodes[i];
    if (!n) continue;
    var tx = n.text ? String(n.text) : "";
    if (bvRe.test(tx) && nlCheck.test(tx)) { body = tx; break; }
  }
  if (body === "") {
    for (i = 0; i < nodes.length; i++) {
      var n2 = nodes[i];
      if (!n2) continue;
      var ds = n2.desc ? String(n2.desc) : "";
      if (bvRe.test(ds) && nlCheck.test(ds)) { body = ds; break; }
    }
  }
  function validToken(raw) {
    if (raw === null || raw === undefined) return "";
    var t = String(raw).trim();
    t = t.replace(/^#+/, "").replace(/#+$/, "").trim();
    if (t === "") return "";
    if (t.length < 1 || t.length > 20) return "";
    if (punctRe.test(t)) return "";
    if (/^bv/i.test(t)) return "";
    if (/^\d+$/.test(t)) return "";
    if (/^\d{1,2}:\d{2}$/.test(t)) return "";
    if (isNoiseText(t)) return "";
    return t;
  }
  if (body !== "") {
    var lines = body.split(splitRe);
    var firstIdx = -1, lastIdx = -1;
    for (i = 0; i < lines.length; i++) {
      if (String(lines[i]).trim() === "") continue;
      if (firstIdx < 0) firstIdx = i;
      lastIdx = i;
    }
    if (lastIdx < 0 || lastIdx === firstIdx) return [];
    var cand = String(lines[lastIdx]).trim();
    if (bvRe.test(cand)) return [];
    var parts = cand.split(/\s+/);
    var tags = [], seen = [];
    for (j = 0; j < parts.length && tags.length < 12; j++) {
      var tv = validToken(parts[j]);
      if (tv === "") continue;
      var lk = tv.toLowerCase();
      if (seen.indexOf(lk) >= 0) continue;
      seen.push(lk);
      tags.push(tv);
    }
    return tags;
  }
  // 兼容：无 BV 正文节点时，才收集显式 # 标签与「标签：xxx」节点
  var extra = [], extraSeen = [];
  function addExtra(raw) {
    var tv2 = validToken(raw);
    if (tv2 === "") return;
    var lk2 = tv2.toLowerCase();
    if (extraSeen.indexOf(lk2) >= 0) return;
    if (extra.length >= 12) return;
    extraSeen.push(lk2);
    extra.push(tv2);
  }
  for (i = 0; i < nodes.length; i++) {
    var nn = nodes[i];
    if (!nn) continue;
    var vals = [nn.text, nn.desc];
    for (j = 0; j < vals.length; j++) {
      if (vals[j] === null || vals[j] === undefined) continue;
      var s = String(vals[j]).trim();
      if (s === "") continue;
      var mm = s.match(/^(?:视频)?标签[：:]\s*(.+)$/);
      if (mm) {
        var tp = String(mm[1]).split(/\s+/);
        for (var k = 0; k < tp.length; k++) addExtra(tp[k]);
        continue;
      }
      if (s.indexOf("#") >= 0) {
        var inline = extractInlineTags(s);
        if (/^#+[^\s#]{1,20}#*$/.test(s)) {
          var inner = s.replace(/^#+/, "").replace(/#+$/, "");
          if (inner !== "") inline = [inner];
        }
        for (var q = 0; q < inline.length; q++) addExtra(inline[q]);
      }
    }
  }
  return extra;
}

// 首页竖屏/竖版视频入口卡片：排除直播、普通视频、底部导航；高分优先，同分面积大优先，再靠上优先
function pickVerticalEntry(nodes, screenW, screenH) {
  if (!nodes || !nodes.length) return null;
  var sw = (typeof screenW === "number" && screenW > 0) ? screenW : 1200;
  var sh = (typeof screenH === "number" && screenH > 0) ? screenH : 0;
  var best = null, bestScore = -999999, bestArea = -1, bestCy = 0;
  for (var i = 0; i < nodes.length; i++) {
    var n = nodes[i];
    if (!n) continue;
    if (!(n.w > 0 && n.h > 0)) continue;
    if (!(n.cx > 0 && n.cx < sw * 1.2)) continue;
    var cy = (typeof n.cy === "number") ? n.cy : 0;
    if (sh > 0 && !(cy >= sh * 0.08 && cy <= sh * 0.88)) continue;
    var tx = n.text ? String(n.text).trim() : "";
    var ds = n.desc ? String(n.desc).trim() : "";
    if (/^直播[，,]/.test(ds) || ds.indexOf("分区直播") >= 0 || tx === "直播") continue;
    if (/^视频[，,]/.test(ds)) continue;
    if (tx === "首页" || tx === "关注" || tx === "会员购" || tx === "我的" ||
      ds === "首页" || ds === "关注" || ds === "会员购" || ds === "我的") continue;
    if (/^(首页|关注|会员购|我的)[，,]\s*\d+之\d+/.test(ds)) continue;
    var isVertical = ds.indexOf("竖版视频") >= 0 || tx.indexOf("竖版视频") >= 0;
    var isPortrait = ds.indexOf("竖屏") >= 0 && (ds.indexOf("，") >= 0 || ds.indexOf(",") >= 0);
    if (!isVertical && !isPortrait) continue;
    var score = 0;
    if (isVertical) score += 4;
    if (isPortrait) score += 2;
    if (n.clickable === true) score += 2;
    var area = n.w * n.h;
    var better = false;
    if (!best) better = true;
    else if (score > bestScore) better = true;
    else if (score === bestScore && area > bestArea) better = true;
    else if (score === bestScore && area === bestArea && cy < bestCy) better = true;
    if (better) { best = n; bestScore = score; bestArea = area; bestCy = cy; }
  }
  return best;
}

// 精确匹配按钮节点：text/desc trim 后与任一 label 全等；多命中优先 clickable，再面积大，再先出现
function pickExactNode(nodes, labels) {
  if (!nodes || !nodes.length || !labels || !labels.length) return null;
  var norm = [];
  for (var l = 0; l < labels.length; l++) {
    if (labels[l] === null || labels[l] === undefined) continue;
    var ls = String(labels[l]).trim();
    if (ls !== "") norm.push(ls);
  }
  if (!norm.length) return null;
  var best = null, bestClickable = false, bestArea = -1;
  for (var i = 0; i < nodes.length; i++) {
    var n = nodes[i];
    if (!n) continue;
    if (!(n.w > 0 && n.h > 0)) continue;
    var tx = n.text ? String(n.text).trim() : "";
    var ds = n.desc ? String(n.desc).trim() : "";
    var hit = false;
    for (var j = 0; j < norm.length; j++) {
      if (tx === norm[j] || ds === norm[j]) { hit = true; break; }
    }
    if (!hit) continue;
    var clk = n.clickable === true;
    var area = n.w * n.h;
    if (!best) { best = n; bestClickable = clk; bestArea = area; continue; }
    if (clk && !bestClickable) { best = n; bestClickable = clk; bestArea = area; continue; }
    if (clk === bestClickable && area > bestArea) { best = n; bestArea = area; }
  }
  return best;
}

// 沉浸状态：无分享按钮且存在精确「清屏」节点（有分享按钮时恒为 false）
function isImmersiveState(nodes, hasShare) {
  if (hasShare) return false;
  if (!nodes || !nodes.length) return false;
  return pickExactNode(nodes, ["清屏"]) !== null;
}

// 页面类型判定（只看无障碍节点特征，不依赖 Activity 类名）
function detectPageKind(nodes, landscape) {
  if (landscape === true) return "landscape-fullscreen";
  var list = nodes || [];
  var i, n, tx, ds;
  for (i = 0; i < list.length; i++) {
    n = list[i];
    if (!n) continue;
    tx = n.text ? String(n.text).trim() : "";
    ds = n.desc ? String(n.desc).trim() : "";
    if (tx === "复制链接" || ds === "复制链接") return "share-panel";
  }
  var hasMore = false, hasPlatform = false;
  for (i = 0; i < list.length; i++) {
    n = list[i];
    if (!n) continue;
    if (!(n.w > 0 && n.h > 0)) continue;
    tx = n.text ? String(n.text).trim() : "";
    ds = n.desc ? String(n.desc).trim() : "";
    if (tx.indexOf("更多") >= 0 || ds.indexOf("更多") >= 0) hasMore = true;
    var sv = tx + " " + ds;
    if (sv.indexOf("微信") >= 0 || sv.indexOf("QQ") >= 0 || sv.indexOf("微博") >= 0) hasPlatform = true;
  }
  if (hasMore && hasPlatform) return "share-panel";
  for (i = 0; i < list.length; i++) {
    n = list[i];
    if (!n) continue;
    tx = n.text ? String(n.text).trim() : "";
    ds = n.desc ? String(n.desc).trim() : "";
    if (ds.indexOf("互动视频，") === 0) return "detail";
    if (tx === "点我发弹幕" || tx === "相关视频") return "detail";
    if (/^(点赞|分享|收藏|投币|评论)[，,]\s*\d+(\.\d+)?[万亿]?\s*个/.test(tx)) return "detail";
    if (/^(点赞|分享|收藏|投币|评论)[，,]\s*\d+(\.\d+)?[万亿]?\s*个/.test(ds)) return "detail";
    if (/^评论（\d+）$/.test(tx)) return "detail";
  }
  for (i = 0; i < list.length; i++) {
    n = list[i];
    if (!n) continue;
    tx = n.text ? String(n.text).trim() : "";
    ds = n.desc ? String(n.desc).trim() : "";
    if (tx === "会员购") return "home";
    if (tx.indexOf("竖版视频") >= 0 || ds.indexOf("竖版视频") >= 0) return "home";
    if (/首页[，,]?\s*5之1/.test(ds)) return "home";
  }
  // 4) 沉浸 / 竖屏 feed（Round 4：AutoX 无障碍树会保留相邻视频屏外节点，w/h 为负；
  var shareExact = false, clearExact = false, barExact = false;
  for (i = 0; i < list.length; i++) {
    n = list[i];
    if (!n) continue;
    if (!(n.w > 0 && n.h > 0)) continue;
    tx = n.text ? String(n.text).trim() : "";
    ds = n.desc ? String(n.desc).trim() : "";
    if (tx === "分享" || ds === "分享" || tx === "转发" || ds === "转发") shareExact = true;
    if (tx === "清屏" || ds === "清屏") clearExact = true;
    if (tx === "详情页" || ds === "详情页" || tx === "沉浸" || ds === "沉浸" ||
      tx === "全屏" || ds === "全屏" || tx === "发弹幕" || ds === "发弹幕") barExact = true;
  }
  if (!shareExact && clearExact) return "immersive";
  if (shareExact && barExact) return "feed";
  return "other";
}

// 可见节点主导包名（Round 1 真机修复）：
function pkgFromNodes(nodes) {
  if (!nodes || !nodes.length) return "";
  var names = [], counts = [];
  var i, n, pk, idx;
  for (i = 0; i < nodes.length; i++) {
    n = nodes[i];
    if (!n) continue;
    if (!(n.w >= 8 && n.h >= 8)) continue;
    pk = n.pkg ? String(n.pkg).trim() : "";
    if (pk === "") continue;
    idx = names.indexOf(pk);
    if (idx < 0) { names.push(pk); counts.push(1); }
    else counts[idx] = counts[idx] + 1;
  }
  var best = "", bestN = 0;
  for (i = 0; i < names.length; i++) {
    if (counts[i] > bestN) { best = names[i]; bestN = counts[i]; }
  }
  return best;
}

// ===== 纯逻辑结束 =====

// 是否横屏（动态判断，设备旋转后也正确；Round 4：device.width/height 可能未及时刷新，补 Configuration.orientation）
function isLandscape() {
  try { if (device.width > device.height) return true; } catch (e) {}
  try {
    var cfg = context.getResources().getConfiguration();
    if (cfg && cfg.orientation === android.content.res.Configuration.ORIENTATION_LANDSCAPE) return true;
  } catch (e2) {}
  return false;
}

function rnd(a, b) { return random(a, b); }
function sleepR(a, b) { sleep(rnd(a, b)); }

// 可中断等待：按 SLEEP_CHUNK_MS 分段轮询 stopFlag，确保停止/音量键能秒响应
function sleepInterruptible(ms) {
  var remain = Math.max(0, ms | 0);
  while (remain > 0 && !stopFlag) {
    var chunk = remain > SLEEP_CHUNK_MS ? SLEEP_CHUNK_MS : remain;
    sleep(chunk);
    remain -= chunk;
  }
  return !stopFlag;
}

function rotateLogIfNeeded() {
  try {
    var jf = new java.io.File(LOG_FILE);
    if (!jf.exists() || jf.length() <= LOG_MAX_BYTES) return;
    var content = files.read(LOG_FILE);
    var keepLen = Math.floor(LOG_MAX_BYTES * 0.5);
    var tail = content.length > keepLen ? content.substring(content.length - keepLen) : content;
    var firstNl = tail.indexOf("\n");
    if (firstNl >= 0 && firstNl < tail.length - 1) tail = tail.substring(firstNl + 1);
    files.write(LOG_FILE, "[分享] ===== 日志超过上限，已自动轮转保留最近内容 =====\n" + tail);
  } catch (eRot) {}
}

function log(msg) {
  var line = "[分享] " + msg;
  try { console.log(line); } catch (e) {}
  try {
    logWriteCount++;
    if (logWriteCount % LOG_CHECK_EVERY === 0) rotateLogIfNeeded();
    var f = files.open(LOG_FILE, "a");
    f.write(line + "\n");
    f.close();
  } catch (e2) {}
  try { ui.run(function () { ui.status.setText(msg); }); } catch (e) {}
}

// 点击节点：bounds 无效时向上找父节点，depth 上限 5（缺省 0）
function clickNode(n, depth) {
  if (!n) return false;
  if (depth === undefined || depth === null) depth = 0;
  if (depth > 5) return false;
  try {
    var b = n.bounds();
    if (b && b.width() > 0 && b.height() > 0) {
      click(b.centerX(), b.centerY());
      return true;
    }
  } catch (e) {}
  try {
    var p = n.parent();
    if (p) return clickNode(p, depth + 1);
  } catch (e) {}
  return false;
}

// 当前包名（异常包装，异常时返回空串）
function curPkg() {
  var p = "";
  try {
    var cp = currentPackage();
    if (cp) p = String(cp);
  } catch (e) {}
  if (p === BILI_PKG) return p;
  var dom = "", cnt = 0;
  try {
    var vi = visiblePkgInfo();
    if (vi) {
      dom = vi.pkg ? String(vi.pkg) : "";
      cnt = (typeof vi.count === "number") ? vi.count : 0;
    }
  } catch (e2) { dom = ""; cnt = 0; }
  if (dom !== "") {
    var polluted = (p === "" || p === "li.songe.gkd" || p.indexOf("android.") === 0);
    if (polluted) return dom;
    if (dom !== p && cnt >= 2) return dom;
    return (p !== "") ? p : dom;
  }
  return p;
}

// 可见节点主导包名与数量（过滤 1x1 悬浮窗；使用 pkgFromNodes 计数思路；有界、异常返回空）
function visiblePkgInfo() {
  var info = { pkg: "", count: 0 };
  try {
    var nodes = collectNodeInfos();
    if (!nodes || !nodes.length) return info;
    var dom = pkgFromNodes(nodes);
    if (dom === "") return info;
    var cnt = 0, i;
    for (i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (!n) continue;
      if (!(n.w >= 8 && n.h >= 8)) continue;
      var pk = n.pkg ? String(n.pkg).trim() : "";
      if (pk === dom) cnt++;
    }
    info.pkg = dom;
    info.count = cnt;
    return info;
  } catch (e) { return info; }
}

// 右侧操作栏"分享"按钮：只精确匹配 desc/text 为 分享/转发（排除 分享，xx个分享 / 分享到微信 等）
function findShareNode() {
  if (isLandscape()) return null;
  try {
    var list = [], i;
    var a = descMatches(/^(分享|转发)$/).find();
    var b = textMatches(/^(分享|转发)$/).find();
    if (a) for (i = 0; i < a.length; i++) list.push(a[i]);
    if (b) for (i = 0; i < b.length; i++) list.push(b[i]);
    var minX = W * 0.5;
    var best = null, bestX = -1;
    for (i = 0; i < list.length; i++) {
      var node = list[i];
      if (!node) continue;
      var bb;
      try { bb = node.bounds(); } catch (e1) { bb = null; }
      if (!bb || bb.width() <= 0 || bb.height() <= 0) continue;
      if (bb.centerX() < minX) continue;
      if (bb.centerY() < H * 0.1 || bb.centerY() > H * 0.95) continue;
      if (!best || bb.centerX() > bestX) { best = node; bestX = bb.centerX(); }
    }
    return best;
  } catch (e) { return null; }
}

function waitShareNode(ms) {
  var t = 0;
  while (t < ms) {
    var n = findShareNode();
    if (n) return n;
    sleep(400); t += 400;
  }
  return null;
}

// 直播间判定：只认「进入直播间」强信号
function liveSignal() {
  if (textContains("进入直播间").exists()) return true;
  if (descContains("进入直播间").exists()) return true;
  return false;
}

// 严格竖屏视频页判定：直播间直通；横屏/非B站/详情页/首页/分享面板/沉浸/内联简介均不算
function onVideoPage() {
  if (liveSignal()) return true;
  if (isLandscape()) return false;
  var nodes = collectNodeInfos();
  var dom = pkgFromNodes(nodes);
  if (dom !== "") {
    if (dom !== BILI_PKG) return false;
  } else {
    if (curPkg() !== BILI_PKG) return false;
  }
  return detectPageKind(nodes, false) === "feed";
}

function waitVideo(ms) {
  var t = 0;
  while (t < ms) { if (onVideoPage()) return true; sleep(500); t += 500; }
  return onVideoPage();
}

// 有界状态机：确保当前处于可工作的竖屏视频流
function ensureVerticalFeedReady(maxMs) {
  if (!(maxMs > 0)) maxMs = ENSURE_DEFAULT_WAIT;
  var t0 = (new Date()).getTime();
  var steps = 0;
  var backs = 0;
  var clearClicks = 0;
  var blankClicks = 0;
  var homeTabClicks = 0;
  var homeScrolls = 0;
  var entryClicks = 0;
  var launches = 0;
  var loggedLandscape = false;
  var loggedImmersive = false;
  var loggedBackKind = false;
  var didRecover = false;

  while (steps < ENSURE_MAX_STEPS) {
    if (stopFlag) return false;
    if ((new Date()).getTime() - t0 > maxMs) break;
    steps++;

    // Round 4：横屏全屏下无障碍树为空/仅屏外节点，且 currentPackage()/active 节点可能被
    var pkg = curPkg();
    if (isLandscape() || pkg === "com.android.systemui") {
      if (backs < ENSURE_MAX_BACKS) {
        if (!loggedLandscape) {
          log("[恢复] 检测到横屏全屏，按返回退出");
          loggedLandscape = true;
        }
        didRecover = true;
        back();
        backs++;
        sleep(600);
        continue;
      }
      log("[恢复] 横屏全屏未能退出");
      return false;
    }

    if (pkg !== "" && pkg !== BILI_PKG) {
      if (launches < ENSURE_MAX_LAUNCH) {
        launches++;
        log("[恢复] 当前不在B站（" + pkg + "），尝试启动B站");
        try { app.launch("tv.danmaku.bili"); } catch (e1) {}
        sleep(1500);
        var launchWaitTries = 0;
        var nowPkg = curPkg();
        while (nowPkg !== BILI_PKG && launchWaitTries < 5 && !stopFlag) {
          sleep(500);
          launchWaitTries++;
          nowPkg = curPkg();
        }
        if (nowPkg === BILI_PKG) continue;
        log("[恢复] 无法回到B站");
        return false;
      }
      log("[恢复] 无法回到B站");
      return false;
    }

    if (liveSignal()) return true;

    // 4) 采集节点并判定页面类型
    var nodes = collectNodeInfos();
    var kind = detectPageKind(nodes, false);

    if (kind === "feed") {
      if (findShareNode()) {
        if (didRecover) log("[恢复] 已进入竖屏视频流");
        return true;
      }
      sleep(ENSURE_POLL);
      continue;
    }

    if (kind === "immersive" || isImmersiveState(nodes, false)) {
      if (!loggedImmersive) {
        log("[恢复] 检测到沉浸模式，点击清屏恢复操作栏");
        loggedImmersive = true;
      }
      var clearNode = pickExactNode(nodes, ["清屏"]);
      if (clearNode && clearClicks < ENSURE_MAX_CLEAR) {
        didRecover = true;
        click(clearNode.cx, clearNode.cy);
        clearClicks++;
        sleep(700);
        continue;
      }
      if (!clearNode && blankClicks < 1) {
        didRecover = true;
        blankClicks++;
        click(Math.round(W * 0.25), Math.round(H * 0.4));
        sleep(500);
        continue;
      }
      return false;
    }

    if (kind === "home") {
      var entryNow = pickVerticalEntry(nodes, W, H);
      if (!entryNow && homeTabClicks < 1) {
        var homeTab = pickExactNode(nodes, ["首页"]);
        if (!homeTab) {
          for (var hi = 0; hi < nodes.length; hi++) {
            var hn = nodes[hi];
            if (!hn) continue;
            if (!(hn.w > 0 && hn.h > 0)) continue;
            var hd = hn.desc ? String(hn.desc).trim() : "";
            if (hd.indexOf("首页") === 0) { homeTab = hn; break; }
          }
        }
        if (homeTab && homeTab.w > 0 && homeTab.h > 0) {
          homeTabClicks++;
          didRecover = true;
          click(homeTab.cx, homeTab.cy);
          sleep(800);
          continue;
        }
      }
      if (entryNow) {
        if (entryClicks >= ENSURE_MAX_ENTRY) {
          log("[首页] 竖屏视频入口尝试次数已用尽");
          return false;
        }
        entryClicks++;
        didRecover = true;
        var entryDesc = entryNow.desc ? String(entryNow.desc) : (entryNow.text ? String(entryNow.text) : "");
        if (entryDesc.length > 30) entryDesc = entryDesc.substring(0, 30);
        log("[首页] 点击竖屏视频入口：" + entryDesc);
        click(entryNow.cx, entryNow.cy);
        sleep(1500);
        var waitT = 0;
        var entered = false;
        while (waitT < 3000) {
          if (stopFlag) return false;
          var pnodes = collectNodeInfos();
          var pk = detectPageKind(pnodes, false);
          if (pk === "feed" && findShareNode()) { entered = true; break; }
          if (pk !== "home" && pk !== "other") break;
          sleep(500);
          waitT += 500;
        }
        if (entered) {
          log("[首页] 已进入竖屏视频流");
          log("[恢复] 已进入竖屏视频流");
          return true;
        }
        continue;
      }
      if (homeScrolls < ENSURE_MAX_SCROLLS) {
        homeScrolls++;
        didRecover = true;
        swipe(Math.round(W * 0.5), Math.round(H * 0.68),
           Math.round(W * 0.5), Math.round(H * 0.34), 300);
        sleep(900);
        continue;
      }
      log("[首页] 未找到竖屏视频入口");
      return false;
    }

    if (kind === "detail" || kind === "share-panel" || kind === "other" || kind === "landscape-fullscreen") {
      if (backs < ENSURE_MAX_BACKS) {
        if (!loggedBackKind) {
          log("[恢复] 检测到" + (kind === "detail" ? "详情页" : (kind === "share-panel" ? "分享面板" : "非竖屏视频页")) + "，按返回退出");
          loggedBackKind = true;
        }
        didRecover = true;
        back();
        backs++;
        sleep(600);
        continue;
      }
      log("[恢复] 未能退出当前页面（" + kind + "）");
      return false;
    }
  }
  if (stopFlag) return false;
  log("[恢复] 未能在限定时间内进入竖屏视频流");
  return false;
}

function nextVideo() {
  if (isLandscape()) {
    if (!ensureVerticalFeedReady(5000)) return false;
    if (isLandscape()) return false;
  }
  // 竖屏 feed 上滑手势坐标
  var y1 = H * 0.72, y2 = H * 0.32, y3 = H * 0.30;
  swipe(Math.round(W * 0.5), Math.round(y1),
     Math.round(W * 0.5), Math.round(y2), 220);
  sleepR(1500, 2200);
  if (isLandscape()) {
    if (!ensureVerticalFeedReady(5000)) return false;
    if (isLandscape()) return false;
  }
  if (ensureVerticalFeedReady(6000)) return true;
  log("补滑一次");
  if (isLandscape()) return false;
  swipe(Math.round(W * 0.5), Math.round(y1),
     Math.round(W * 0.5), Math.round(y3), 200);
  sleepR(1500, 2200);
  return ensureVerticalFeedReady(6000);
}

// 点开分享面板：只在确认处于竖屏视频 feed 时才点击，横屏/沉浸/详情页/首页一律不点
function openSharePanel() {
  if (isLandscape()) {
    ensureVerticalFeedReady(5000);
  }
  if (!onVideoPage()) {
    ensureVerticalFeedReady(5000);
  }
  if (isLandscape() || !onVideoPage()) {
    log("[适配] 当前不在竖屏视频流，无法打开分享面板");
    return false;
  }
  var node = waitShareNode(FIND_SHARE_TRIES * 400);
  if (!node) { log("未找到分享按钮"); return false; }
  var b = null;
  try { b = node.bounds(); } catch (e) {}
  if (!b || b.width() <= 0 || b.height() <= 0) { log("未找到分享按钮"); return false; }
  click(b.centerX(), b.centerY());
  sleep(GAP_SHARE_PANEL);
  return true;
}

// 返回视频页：以严格 onVideoPage 判定；失败时用有界状态机兜底
function backToVideo(ms) {
  var t = 0;
  while (t < ms) {
    if (stopFlag) return false;
    if (onVideoPage()) return true;
    back();
    sleep(600); t += 600;
  }
  if (onVideoPage()) return true;
  return ensureVerticalFeedReady(4000);
}

// 分享给单个 B 站好友：精确匹配昵称防误发 → 点发送 → 简单成功校验 → 返回
function shareToFriend(name) {
  if (!openSharePanel()) return false;

  var raws = findRawExactNodes(name, BILI_PKG);
  if (!raws || raws.length === 0) raws = findRawExactNodes(name, "");
  if (!raws || raws.length === 0) {
    log("找不到好友（需完全匹配）：" + name);
    backToVideo(6000);
    return false;
  }

  var targetRaw = raws[0];
  var targetAnc = rawClickableAncestor(targetRaw, 4);
  if (!targetAnc) {
    try {
      var p = targetRaw.parent();
      if (p) {
        var pb = p.bounds();
        if (pb && pb.width() > 0 && pb.height() > 0 && pb.width() < W * 0.35) targetAnc = p;
      }
    } catch (eAnc) {}
  }
  if (!clickRawNode(targetAnc || targetRaw, null)) {
    log("点击好友头像失败：" + name);
    backToVideo(6000);
    return false;
  }
  log("已点头像（精确匹配）：" + name);
  sleepInterruptible(GAP_PICK_FRIEND);
  if (stopFlag) { backToVideo(4000); return false; }

  var send = pickExactNode(collectNodeInfos(), ["发送"]);
  if (!send) {
    log("未找到发送按钮，本次不视为成功");
    backToVideo(6000);
    return false;
  }
  if (!clickExactRawLabel("发送", BILI_PKG, send, 3)) click(send.cx, send.cy);
  log("已点发送");

  // 等待发送完成信号（出现成功文案、发送按钮消失或回到视频页）
  var waitMs = 0, sentOk = false;
  while (waitMs < 2400 && !stopFlag) {
    sleep(300);
    waitMs += 300;
    var curNodes = collectNodeInfos();
    if (nodeTextMatchesAny(curNodes, ["已发送", "发送成功", "分享成功"])) { sentOk = true; break; }
    if (!pickExactNode(curNodes, ["发送"])) { sentOk = true; break; }
    if (detectPageKind(curNodes, false) === "feed" && !hasSharePanelResidue()) { sentOk = true; break; }
  }
  if (!sentOk && !stopFlag) {
    log("点发送后未确认关闭/成功，本次不计成功");
  }
  sleepInterruptible(GAP_AFTER_SEND);

  backToVideo(8000);
  return sentOk;
}

// ================= 内容筛选（本地规则，不用 LLM） =================

function collectNodeInfos() {
  var raw = [], xs = collectRawInfos();
  for (var i = 0; i < xs.length; i++) {
    var x = xs[i];
    raw.push({ text: x.text, desc: x.desc, cx: x.cx, cy: x.cy, w: x.w, h: x.h, clickable: x.clickable, pkg: x.pkg });
  }
  return raw;
}

// 读标题（pickTitle 的文本包装）
function readTitle() {
  try {
    var info = pickTitle(collectNodeInfos());
    if (DEBUG_DUMP) log("[标题选中] " + (info ? info.text : ""));
    return info ? info.text : "";
  } catch (e) { return ""; }
}

// 调试：DEBUG_DUMP 为 true 时，把当前页节点写进日志（最多 200 条）
function dumpTextNodes() {
  if (!DEBUG_DUMP) return;
  try {
    var nodes = collectNodeInfos();
    log("[DUMP] 共 " + nodes.length + " 个节点：");
    var lim = nodes.length > 200 ? 200 : nodes.length;
    for (var i = 0; i < lim; i++) {
      var n = nodes[i];
      log("[DUMP] #" + i + " text=\"" + n.text + "\" desc=\"" + n.desc + "\" c=(" + n.cx + "," + n.cy + ") wh=(" + n.w + "," + n.h + ") click=" + n.clickable);
    }
  } catch (e) { log("[DUMP] 读取失败：" + e); }
}

// 详情页补读 tag：点详情页 → 必要时展开标题 → 解析 BV 正文最后标签行 + 完整标题 → back 回同一视频
function readTagsFromDetailPage() {
  var failRes = { ok: false, tags: [], fullTitle: "", sameVideo: false };
  try {
    if (stopFlag) return { ok: false, tags: [], fullTitle: "", sameVideo: true };
    var nodes = collectNodeInfos();
    var beforeInfo = pickTitle(nodes);
    var beforeTitle = beforeInfo ? beforeInfo.text : "";

    // 1) 找「详情页」入口；无入口（横屏视频形态/无该入口）直接跳过，不点其他按钮/标题/back
    var entry = pickExactNode(nodes, ["详情页"]);
    if (!entry || !(entry.w > 0 && entry.h > 0)) {
      log("[tag补读] 当前视频无详情页入口，跳过补读");
      return { ok: false, tags: [], fullTitle: "", sameVideo: true };
    }
    log("[tag补读] 触发：点击详情页 (" + Math.round(entry.cx) + "," + Math.round(entry.cy) + ")");
    click(entry.cx, entry.cy);

    // 2) 有界等待进入详情页
    var waited = 0;
    var inDetail = false;
    while (waited < DETAIL_OPEN_WAIT) {
      if (stopFlag) return { ok: false, tags: [], fullTitle: "", sameVideo: true };
      sleep(DETAIL_POLL);
      waited += DETAIL_POLL;
      var probe = collectNodeInfos();
      if (detectPageKind(probe, false) === "detail") { inDetail = true; break; }
    }
    if (!inDetail) {
      // 超时：若已离开 feed 且仍在 B 站，按 1 次 back；仍在 feed 则不按 back
      var nowNodes = collectNodeInfos();
      var stillFeed = detectPageKind(nowNodes, false) === "feed";
      if (!stillFeed && curPkg() === BILI_PKG) {
        back();
        waitVideo(2000);
      }
      log("[tag补读] 未进入详情页，放弃补读");
      return { ok: false, tags: [], fullTitle: "", sameVideo: true };
    }

    // 3) 采集详情页节点
    var dn = collectNodeInfos();
    var hasBody = function (arr) {
      for (var q = 0; q < arr.length; q++) {
        var nn = arr[q];
        if (!nn) continue;
        var tx = nn.text ? String(nn.text) : "";
        var ds = nn.desc ? String(nn.desc) : "";
        if (/BV[0-9A-Za-z]{6,}/i.test(tx) && /(?:\r\n|\r|\n|&#10;|&#13;|&#x0*a;|&#x0*d;)/i.test(tx)) return true;
        if (/BV[0-9A-Za-z]{6,}/i.test(ds) && /(?:\r\n|\r|\n|&#10;|&#13;|&#x0*a;|&#x0*d;)/i.test(ds)) return true;
      }
      return false;
    };
    // Round 3：详情页标题行可能带/不带「互动视频，」前缀，统一按 <标题>，展开/收起 匹配；
    var scanFullTitle = function (arr) {
      var fallback = "";
      for (var q = 0; q < arr.length; q++) {
        var nn = arr[q];
        if (!nn) continue;
        var vals = [
          nn.desc ? String(nn.desc).trim() : "",
          nn.text ? String(nn.text).trim() : ""
        ];
        for (var vv = 0; vv < vals.length; vv++) {
          var ss = vals[vv];
          if (ss === "") continue;
          if (!/^(?:互动视频[，,])?.+[，,]\s*(展开|收起)$/.test(ss)) continue;
          if (ss.indexOf("合集") >= 0 || ss.indexOf("分集") >= 0 || ss.indexOf("系列") >= 0) continue;
          if (/^共\s*\d+\s*集/.test(ss)) continue;
          var cand = extractDetailTitle(ss);
          cand = cand.replace(/[\s\u200e\u200f\u202a-\u202e\u2066-\u2069]+$/g, "");
          if (cand.length < 2) continue;
          if (isNoiseText(cand)) continue;
          if (/^(简介|评论|相关视频|点我发弹幕)/.test(cand)) continue;
          if (/^互动视频[，,]/.test(ss)) return cand;
          if (fallback === "") fallback = cand;
        }
      }
      return fallback;
    };
    var findExpandRow = function (arr) {
      for (var q = 0; q < arr.length; q++) {
        var nn = arr[q];
        if (!nn) continue;
        if (!(nn.w > 0 && nn.h > 0)) continue;
        var ds = nn.desc ? String(nn.desc).trim() : "";
        var tx = nn.text ? String(nn.text).trim() : "";
        if (/^互动视频，.*，展开$/.test(ds) || /^(互动视频，)?.+，展开$/.test(ds)) return nn;
        if (/^互动视频，.*，展开$/.test(tx) || /^(互动视频，)?.+，展开$/.test(tx)) return nn;
      }
      return null;
    };
    var fullTitle = scanFullTitle(dn);

    // 正文节点不存在时，点击「，展开」标题行（已展开/收起状态不点击，避免把正文收起）
    var expandTries = 0;
    while (!hasBody(dn) && expandTries < DETAIL_EXPAND_MAX) {
      if (stopFlag) break;
      var row = findExpandRow(dn);
      if (!row) break;
      click(row.cx, row.cy);
      expandTries++;
      sleep(1000);
      if (stopFlag) break;
      dn = collectNodeInfos();
      if (fullTitle === "") fullTitle = scanFullTitle(dn);
    }

    var tags = extractDetailTags(dn);
    if (fullTitle === "") fullTitle = scanFullTitle(dn);
    log("[tag补读] 读到 " + tags.length + " 个 tag，完整标题=\"" + fullTitle + "\" 标签=[" + tags.join(",") + "]");

    // 4) 返回竖屏 feed：back 最多 DETAIL_BACK_MAX 次，兜底 ensureVerticalFeedReady
    var backUsed = 0;
    back();
    backUsed++;
    var backOk = waitVideo(2500);
    if (!backOk && backUsed < DETAIL_BACK_MAX && !stopFlag) {
      back();
      backUsed++;
      backOk = waitVideo(2500);
    }
    if (!backOk) backOk = ensureVerticalFeedReady(4000);
    if (!backOk) {
      log("[tag补读] 恢复竖屏视频流失败");
      return { ok: false, tags: [], fullTitle: "", sameVideo: false };
    }
    log("[tag补读] 已返回竖屏视频流");

    // 5) 同一视频校验（统一走 isSameVideoTitle）
    var afterNodes = collectNodeInfos();
    var afterInfo = pickTitle(afterNodes);
    var afterTitle = afterInfo ? afterInfo.text : "";
    if (!isSameVideoTitle(beforeTitle, afterTitle, fullTitle)) {
      log("[tag补读] 返回后标题不一致（补读前=\"" + beforeTitle + "\" 返回后=\"" + afterTitle + "\"），跳过当前视频");
      return { ok: false, tags: [], fullTitle: "", sameVideo: false };
    }
    return { ok: true, tags: tags, fullTitle: fullTitle, sameVideo: true };
  } catch (e) {
    try { log("[tag补读] 异常：" + e); } catch (e2) {}
    return failRes;
  }
}

// 内容筛选：采集节点 -> 提取标题/tags -> 详情页补读 -> 判定 -> 日志；返回 "share"/"skip"
function filterVideo(cfg) {
  if (!cfg) return "share";
  var titleInfo = { text: "", cx: 0, cy: 0, w: 0, h: 0, clickable: false, kind: "generic", rawText: "" };
  var title = "";
  var tags = [];
  var nodes = [];
  if (cfg.matchTitle || cfg.matchTag) {
    nodes = collectNodeInfos();
    titleInfo = pickTitle(nodes);
    title = titleInfo.text || "";
  }
  if (cfg.matchTag) {
    tags = extractTags(nodes, titleInfo, H);
  }

  // 先用标题/现有 tag 做快筛：黑名单命中直接跳过，无黑名单且白名单已命中直接放行，避免无谓进详情页
  var needDetailFallback = false;
  if (cfg.matchTag && tags.length === 0 && cfg.tagDetailFallback === true &&
    ((cfg.white && cfg.white.length > 0) || (cfg.black && cfg.black.length > 0))) {
    var preJd = judgeContent(title, tags, cfg);
    var titleHitBlack = (preJd.reason.indexOf("black:") === 0);
    var titleHitWhite = (preJd.action === "share" && preJd.reason.indexOf("white:") === 0);
    var hasBlack = (cfg.black && cfg.black.length > 0);
    if (titleHitBlack) {
      log("[tag补读] 标题已命中黑名单，跳过补读");
    } else if (titleHitWhite && !hasBlack) {
      log("[tag补读] 标题已命中白名单，跳过补读");
    } else {
      needDetailFallback = true;
    }
  }

  if (needDetailFallback) {
    var res = readTagsFromDetailPage();
    if (!res) res = { ok: false, tags: [], fullTitle: "", sameVideo: false };
    if (res.sameVideo === false) {
      log("[tag补读] 返回后不是同一视频，跳过当前视频");
      return "skip";
    }
    if (!onVideoPage()) {
      log("[tag补读] 恢复视频页失败，跳过当前视频");
      return "skip";
    }
    if (res.ok === true) {
      tags = res.tags || [];
      if (res.fullTitle !== "") title = res.fullTitle;
      log("[tag补读] 补读后 tag 数=" + tags.length);
    } else {
      tags = [];
    }
  }

  dumpTextNodes();

  var tagShow = "[]（未读到 tag）";
  if (tags.length > 0) {
    var quoted = [];
    for (var ti = 0; ti < tags.length; ti++) quoted.push("\"" + tags[ti] + "\"");
    tagShow = "[" + quoted.join(",") + "]";
  }
  var jd = judgeContent(title, tags, cfg);
  log("筛选：标题=\"" + title + "\" tag=" + tagShow + " 判定=" + jd.action + "(" + jd.reason + ")");

  if (DEBUG_DUMP) {
    log("[匹配详情] 白名单" + cfg.white.length + "词 / 黑名单" + cfg.black.length + "词 / tag数" + tags.length);
    var lc = title.toLowerCase();
    var detail = [];
    for (var di = 0; di < cfg.white.length; di++) {
      var kw = cfg.white[di];
      var hitTitle = cfg.matchTitle && lc.indexOf(kw) >= 0;
      detail.push(kw + (hitTitle ? "✓标题" : "✗标题"));
    }
    log("[匹配详情] 白名单：" + detail.join("  "));
  }
  return jd.action;
}

// ================= 外部平台分享 =================

function dedupeStrings(arr) {
  var out = [];
  if (!arr) return out;
  for (var i = 0; i < arr.length; i++) {
    if (out.indexOf(arr[i]) < 0) out.push(arr[i]);
  }
  return out;
}

// 节点数组里是否包含任一目标文案（大小写不敏感包含匹配）
function nodeTextMatchesAny(nodes, words) {
  if (!nodes || !words || !words.length) return false;
  for (var i = 0; i < nodes.length; i++) {
    var n = nodes[i];
    if (!n) continue;
    var a = String(n.text || "").toLowerCase();
    var b = String(n.desc || "").toLowerCase();
    for (var j = 0; j < words.length; j++) {
      if (words[j] === null || words[j] === undefined) continue;
      var w = String(words[j]).toLowerCase();
      if (w !== "" && (a.indexOf(w) >= 0 || b.indexOf(w) >= 0)) return true;
    }
  }
  return false;
}

// 点击纯数据节点（bounds 有效时）
function clickNodeInfo(info) {
  if (!info) return false;
  if (info.w > 0 && info.h > 0) {
    click(info.cx, info.cy);
    return true;
  }
  return false;
}

// 轮询找平台入口（带上限）
function waitPlatformEntry(platformDef, ms) {
  var t = 0;
  while (t <= ms) {
    if (stopFlag) return null;
    var nodes = collectNodeInfos();
    var e = pickPlatformEntry(nodes, platformDef, W, H);
    if (e) return e;
    if (t + EXT_POLL > ms) break;
    sleep(EXT_POLL);
    t += EXT_POLL;
  }
  return null;
}

// 轮询等待离开 B 站并进入目标 App。
function waitLeaveBili(ms, targetPkg) {
  var t = 0;
  var want = targetPkg ? String(targetPkg) : "";
  var last = "";
  while (t <= ms) {
    if (stopFlag) return false;
    var p = curPkg();
    last = p;
    if (want !== "") {
      if (p === want) return true;
      if (p !== BILI_PKG) {
        try {
          var vi = visiblePkgInfo();
          if (vi && vi.pkg === want && vi.count >= 2) return true;
        } catch (e0) {}
      }
    } else {
      if (p !== "" && p !== BILI_PKG && p !== "com.android.systemui") return true;
    }
    if (t + EXT_POLL > ms) break;
    sleep(EXT_POLL);
    t += EXT_POLL;
  }
  if (want !== "") return last === want;
  return last !== "" && last !== BILI_PKG && last !== "com.android.systemui";
}

// 采集当前页面节点的原始 UiObject 与数据（统一入口，O(n) 哈希去重）
function collectRawInfos() {
  var raw = [], seenMap = {}, hasOwn = Object.prototype.hasOwnProperty, out = [], i;
  try {
    var a = textMatches(/[\s\S]+/).find();
    if (a) for (i = 0; i < a.length; i++) raw.push(a[i]);
  } catch (e) {}
  try {
    var b = descMatches(/[\s\S]+/).find();
    if (b) for (i = 0; i < b.length; i++) raw.push(b[i]);
  } catch (e2) {}
  for (i = 0; i < raw.length; i++) {
    var n = raw[i];
    if (!n) continue;
    var t = "", d = "", pkg = "", cls = "", clk = false, cx = 0, cy = 0, w = 0, h = 0;
    try { t = String(n.text() || ""); } catch (e3) {}
    try { d = String(n.desc() || ""); } catch (e4) {}
    if (t.trim() === "" && d.trim() === "") continue;
    try {
      var bb = n.bounds();
      if (bb) { cx = bb.centerX(); cy = bb.centerY(); w = bb.width(); h = bb.height(); }
    } catch (e5) {}
    if (typeof cx !== "number" || isNaN(cx)) cx = 0;
    if (typeof cy !== "number" || isNaN(cy)) cy = 0;
    if (typeof w !== "number" || isNaN(w)) w = 0;
    if (typeof h !== "number" || isNaN(h)) h = 0;
    var key = t + "\x01" + d + "\x01" + cx + "\x01" + cy;
    if (hasOwn.call(seenMap, key)) continue;
    seenMap[key] = true;
    try { pkg = String(n.packageName() || ""); } catch (e6) {}
    try { cls = String(n.className() || ""); } catch (e7) {}
    try { clk = n.clickable() === true; } catch (e8) {}
    out.push({ raw: n, text: t, desc: d, pkg: pkg, cls: cls, clickable: clk, cx: cx, cy: cy, w: w, h: h });
  }
  return out;
}

// 查找 text/desc 与目标名完全相等的可见原始节点（绝不使用包含匹配，避免误点其他聊天）
function findRawExactNodes(name, pkgFilter) {
  var target = (name === null || name === undefined) ? "" : String(name).trim();
  var out = [];
  if (target === "") return out;
  var list = collectRawInfos();
  for (var i = 0; i < list.length; i++) {
    var x = list[i];
    if (!(x.w > 0 && x.h > 0)) continue;
    if (pkgFilter && x.pkg !== pkgFilter) continue;
    var tx = String(x.text).trim();
    var ds = String(x.desc).trim();
    if (tx !== target && ds !== target) continue;
    out.push(x.raw);
  }
  return out;
}

function escapeRegExp(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function contactMetaRegex(target) {
  try { return new RegExp("^" + escapeRegExp(target) + "[，,]\\s*(当前聊天|\\d+人)$"); } catch (e) { return null; }
}

// 联系人文本匹配：默认完全相等；QQ 允许「目标名，当前聊天」「目标名，N人」这类元信息后缀
function isContactTextMatch(tx, ds, target, metaRe) {
  if (tx === target || ds === target) return true;
  if (!metaRe) return false;
  return (tx.indexOf(target) === 0 && metaRe.test(tx)) || (ds.indexOf(target) === 0 && metaRe.test(ds));
}

function findContactRawNodes(name, pkgFilter, allowMeta) {
  var target = (name === null || name === undefined) ? "" : String(name).trim();
  if (target === "") return [];
  var metaRe = allowMeta ? contactMetaRegex(target) : null;
  var list = collectRawInfos(), out = [];
  for (var i = 0; i < list.length; i++) {
    var x = list[i];
    if (!(x.w > 0 && x.h > 0)) continue;
    if (pkgFilter && x.pkg !== pkgFilter) continue;
    var tx = String(x.text).trim(), ds = String(x.desc).trim();
    if (isContactTextMatch(tx, ds, target, metaRe)) out.push(x.raw);
  }
  return out;
}

// 原始节点向上找可点击祖先（含自身，深度上限 maxDepth）；
function rawClickableAncestor(n, maxDepth) {
  if (!n) return null;
  var lim = (typeof maxDepth === "number") ? maxDepth : 5;
  var cur = n;
  for (var i = 0; i <= lim && cur; i++) {
    var clk = false, bb = null;
    try { clk = cur.clickable() === true; } catch (e) {}
    try { bb = cur.bounds(); } catch (e2) {}
    if (clk && bb && bb.width() > 0 && bb.height() > 0 &&
      bb.width() <= W * 0.65 && bb.height() <= H * 0.35) {
      return cur;
    }
    try { cur = cur.parent(); } catch (e3) { cur = null; }
  }
  return null;
}

// 用无障碍 ACTION_CLICK 点击原始节点（不依赖坐标，兼容微信小窗缩放）；
function clickRawNode(rawNode, fallbackInfo) {
  if (rawNode) {
    try {
      if (rawNode.click() === true) return true;
    } catch (e) {}
    try {
      var b = rawNode.bounds();
      if (b && b.width() > 0 && b.height() > 0) {
        click(b.centerX(), b.centerY());
        return true;
      }
    } catch (e2) {}
  }
  if (fallbackInfo) return clickNodeInfo(fallbackInfo);
  return false;
}

// 精确查找文案并点击其可点击祖先；失败回退 fallbackInfo 坐标
function clickExactRawLabel(label, pkgFilter, fallbackInfo, maxDepth) {
  var raws = findRawExactNodes(label, pkgFilter);
  for (var i = 0; i < raws.length; i++) {
    var anc = rawClickableAncestor(raws[i], maxDepth || 3);
    if (anc && clickRawNode(anc, null)) return true;
  }
  return fallbackInfo ? clickRawNode(null, fallbackInfo) : false;
}

// 外部 App 选择聊天页：轮询精确匹配的接收人原始节点（仅包名匹配 targetPkg，防其他窗口同名节点）
function waitExternalContactExact(name, targetPkg, ms, allowMeta) {
  var targetName = (name === null || name === undefined) ? "" : String(name).trim();
  if (targetName === "") return null;
  var t = 0;
  while (t <= ms) {
    if (stopFlag) return null;
    var arr = findContactRawNodes(targetName, targetPkg, allowMeta === true);
    if (arr.length > 0) return arr[0];
    if (t + EXT_POLL > ms) break;
    sleep(EXT_POLL);
    t += EXT_POLL;
  }
  return null;
}

// 外部 App 选择聊天页：有界上滑列表查找精确接收人
function externalScrollFind(name, targetPkg, maxSwipes, allowMeta) {
  var targetName = (name === null || name === undefined) ? "" : String(name).trim();
  if (targetName === "") return null;
  var lim = (typeof maxSwipes === "number") ? maxSwipes : 2;
  for (var s = 0; s <= lim; s++) {
    if (stopFlag) return null;
    var arr = findContactRawNodes(targetName, targetPkg, allowMeta === true);
    if (arr.length > 0) return arr[0];
    if (s >= lim) break;
    try {
      var x = Math.round(W * 0.5);
      swipe(x, Math.round(H * 0.55), x, Math.round(H * 0.28), 500);
    } catch (e) {}
    sleep(800);
  }
  return null;
}

// 外部 App 选择聊天页：点搜索框输入昵称，等待精确匹配的搜索结果（排除搜索框自身）
function searchExactContact(name, targetPkg, allowMeta) {
  var targetName = (name === null || name === undefined) ? "" : String(name).trim();
  if (targetName === "") return null;
  var metaRe = allowMeta ? contactMetaRegex(targetName) : null;
  var list = collectRawInfos();
  var box = null;
  for (var i = 0; i < list.length; i++) {
    var x = list[i];
    if (x.pkg !== targetPkg) continue;
    var isEdit = String(x.cls).indexOf("EditText") >= 0;
    var isSearchHint = String(x.text).trim() === "搜索" || String(x.desc).trim() === "搜索";
    if (isEdit || isSearchHint) {
      if (x.w > 0 && x.h > 0 && (isEdit || x.clickable)) { box = x; break; }
    }
  }
  if (!box) return null;
  log("[外部] 列表未找到接收人，尝试搜索：" + targetName);
  clickRawNode(box.raw, box);
  sleep(700);
  var list2 = collectRawInfos();
  var editNode = box.raw;
  for (var j = 0; j < list2.length; j++) {
    var y = list2[j];
    if (y.pkg === targetPkg && String(y.cls).indexOf("EditText") >= 0) { editNode = y.raw; break; }
  }
  var typed = false;
  try { typed = (editNode.setText(targetName) === true); } catch (e) {}
  if (!typed) {
    try { clickRawNode(editNode, null); sleep(400); typed = (editNode.setText(targetName) === true); } catch (e2) {}
  }
  if (!typed) return null;
  var t = 0;
  while (t <= 3200) {
    if (stopFlag) return null;
    var res = collectRawInfos();
    for (var k = 0; k < res.length; k++) {
      var z = res[k];
      if (z.pkg !== targetPkg || !(z.w > 0 && z.h > 0)) continue;
      if (String(z.cls).indexOf("EditText") >= 0) continue;
      var zt = String(z.text).trim(), zd = String(z.desc).trim();
      if (isContactTextMatch(zt, zd, targetName, metaRe)) return z.raw;
    }
    if (t + EXT_POLL > 3200) break;
    sleep(EXT_POLL);
    t += EXT_POLL;
  }
  return null;
}

// 等待外部 App 确认页并核对接收人：只认“发送给”+ 目标名完全一致 + 精确“发送”按钮（微信/QQ 通用）
function waitExternalConfirm(targetName, ms) {
  var tName = (targetName === null || targetName === undefined) ? "" : String(targetName).trim();
  var t = 0;
  var mismatchPolls = 0;
  while (t <= ms) {
    if (stopFlag) return { status: "stop" };
    if (curPkg() === BILI_PKG) return { status: "left" };
    var nodes = collectNodeInfos();
    var hasHeader = false, targetOk = false;
    var sendInfo = pickExactNode(nodes, ["发送"]);
    var cancelInfo = pickExactNode(nodes, ["取消"]);
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (!n) continue;
      var tx = n.text ? String(n.text).trim() : "";
      var ds = n.desc ? String(n.desc).trim() : "";
      if (tx.indexOf("发送给") >= 0 || ds.indexOf("发送给") >= 0) hasHeader = true;
      if (tName !== "" && (tx === tName || ds === tName)) targetOk = true;
    }
    if (hasHeader && sendInfo) {
      if (targetOk) return { status: "ok", sendInfo: sendInfo, cancelInfo: cancelInfo };
      mismatchPolls++;
      if (mismatchPolls >= 2) return { status: "mismatch", sendInfo: sendInfo, cancelInfo: cancelInfo };
    } else {
      mismatchPolls = 0;
    }
    if (t + EXT_POLL > ms) break;
    sleep(EXT_POLL);
    t += EXT_POLL;
  }
  return { status: "timeout" };
}

// 取消外部 App 确认页（点取消/关闭，失败再 back），确保不误发
function cancelExternalConfirm(cancelInfo, targetPkg) {
  if (clickExactRawLabel("取消", targetPkg, null, 3)) return true;
  if (clickExactRawLabel("关闭", targetPkg, null, 3)) return true;
  if (cancelInfo) {
    try { clickNodeInfo(cancelInfo); return true; } catch (e) {}
  }
  try { back(); } catch (e2) {}
  return true;
}

// 检测 B 站分享面板是否残留（下半屏有面板特征文本）
function hasSharePanelResidue() {
  try {
    var nodes = collectNodeInfos();
    var strong = false, more = false, platformHit = false, lowerCount = 0;
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (!n) continue;
      if (!(n.w > 0 && n.h > 0)) continue;
      if (!(n.cy > H * 0.45)) continue;
      lowerCount++;
      var s = (n.text || "") + " " + (n.desc || "");
      if (s.indexOf("复制链接") >= 0 || s.indexOf("分享到") >= 0) strong = true;
      if ((n.text || "").trim() === "更多" || (n.desc || "").trim() === "更多") more = true;
      if (s.indexOf("微信") >= 0 || s.indexOf("QQ") >= 0 || s.indexOf("微博") >= 0) platformHit = true;
    }
    if (lowerCount < 1) return false;
    return strong || (more && platformHit);
  } catch (e) { return false; }
}

// 恢复 B 站视频页：优先点「返回哔哩哔哩」，否则 back（上限 3 次）→ app.launch 一次 → 面板残留再 back 1 次
function returnToBili(maxBacks) {
  var lim = (maxBacks > 0 && maxBacks <= 3) ? maxBacks : 3;
  var i = 0, retLabels = ["返回哔哩哔哩", "返回B站", "返回bilibili"];
  while (i < lim) {
    if (curPkg() === BILI_PKG) break;
    var retInfo = null;
    try { retInfo = pickActionButton(collectNodeInfos(), retLabels); } catch (e0) {}
    var retClicked = false, retShown = "";
    if (retInfo && retInfo.w > 0 && retInfo.h > 0) {
      retShown = retInfo.text || retInfo.desc || "";
      for (var rl = 0; rl < retLabels.length && !retClicked; rl++) {
        retClicked = clickExactRawLabel(retLabels[rl], "", null, 4);
      }
      if (!retClicked) retClicked = clickNodeInfo(retInfo);
    }
    if (retClicked) {
      log("[外部] 点击返回按钮：" + retShown);
      i++;
      for (var wt = 0; wt < 2500 && curPkg() !== BILI_PKG; wt += 250) sleep(250);
      continue;
    }
    back();
    i++;
    sleep(800);
  }
  if (curPkg() !== BILI_PKG) {
    try { app.launch(BILI_PKG); } catch (e) {}
    sleep(1500);
  }
  if (curPkg() === BILI_PKG && hasSharePanelResidue() && i < lim) {
    log("[外部] 检测到B站分享面板残留，返回一次");
    back();
    i++;
    sleep(700);
  }
  if (waitVideo(3000)) return ensureVerticalFeedReady(6000);
  return ensureVerticalFeedReady(6000);
}

// 分享到外部平台：返回 { ok: true/false, stage: string }
function shareToExternal(platformDef, targetName) {
  if (!platformDef || stopFlag) return { ok: false, stage: "open-panel" };
  var label = platformDef.label || platformDef.key || "外部平台";
  var tName = (targetName === null || targetName === undefined) ? "" : String(targetName);
  var tShow = tName !== "" ? tName : "（发布）";
  function failExt(stage, reason, toVideo) {
    if (reason) log(reason);
    log("[外部] 平台=" + label + " 接收人=" + tShow + " 结果=失败 stage=" + stage);
    if (toVideo) backToVideo(4000); else returnToBili(3);
    return { ok: false, stage: stage };
  }

  if (!openSharePanel()) return failExt("open-panel", "[外部] 平台=" + label + " 打开分享面板失败", false);
  if (stopFlag) return failExt("open-panel", null, false);

  var entry = waitPlatformEntry(platformDef, PANEL_WAIT);
  if (!entry && !stopFlag) {
    log("[外部] 平台=" + label + " 未找到入口，横向滑动再找一次");
    try {
      var sy = Math.round(H * 0.72);
      swipe(Math.round(W * 0.85), sy, Math.round(W * 0.15), sy, 300);
    } catch (e) {}
    sleep(500);
    entry = waitPlatformEntry(platformDef, 800);
  }
  if (!entry) return failExt("no-entry", null, !stopFlag);

  var targetPkg = platformDef.referencePkg ? String(platformDef.referencePkg) : "";
  log("[外部] 平台=" + label + " 点击入口：" + (entry.text || entry.desc || ""));
  click(entry.cx, entry.cy);
  var left = waitLeaveBili(EXT_JUMP_WAIT, targetPkg);
  if (!left) {
    return failExt("not-jumped", stopFlag ? ("[外部] 收到停止，中止平台=" + label) :
      "[外部] 未能跳转到目标App（可能未安装）", !stopFlag);
  }
  log("[外部] 已跳转，当前包名=" + (targetPkg !== "" ? targetPkg : curPkg()));

  // 微信/QQ 选择页是半屏/小窗，跳转后先等小窗完全加载，再查找并点击接收人
  var winWait = platformDef.key === "qq" ? EXT_QQ_WINDOW_WAIT :
    (platformDef.key === "wechat" ? EXT_WECHAT_WINDOW_WAIT : 0);
  if (winWait > 0) {
    log("[外部] 等待" + (platformDef.key === "qq" ? "QQ" : "微信") + "小窗加载完成（" + winWait + "ms）");
    if (!sleepInterruptible(winWait)) return failExt("pick-target", "[外部] 收到停止，中止等待外部窗口加载", false);
  }

  var clickedConfirm = false, confirmInfo = null, hadNoConfirm = false;
  if (platformDef.needTarget && tName === "") return failExt("pick-target", "[外部] 平台=" + label + " 缺少接收人", false);

  if (platformDef.key === "wechat" || platformDef.key === "qq") {
    // 微信/QQ：只精确匹配目标昵称；核对确认页接收人后才点「发送」
    var isQQ = (platformDef.key === "qq");
    var targetRaw = waitExternalContactExact(tName, targetPkg, 3000, isQQ);
    if (!targetRaw) targetRaw = externalScrollFind(tName, targetPkg, 2, isQQ);
    if (!targetRaw) targetRaw = searchExactContact(tName, targetPkg, isQQ);
    if (stopFlag) return failExt("pick-target", "[外部] 收到停止，中止选择接收人", false);
    if (!targetRaw) return failExt("pick-target", "[外部] 外部App中找不到接收人（需完全匹配）：" + tName, false);
    var targetAnc = rawClickableAncestor(targetRaw, 6);
    if (!clickRawNode(targetAnc || targetRaw, null)) {
      return failExt("pick-target", "[外部] 点击接收人失败：" + tName, false);
    }
    log("[外部] 已选择接收人（精确匹配）：" + tName);
    sleep(900);
    var cf = waitExternalConfirm(tName, EXT_CONFIRM_WAIT);
    if (stopFlag) return failExt("no-confirm", "[外部] 收到停止，中止确认发送", false);
    if (cf.status === "mismatch") {
      cancelExternalConfirm(cf.cancelInfo, targetPkg);
      return failExt("target-mismatch", "[外部] 确认页接收人与目标不符，已取消发送（不发给错误对象）", false);
    }
    if (cf.status !== "ok") {
      return failExt("no-confirm", "[外部] 未出现已核对的确认页，不发送（status=" + cf.status + "）", false);
    }
    if (!clickExactRawLabel("发送", targetPkg, cf.sendInfo, 3)) {
      return failExt("no-confirm", "[外部] 点击发送按钮失败", false);
    }
    clickedConfirm = true;
    log("[外部] 已点确认按钮：发送（接收人=" + tName + " 已核对）");
    sleep(300);
  }

  if (!clickedConfirm) {
    var ct = 0;
    while (ct <= EXT_CONFIRM_WAIT) {
      if (stopFlag || curPkg() === BILI_PKG) break;
      confirmInfo = pickActionButton(collectNodeInfos(), platformDef.confirmTexts || []);
      if (confirmInfo) break;
      if (ct + EXT_POLL > EXT_CONFIRM_WAIT) break;
      sleep(EXT_POLL);
      ct += EXT_POLL;
    }
    if (stopFlag) return failExt("no-confirm", "[外部] 收到停止，中止平台=" + label, false);
    if (confirmInfo) {
      clickedConfirm = clickNodeInfo(confirmInfo);
      if (clickedConfirm) log("[外部] 已点确认按钮：" + (confirmInfo.text || confirmInfo.desc || ""));
    }
    if (!clickedConfirm) {
      hadNoConfirm = true;
      log("[外部] 平台=" + label + " 未找到确认按钮，本次不计成功");
    }
  }

  // 成功判定：必须真正点击过确认按钮；未点发送直接返回 B 站不算成功
  var ok = false, failedByText = false;
  if (clickedConfirm) {
    var st = 0;
    while (st <= EXT_SUCCESS_WAIT) {
      if (stopFlag) break;
      if (curPkg() === BILI_PKG) { ok = true; break; }
      var curNodes = collectNodeInfos();
      if (nodeTextMatchesAny(curNodes, platformDef.failTexts || [])) { failedByText = true; break; }
      if (nodeTextMatchesAny(curNodes, platformDef.successTexts || []) ||
        nodeTextMatchesAny(curNodes, ["返回哔哩哔哩", "返回B站"])) { ok = true; break; }
      if (st + EXT_POLL > EXT_SUCCESS_WAIT) break;
      sleep(EXT_POLL);
      st += EXT_POLL;
    }
  }
  var finalStage = ok ? "done" : (failedByText ? "send-failed" : ((!clickedConfirm || hadNoConfirm) ? "no-confirm" : "no-success-signal"));

  if (!returnToBili(3)) {
    log("[外部] 平台=" + label + " 接收人=" + tShow + " 结果=失败 stage=restore-failed");
    return { ok: false, stage: "restore-failed" };
  }
  if (ok) {
    log("[外部] 平台=" + label + " 接收人=" + tShow + " 结果=成功 stage=done");
    return { ok: true, stage: "done" };
  }
  log("[外部] 平台=" + label + " 接收人=" + tShow + " 结果=失败 stage=" + finalStage);
  return { ok: false, stage: finalStage };
}

// ================= 分享历史去重 =================
function loadSharedHistory() {
  try {
    if (!appStore) return [];
    var arr = appStore.get("sharedHistory", []);
    return Array.isArray(arr) ? arr.slice(-MAX_SHARED_HISTORY) : [];
  } catch (e) { return []; }
}

function saveSharedHistory() {
  try {
    if (!appStore) return;
    if (sharedHistory.length > MAX_SHARED_HISTORY) {
      sharedHistory = sharedHistory.slice(-MAX_SHARED_HISTORY);
    }
    appStore.put("sharedHistory", sharedHistory);
  } catch (e) {}
  updateHistoryHint();
}

function hasSharedKey(key) {
  if (!key) return false;
  return sharedHistory.indexOf(key) >= 0;
}

function markSharedKey(key) {
  if (!key) return;
  if (sharedHistory.indexOf(key) >= 0) return;
  sharedHistory.push(key);
  saveSharedHistory();
}

function updateHistoryHint() {
  try {
    var cnt = sharedHistory ? sharedHistory.length : 0;
    ui.run(function () { ui.historyHint.setText("已记录 " + cnt + " 条分享历史"); });
  } catch (e) {}
}

// ================= 主逻辑 =================
function run(friends, watchSec, maxShare, cfg) {
  log("===== 版本 v5.2 稳定增强版（快筛提速 / B站与外部精确匹配 / 配置持久化 / 去重防重复 / 平台熔断 / 可中断等待）=====");
  if (cfg && cfg.white && cfg.black) {
    log("白名单 " + cfg.white.length + " 词：" + (cfg.white.length ? cfg.white.join(" / ") : "（空，全发）") +
      "；黑名单 " + cfg.black.length + " 词：" + (cfg.black.length ? cfg.black.join(" / ") : "（空）"));
  }
  log("启动中，等待打开B站...");
  try { app.launch("tv.danmaku.bili"); } catch (e) { log("请确认已安装B站"); return; }
  sleepInterruptible(3000);
  if (stopFlag) return;
  if (!ensureVerticalFeedReady(15000)) {
    log("没检测到视频页（未能在限定时间内进入竖屏视频流），请确认B站已打开竖屏视频后重试");
    return;
  }
  log("启动就绪：竖屏视频流");

  var shared = 0, skipped = 0, dupSkipped = 0, guard = 0;
  var extFailStreak = {};
  var extDisabled = {};
  var hasOwn = Object.prototype.hasOwnProperty;

  while (shared < maxShare && !stopFlag && guard < maxShare * 10) {
    guard++;

    if (liveSignal()) {
      log("直播间，滑走");
      skipped++;
      sleepInterruptible(LIVE_SKIP_WAIT);
      if (stopFlag || !nextVideo()) break;
      continue;
    }

    if (!onVideoPage() || !findShareNode()) {
      ensureVerticalFeedReady(5000);
    }
    var node = waitShareNode(FIND_SHARE_TRIES * 400);
    if (!node) {
      sleepInterruptible(1500);
      if (stopFlag) break;
      node = findShareNode();
    }
    if (!node) {
      log("无分享按钮，滑走");
      skipped++;
      sleepInterruptible(LIVE_SKIP_WAIT);
      if (stopFlag || !nextVideo()) break;
      continue;
    }

    // 预读标题做去重检查
    var preTitle = readTitle();
    var preKey = normalizeVideoKey(preTitle);
    if (cfg && cfg.skipDuplicate === true && preKey !== "" && hasSharedKey(preKey)) {
      log("已分享过该视频（去重），滑走：" + preTitle);
      skipped++;
      dupSkipped++;
      if (!nextVideo()) break;
      continue;
    }

    if (cfg && filterVideo(cfg) === "skip") {
      log("内容不符合条件，滑走");
      skipped++;
      if (!nextVideo()) break;
      continue;
    }

    var watchMs = watchSec * 1000 + rnd(0, WATCH_JITTER_MS * 2) - WATCH_JITTER_MS;
    if (watchMs < 300) watchMs = 300;
    log("观看中...（已分享 " + shared + " 次，本次观看 " + watchMs + "ms）");
    if (!sleepInterruptible(watchMs + rnd(0, 800))) break;
    if (liveSignal()) { log("观看中变成直播间，跳过"); if (!nextVideo()) break; continue; }

    // 进入分享阶段前记录当前视频标题（即使 matchTitle=false 也读一次）
    var videoTitle = readTitle();
    var videoKey = normalizeVideoKey(videoTitle || preTitle);
    if (cfg && cfg.skipDuplicate === true && videoKey !== "" && hasSharedKey(videoKey)) {
      log("已分享过该视频（去重），滑走：" + videoTitle);
      skipped++;
      dupSkipped++;
      if (!nextVideo()) break;
      continue;
    }
    var sharedThisVideo = false;

    for (var i = 0; i < friends.length && shared < maxShare && !stopFlag; i++) {
      var name = friends[i];
      log("分享给好友：" + name);
      if (shareToFriend(name)) {
        shared++;
        sharedThisVideo = true;
        log("第 " + shared + " 次：已分享给 " + name);
      } else {
        log("分享给 " + name + " 失败");
      }
    }

    if (stopFlag) break;
    var restartLoop = false;
    if (cfg && cfg.extPlan && cfg.extPlan.length > 0) {
      for (var p = 0; p < cfg.extPlan.length && shared < maxShare && !stopFlag && !restartLoop; p++) {
        var task = cfg.extPlan[p];
        if (!task) continue;
        if (hasOwn.call(extDisabled, task.key) && extDisabled[task.key]) continue;
        var targets = task.targets || [];
        var platDef = EXT_PLATFORMS[task.key];
        if (!platDef) {
          platDef = { key: task.key, label: task.label || task.key, needTarget: false,
            confirmTexts: [], successTexts: [], failTexts: [] };
        }
        for (var ti = 0; ti < targets.length && shared < maxShare && !stopFlag; ti++) {
          var tName = targets[ti];
          log("开始外部分享：" + platDef.label + (tName ? " -> " + tName : ""));
          var res = shareToExternal(platDef, tName);
          if (res && res.ok === true) {
            shared++;
            sharedThisVideo = true;
            extFailStreak[task.key] = 0;
            log("第 " + shared + " 次：已分享到 " + platDef.label + (tName ? "（" + tName + "）" : ""));
          } else {
            var stg = (res && res.stage) ? res.stage : "unknown";
            log("分享到 " + platDef.label + " 失败（" + stg + "）");
            if (stg === "not-jumped" || stg === "no-entry") {
              var prevStreak = hasOwn.call(extFailStreak, task.key) ? extFailStreak[task.key] : 0;
              extFailStreak[task.key] = prevStreak + 1;
              if (extFailStreak[task.key] >= EXT_FAIL_BREAK_THRESHOLD) {
                extDisabled[task.key] = true;
                log("[熔断] " + platDef.label + " 连续失败 " + extFailStreak[task.key] + " 次（" + stg + "），本次运行跳过该平台");
              }
            } else {
              extFailStreak[task.key] = 0;
            }
          }

          if (!onVideoPage() && !ensureVerticalFeedReady(5000)) {
            log("外部分享后未能恢复竖屏视频流，回到主循环重新判断");
            restartLoop = true;
            break;
          }

          if (!stopFlag && videoTitle !== "") {
            var nowTitle = readTitle();
            if (!isSameVideoTitle(videoTitle, nowTitle, "")) {
              log("返回后视频已切换，停止本条剩余分享");
              restartLoop = true;
              break;
            }
          }
        }
      }
    }
    if (sharedThisVideo && videoKey !== "") markSharedKey(videoKey);
    if (restartLoop) continue;
    if (stopFlag) break;

    if (!nextVideo()) break;
  }

  var dupNote = dupSkipped > 0 ? ("（含去重 " + dupSkipped + " 个）") : "";
  if (stopFlag) { log("已停止：共分享 " + shared + " 次，跳过 " + skipped + " 个" + dupNote); }
  else { log("完成：共分享 " + shared + " 次，跳过 " + skipped + " 个" + dupNote); }
}

// ================= 关键词预览 =================
function formatKeywordPreview(words) {
  var total = words ? words.length : 0;
  if (total === 0) return "已识别 0 词";
  var show = words.slice(0, 12);
  return "已识别 " + total + " 词：" + show.join(" / ") + (total > 12 ? " …" : "");
}

function updateKeywordPreview() {
  try {
    var wRaw = ui.whiteKeywords.text();
    var bRaw = ui.blackKeywords.text();
    var ws = (wRaw === null || wRaw === undefined) ? "" : String(wRaw);
    var bs = (bRaw === null || bRaw === undefined) ? "" : String(bRaw);
    var w = parseKeywords(ws);
    var b = parseKeywords(bs);
    var wText = (ws.trim() !== "" && w.length === 0) ? "白名单未解析出有效关键词，请检查" : formatKeywordPreview(w);
    var bText = (bs.trim() !== "" && b.length === 0) ? "黑名单未解析出有效关键词，请检查" : formatKeywordPreview(b);
    ui.whitePreview.setText(wText);
    ui.blackPreview.setText(bText);
  } catch (e) {}
}

function bindPreviewWatcher(view) {
  try {
    view.addTextChangedListener({
      afterTextChanged: function (s) { updateKeywordPreview(); }
    });
    return;
  } catch (e) {}
  try {
    view.addTextChangedListener(new android.text.TextWatcher({
      afterTextChanged: function (s) { updateKeywordPreview(); }
    }));
  } catch (e2) {}
}

// ================= 配置持久化 & UI 状态刷新 =================
function loadSavedConfig() {
  if (!appStore) return;
  try {
    var cfg = appStore.get("uiConfig", null);
    if (!cfg || typeof cfg !== "object") return;
    var textKeys = ["friends", "wechatTarget", "qqTarget", "whiteKeywords", "blackKeywords", "watchSec", "maxShare"];
    for (var i = 0; i < textKeys.length; i++) {
      var tk = textKeys[i];
      if (typeof cfg[tk] === "string" && ui[tk]) {
        try { ui[tk].setText(cfg[tk]); } catch (e1) {}
      }
    }
    var swKeys = ["matchTitle", "matchTag", "tagDetailFallback", "extWechat", "extMoments", "extQQ", "extQzone", "extWeibo", "targetStrictSep", "skipDuplicate"];
    for (var j = 0; j < swKeys.length; j++) {
      var sk = swKeys[j];
      if (typeof cfg[sk] === "boolean" && ui[sk]) {
        try { ui[sk].setChecked(cfg[sk]); } catch (e2) {}
      }
    }
  } catch (eLoad) {}
}

function saveUiConfig() {
  if (!appStore) return;
  try {
    var cfg = {
      friends: String(ui.friends.text() || ""),
      wechatTarget: String(ui.wechatTarget.text() || ""),
      qqTarget: String(ui.qqTarget.text() || ""),
      whiteKeywords: String(ui.whiteKeywords.text() || ""),
      blackKeywords: String(ui.blackKeywords.text() || ""),
      watchSec: String(ui.watchSec.text() || "5"),
      maxShare: String(ui.maxShare.text() || "30"),
      matchTitle: ui.matchTitle.isChecked() === true,
      matchTag: ui.matchTag.isChecked() === true,
      tagDetailFallback: ui.tagDetailFallback.isChecked() === true,
      extWechat: ui.extWechat.isChecked() === true,
      extMoments: ui.extMoments.isChecked() === true,
      extQQ: ui.extQQ.isChecked() === true,
      extQzone: ui.extQzone.isChecked() === true,
      extWeibo: ui.extWeibo.isChecked() === true,
      targetStrictSep: ui.targetStrictSep.isChecked() === true,
      skipDuplicate: ui.skipDuplicate.isChecked() === true
    };
    appStore.put("uiConfig", cfg);
  } catch (eSave) {}
}

function isAccEnabled() {
  try { return auto.service != null; } catch (e) { return false; }
}

function updateAccessibilityBadge() {
  try {
    var on = isAccEnabled();
    ui.run(function () {
      if (on) {
        ui.openAcc.setText("无障碍已开启 ✓");
        ui.openAcc.setTextColor(colors.parseColor("#2e7d32"));
        ui.accCard.attr("cardBackgroundColor", "#e8f5e9");
      } else {
        ui.openAcc.setText("去开启「无障碍服务」(・ω・)ノ");
        ui.openAcc.setTextColor(colors.parseColor("#fb7299"));
        ui.accCard.attr("cardBackgroundColor", "#ffffff");
      }
    });
  } catch (e) {}
}

function setRunningUi(running) {
  try {
    ui.run(function () {
      if (running) {
        ui.start.setText("运行中…");
        ui.startCard.attr("cardBackgroundColor", "#f4b0c3");
        ui.stopCard.attr("cardBackgroundColor", "#ff5c8a");
        ui.stop.setTextColor(colors.parseColor("#ffffff"));
      } else {
        ui.start.setText("开始 (≧▽≦)");
        ui.startCard.attr("cardBackgroundColor", "#fb7299");
        ui.stopCard.attr("cardBackgroundColor", "#f1f2f5");
        ui.stop.setTextColor(colors.parseColor("#555555"));
      }
    });
  } catch (e) {}
}

function showLogDialog() {
  var content = "暂无日志（运行后生成于 " + LOG_FILE + "）";
  try {
    if (files.exists(LOG_FILE)) {
      var raw = files.read(LOG_FILE);
      var lines = raw.split(/\r?\n/);
      if (lines.length > 100) lines = lines.slice(lines.length - 100);
      content = lines.join("\n") || "日志为空";
    }
  } catch (e) { content = "读取日志失败：" + e; }
  try {
    dialogs.build({
      title: "最近运行日志（最多 100 行）",
      content: content,
      positive: "关闭",
      neutral: "复制全部",
      negative: "清空日志"
    }).on("neutral", function () {
      try { setClip(content); toast("已复制日志"); } catch (e2) {}
    }).on("negative", function () {
      try { files.write(LOG_FILE, ""); toast("已清空日志"); } catch (e3) {}
    }).show();
  } catch (eDlg) {
    try { alert("最近运行日志", content); } catch (e4) {}
  }
}

try {
  loadSavedConfig();
  sharedHistory = loadSharedHistory();
  updateHistoryHint();
  bindPreviewWatcher(ui.whiteKeywords);
  bindPreviewWatcher(ui.blackKeywords);
  updateKeywordPreview();
  updateAccessibilityBadge();
  ui.emitter.on("resume", function () { updateAccessibilityBadge(); });
} catch (e) {}

// ================= 按钮事件 =================
function startAutomation() {
  if (autoRunning) {
    toast("已经在运行中啦，如需中止请点「停止」或按音量键");
    return;
  }

  var strictSep = false, skipDuplicate = true;
  try { strictSep = ui.targetStrictSep.isChecked() === true; } catch (eSep) {}
  try { skipDuplicate = ui.skipDuplicate.isChecked() === true; } catch (eDup) {}

  var friendsText = "";
  try { friendsText = ui.friends.text(); } catch (e) { friendsText = ""; }
  var friends = dedupeStrings(splitTargets(friendsText, strictSep));
  var watchSec = parseInt(ui.watchSec.text(), 10) || 5;
  var maxShare = parseInt(ui.maxShare.text(), 10) || 30;
  if (watchSec < 1) watchSec = 1;
  if (maxShare < 1) maxShare = 1;

  updateKeywordPreview();

  var whiteRaw = "";
  var blackRaw = "";
  try { whiteRaw = ui.whiteKeywords.text(); } catch (e1) { whiteRaw = ""; }
  try { blackRaw = ui.blackKeywords.text(); } catch (e2) { blackRaw = ""; }
  var white = parseKeywords(whiteRaw);
  var black = parseKeywords(blackRaw);
  if (String(whiteRaw || "").trim() !== "" && white.length === 0) {
    ui.run(function () { ui.status.setText("白名单未解析出有效关键词，请检查"); });
    toast("白名单未解析出有效关键词，请检查");
    return;
  }

  var warnings = [];
  if (String(blackRaw || "").trim() !== "" && black.length === 0) {
    warnings.push("黑名单未解析出有效关键词，已忽略");
  }

  // 读取筛选配置（Switch 用 isChecked，读取失败时保持默认开）
  var matchTitle = true, matchTag = true, tagDetailFallback = true;
  try { matchTitle = ui.matchTitle.isChecked() === true; } catch (e3) {}
  try { matchTag = ui.matchTag.isChecked() === true; } catch (e4) {}
  try { tagDetailFallback = ui.tagDetailFallback.isChecked() === true; } catch (e5) {}

  // 外部平台开关（默认关）
  var flags = { wechat: false, moments: false, qq: false, qzone: false, weibo: false };
  try { flags.wechat = ui.extWechat.isChecked() === true; } catch (e6) {}
  try { flags.moments = ui.extMoments.isChecked() === true; } catch (e7) {}
  try { flags.qq = ui.extQQ.isChecked() === true; } catch (e8) {}
  try { flags.qzone = ui.extQzone.isChecked() === true; } catch (e9) {}
  try { flags.weibo = ui.extWeibo.isChecked() === true; } catch (e10) {}

  var wechatTargets = [];
  var qqTargets = [];
  try { wechatTargets = dedupeStrings(splitTargets(ui.wechatTarget.text(), strictSep)); } catch (e11) { wechatTargets = []; }
  try { qqTargets = dedupeStrings(splitTargets(ui.qqTarget.text(), strictSep)); } catch (e12) { qqTargets = []; }

  var extPlan = buildExtPlan(flags, wechatTargets, qqTargets);
  if (flags.wechat && wechatTargets.length === 0) warnings.push("已开启微信好友但未填写微信接收人，已跳过");
  if (flags.qq && qqTargets.length === 0) warnings.push("已开启QQ好友但未填写QQ接收人，已跳过");
  if (warnings.length > 0) toast(warnings.join("；"));

  if (friends.length === 0 && extPlan.length === 0) {
    ui.run(function () { ui.status.setText("请填写好友昵称，或启用至少一个可执行的外部平台"); });
    toast("请填写好友昵称，或启用至少一个可执行的外部平台");
    return;
  }

  saveUiConfig();

  var cfg = {
    white: white,
    black: black,
    matchTitle: matchTitle,
    matchTag: matchTag,
    tagDetailFallback: tagDetailFallback,
    extPlan: extPlan,
    skipDuplicate: skipDuplicate
  };

  var whiteShow = white.length > 0 ? (white.slice(0, 12).join(" / ") + (white.length > 12 ? " …" : "")) : "（空，全发）";
  var blackShow = black.length > 0 ? (black.slice(0, 12).join(" / ") + (black.length > 12 ? " …" : "")) : "（空）";
  var summary = "白名单 " + white.length + " 词：" + whiteShow + "；黑名单 " + black.length + " 词：" + blackShow;

  stopFlag = false;
  autoRunning = true;
  setRunningUi(true);
  ui.run(function () {
    ui.status.setText("开始：共 " + friends.length + " 位好友，外部任务 " + extPlan.length +
      " 个，每个视频看 " + watchSec + " 秒，最多 " + maxShare + " 次；" + summary);
  });
  setVolumeKeyIntercept(true);
  startVolumeMonitor();
  threads.start(function () {
    try {
      run(friends, watchSec, maxShare, cfg);
    } finally {
      autoRunning = false;
      setVolumeKeyIntercept(false);
      volumeMonitorRunning = false;
      setRunningUi(false);
    }
  });
}

ui.start.click(function () { startAutomation(); });

ui.stop.click(function () {
  stopFlag = true;
  ui.run(function () { ui.status.setText("正在停止..."); });
  toast("正在停止");
});

ui.viewLog.click(function () { showLogDialog(); });

ui.clearHistory.click(function () {
  sharedHistory = [];
  saveSharedHistory();
  toast("已清空分享历史");
});

ui.openAcc.click(function () {
  try {
    app.startActivity({ action: "android.settings.ACCESSIBILITY_SETTINGS" });
  } catch (e) {
    toast("请手动到 设置→无障碍 开启本应用");
  }
});

// ================= 音量键停止 =================
// 运行期间拦截音量键（避免触发系统音量条），结束后恢复系统音量键功能
function setVolumeKeyIntercept(enabled) {
  try {
    var on = (enabled === true);
    events.setKeyInterceptionEnabled("volume_up", on);
    events.setKeyInterceptionEnabled("volume_down", on);
  } catch (e) { log("[音量键] 拦截设置失败：" + e); }
}
function readMusicVolume() {
  try {
    var v = device.getMusicVolume();
    if (typeof v === "number" && v >= 0) return v;
  } catch (e) {}
  return -1;
}
// 兜底：部分机型/系统上按键拦截与 onKeyDown 回调不触发，改为轮询媒体音量是否变化
function startVolumeMonitor() {
  var base = readMusicVolume();
  if (base < 0) {
    log("[音量键] 媒体音量轮询不可用，仅依赖按键监听");
    return;
  }
  volumeMonitorRunning = true;
  threads.start(function () {
    while (volumeMonitorRunning && autoRunning) {
      sleep(VOLUME_POLL_MS);
      if (!volumeMonitorRunning || !autoRunning) break;
      var now = readMusicVolume();
      if (now >= 0 && now !== base) {
        log("[音量键] 检测到媒体音量变化 " + base + " -> " + now);
        stopByVolumeKey();
        break;
      }
    }
    volumeMonitorRunning = false;
  });
}
function stopByVolumeKey() {
  if (!autoRunning || stopFlag) return;
  stopFlag = true;
  log("音量键触发停止");
  try { toast("音量键停止"); } catch (e) {}
  try { ui.run(function () { ui.status.setText("音量键触发停止，正在停止..."); }); } catch (e2) {}
}
try {
  events.observeKey();
  events.onKeyDown("volume_up", function () { stopByVolumeKey(); });
  events.onKeyDown("volume_down", function () { stopByVolumeKey(); });
  events.on("exit", function () {
    volumeMonitorRunning = false;
    autoRunning = false;
    setVolumeKeyIntercept(false);
  });
} catch (eVolKey) { log("[音量键] 监听初始化失败：" + eVolKey); }
