# 双拼、拼音与音标

三样东西其实是一条链：**汉语拼音**是普通话的记音方案，**双拼**是把拼音折叠到键盘上的高效映射，**英语音标**则是另一套语言的记音方案。本文按这三层依次展开。

带 ▶ 标记的内容可以直接点击播放发音。

## 0x01 双拼输入法

![搜狗双拼键位图](../_assets/img/qu_img/sougou_shuang_pin.png)

上图为搜狗双拼方案的按键对应关系：**橙色是声母，蓝色是韵母（组合）**。

### 全拼慢在哪

全拼把拼音的每个字母都敲出来，最长的音节要敲六键：

| 字 | 全拼 | 击键数 |
|---|---|---|
| 双 | shuang | 6 |
| 中 | zhong | 5 |
| 窗 | chuang | 6 |

汉语音节平均码长 2.6 个字母，加上翻页选词，效率就卡在这里。

### 双拼的原理

把**整个韵母折叠成一个键**，于是每个字固定两键：

```
声母 1 键 + 韵母 1 键 = 2 键
```

"双"就从 `shuang` 的 6 键变成 `UD` 的 2 键。代价是必须记住一张 26 键的映射表——这就是双拼唯一的学习成本，通常十分钟能背完，但要用一周才能形成肌肉记忆。

### 搜狗双拼键位表

| 键 | 声母 | 韵母 |
|---|---|---|
| Q | <span class="k-sm">q</span> | <span class="k-ym">iu</span> |
| W | <span class="k-sm">w</span> | <span class="k-ym">ia</span> / <span class="k-ym">ua</span> |
| E | <span class="k-sm">e</span> | — |
| R | <span class="k-sm">r</span> | <span class="k-ym">uan</span> / <span class="k-ym">er</span> |
| T | <span class="k-sm">t</span> | <span class="k-ym">ue</span> / <span class="k-ym">üe</span> |
| Y | <span class="k-sm">y</span> | <span class="k-ym">uai</span> / <span class="k-ym">ü</span> |
| U | <span class="k-sm">sh</span> | <span class="k-ym">u</span> |
| I | <span class="k-sm">ch</span> | <span class="k-ym">i</span> |
| O | — | <span class="k-ym">uo</span> |
| P | <span class="k-sm">p</span> | <span class="k-ym">un</span> / <span class="k-ym">ün</span> |
| A | <span class="k-sm">a</span> | — |
| S | <span class="k-sm">s</span> | <span class="k-ym">ong</span> / <span class="k-ym">iong</span> |
| D | <span class="k-sm">d</span> | <span class="k-ym">iang</span> / <span class="k-ym">uang</span> |
| F | <span class="k-sm">f</span> | <span class="k-ym">en</span> |
| G | <span class="k-sm">g</span> | <span class="k-ym">eng</span> |
| H | <span class="k-sm">h</span> | <span class="k-ym">ang</span> |
| J | <span class="k-sm">j</span> | <span class="k-ym">an</span> |
| K | <span class="k-sm">k</span> | <span class="k-ym">ao</span> |
| L | <span class="k-sm">l</span> | <span class="k-ym">ai</span> |
| ; | — | <span class="k-ym">ing</span> |
| Z | <span class="k-sm">z</span> | <span class="k-ym">ei</span> |
| X | <span class="k-sm">x</span> | <span class="k-ym">ie</span> |
| C | <span class="k-sm">c</span> | <span class="k-ym">iao</span> |
| V | <span class="k-sm">zh</span> | <span class="k-ym">ui</span> |
| B | <span class="k-sm">b</span> | <span class="k-ym">ou</span> |
| N | <span class="k-sm">n</span> | <span class="k-ym">in</span> |
| M | <span class="k-sm">m</span> | <span class="k-ym">ian</span> |

键位分布有三条规律，记住这三条就能自查：

1. **一个键只有一个韵母**的只有 `A`（a）、`E`（e）、`;`（ing）三个
2. **一个键占三个位置**（声母加两个韵母）的是 `W`、`S`、`D`、`R`、`T`、`Y` 六个
3. 其余每键都是"声母 + 一个韵母"或"单个韵母"两个位置

### 三条必须单独记的规则

1. **zh / ch / sh 占用三个元音键**：`zh = V`、`ch = I`、`sh = U`。因为汉语里 zh/ch/sh 之后不可能直接跟 i/u，这三个键闲置，正好征用。
2. **ü 系列全部打 v**：ü 在 `Y`、üe 在 `T`、ün 与 un 共用 `P`、üan 与 uan 共用 `R`。键盘上没有 ü，一律打 v 顶上。
3. **ing 在分号键**：`;`。手机上分号被替换——九键用"1 分词"，全键盘用 `` ` ``。

### 零声母：用 O 顶位

a、o、e 开头的音节没有声母，双拼统一用 **O 键当"虚声母"**占位，第二键才是韵母：

| 音节 | 编码 | 音节 | 编码 |
|---|---|---|---|
| a | OA | an | OJ |
| o | OO | en | OF |
| e | OE | ang | OH |
| ai | OL | eng | OG |
| ei | OZ | er | OR |
| ao | OK | ou | OB |

注意这里是**统一加 O**，不是"韵母首字母"。所以"爱"是 `OL` 而不是 `AL`。

### 打几个字试试

| 字 | 拼音 | 拆分 | 编码 |
|---|---|---|---|
| 双 | shuang | sh + uang | UD |
| 窗 | chuang | ch + uang | ID |
| 中 | zhong | zh + ong | VS |
| 拼 | pin | p + in | PN |
| 学 | xue | x + üe | XT |
| 卷 | juan | j + üan | JR |
| 云 | yun | y + ün | YP |
| 爱 | ai | 零声母 + ai | OL |
| 昂 | ang | 零声母 + ang | OH |

对照全拼打一遍，手感差别立刻能感觉到。

### 一个口诀记住整张表

> 秋娃丫，额软儿，越域外，书痴我晕；阿怂恿，汪洋愤，更航安，考来应；贼邪要，追殴您焉。

口诀的每个字落在对应键上：秋(Q)、娃丫(W)、额(E)、软儿(R)、越(T)、域外(Y)、书(U)、痴(I)、我(O)、晕(P)、阿(A)、怂恿(S)、汪洋(D)、愤(F)、更(G)、航(H)、安(J)、考(K)、来(L)、应(;)、贼(Z)、邪(X)、要(C)、追(V)、殴(B)、您(N)、焉(M)。

### 指法上去哪几根手指

双拼不改变标准指法，只是让高频韵母集中在食指与中指区（J、K、L、M、N），长期打字负荷比全拼均匀得多。

| 手指 | 左手 | 右手 |
|---|---|---|
| 小指 | Q A Z | P ; / |
| 无名指 | W S X | O L |
| 中指 | E D C | I K |
| 食指 | R F V T G B | Y H N U J M |

## 0x02 汉语拼音字母表

拼音用 26 个拉丁字母，但一个字母有**两套读音**，这是最容易混淆的地方：

- **名称音**：字母本身叫什么，如 b 读 bê、c 读 cê。广播里念字母表、报车牌时用
- **呼读音**：这个字母在拼写里发什么音，如 b 读"玻"、c 读"雌"。教学里用

### 26 个字母

| 大写 | 小写 | 名称音 | 呼读音（点击发音） |
|---|---|---|---|
| A | a | <span class="ipa">/a/</span> | <span class="say" data-src="py-y-a.mp3">啊</span> |
| B | b | <span class="ipa">/pɛ/</span> | <span class="say" data-src="py-s-b.mp3">玻</span> |
| C | c | <span class="ipa">/tsʰɛ/</span> | <span class="say" data-src="py-s-c.mp3">雌</span> |
| D | d | <span class="ipa">/tɛ/</span> | <span class="say" data-src="py-s-d.mp3">得</span> |
| E | e | <span class="ipa">/ɤ/</span> | <span class="say" data-src="py-y-e.mp3">鹅</span> |
| F | f | <span class="ipa">/ɛf/</span> | <span class="say" data-src="py-s-f.mp3">佛</span> |
| G | g | <span class="ipa">/kɛ/</span> | <span class="say" data-src="py-s-g.mp3">哥</span> |
| H | h | <span class="ipa">/xa/</span> | <span class="say" data-src="py-s-h.mp3">喝</span> |
| I | i | <span class="ipa">/i/</span> | <span class="say" data-src="py-y-i.mp3">衣</span> |
| J | j | <span class="ipa">/tɕiɛ/</span> | <span class="say" data-src="py-s-j.mp3">基</span> |
| K | k | <span class="ipa">/kʰɛ/</span> | <span class="say" data-src="py-s-k.mp3">科</span> |
| L | l | <span class="ipa">/ɛl/</span> | <span class="say" data-src="py-s-l.mp3">勒</span> |
| M | m | <span class="ipa">/ɛm/</span> | <span class="say" data-src="py-s-m.mp3">摸</span> |
| N | n | <span class="ipa">/nɛ/</span> | <span class="say" data-src="py-s-n.mp3">讷</span> |
| O | o | <span class="ipa">/o/</span> | <span class="say" data-src="py-y-o.mp3">喔</span> |
| P | p | <span class="ipa">/pʰɛ/</span> | <span class="say" data-src="py-s-p.mp3">坡</span> |
| Q | q | <span class="ipa">/tɕʰiɯ/</span> | <span class="say" data-src="py-s-q.mp3">欺</span> |
| R | r | <span class="ipa">/aɻ/</span> | <span class="say" data-src="py-s-r.mp3">日</span> |
| S | s | <span class="ipa">/ɛs/</span> | <span class="say" data-src="py-s-s.mp3">思</span> |
| T | t | <span class="ipa">/tʰɛ/</span> | <span class="say" data-src="py-s-t.mp3">特</span> |
| U | u | <span class="ipa">/u/</span> | <span class="say" data-src="py-y-u.mp3">乌</span> |
| V | v | <span class="ipa">/vɛ/</span> | — |
| W | w | <span class="ipa">/wa/</span> | <span class="say" data-src="py-s-w.mp3">乌</span> |
| X | x | <span class="ipa">/ɕi/</span> | <span class="say" data-src="py-s-x.mp3">西</span> |
| Y | y | <span class="ipa">/ja/</span> | <span class="say" data-src="py-s-y.mp3">衣</span> |
| Z | z | <span class="ipa">/tsɛ/</span> | <span class="say" data-src="py-s-z.mp3">资</span> |

V 是个特殊情况：汉语拼音里它只用来拼写外来语、少数民族语言和方言，普通话没有它的音位，所以名称音是 vê 而没有呼读音。

> 这 26 个字母在**英语**里的念法完全是另一套（b 念 <span class="ipa">/biː/</span>，不是 bê），见第 3 节的字母表。

### 声母 23 个

| 发音部位 | 声母与呼读音 |
|---|---|
| 双唇 / 唇齿 | <span class="say" data-src="py-s-b.mp3">b 玻</span>　<span class="say" data-src="py-s-p.mp3">p 坡</span>　<span class="say" data-src="py-s-m.mp3">m 摸</span>　<span class="say" data-src="py-s-f.mp3">f 佛</span> |
| 舌尖中 | <span class="say" data-src="py-s-d.mp3">d 得</span>　<span class="say" data-src="py-s-t.mp3">t 特</span>　<span class="say" data-src="py-s-n.mp3">n 讷</span>　<span class="say" data-src="py-s-l.mp3">l 勒</span> |
| 舌根 | <span class="say" data-src="py-s-g.mp3">g 哥</span>　<span class="say" data-src="py-s-k.mp3">k 科</span>　<span class="say" data-src="py-s-h.mp3">h 喝</span> |
| 舌面 | <span class="say" data-src="py-s-j.mp3">j 基</span>　<span class="say" data-src="py-s-q.mp3">q 欺</span>　<span class="say" data-src="py-s-x.mp3">x 西</span> |
| 翘舌 | <span class="say" data-src="py-s-zh.mp3">zh 知</span>　<span class="say" data-src="py-s-ch.mp3">ch 吃</span>　<span class="say" data-src="py-s-sh.mp3">sh 诗</span>　<span class="say" data-src="py-s-r.mp3">r 日</span> |
| 平舌 | <span class="say" data-src="py-s-z.mp3">z 资</span>　<span class="say" data-src="py-s-c.mp3">c 疵</span>　<span class="say" data-src="py-s-s.mp3">s 思</span> |
| 半元音 | <span class="say" data-src="py-s-y.mp3">y 衣</span>　<span class="say" data-src="py-s-w.mp3">w 乌</span> |


### 韵母 24 个

**单韵母 6**

<span class="say" data-src="py-y-a.mp3">a 啊</span>　<span class="say" data-src="py-y-o.mp3">o 喔</span>　<span class="say" data-src="py-y-e.mp3">e 鹅</span>　<span class="say" data-src="py-y-i.mp3">i 衣</span>　<span class="say" data-src="py-y-u.mp3">u 乌</span>　<span class="say" data-src="py-y-v.mp3">ü 迂</span>

**复韵母 9**

<span class="say" data-src="py-y-ai.mp3">ai 哀</span>　<span class="say" data-src="py-y-ei.mp3">ei 诶</span>　<span class="say" data-src="py-y-ui.mp3">ui 威</span>　<span class="say" data-src="py-y-ao.mp3">ao 熬</span>　<span class="say" data-src="py-y-ou.mp3">ou 欧</span>　<span class="say" data-src="py-y-iu.mp3">iu 优</span>　<span class="say" data-src="py-y-ie.mp3">ie 耶</span>　<span class="say" data-src="py-y-ve.mp3">üe 约</span>　<span class="say" data-src="py-y-er.mp3">er 儿</span>

**鼻韵母 9**

<span class="say" data-src="py-y-an.mp3">an 安</span>　<span class="say" data-src="py-y-en.mp3">en 恩</span>　<span class="say" data-src="py-y-in.mp3">in 因</span>　<span class="say" data-src="py-y-un.mp3">un 温</span>　<span class="say" data-src="py-y-vn.mp3">ün 晕</span>　<span class="say" data-src="py-y-ang.mp3">ang 昂</span>　eng（无常用汉字）　<span class="say" data-src="py-y-ing.mp3">ing 英</span>　<span class="say" data-src="py-y-ong.mp3">ong 翁</span>

> **关于音频**：拼音部分用单字朗读，字本身带声调（如"讷"读 nè），而课堂上的呼读音更短更轻。听的时候抓住**声母的发音部位**和**韵母的口形**，不要被声调干扰。eng 单独念没有常用汉字对应，故不提供音频。


> 这 24 个是**教学口径**的统计。实际上拼音方案里还包含 iang、uang、iong、üan 这类带介音的韵母，所以双拼的键位表覆盖的韵母数量比 24 多——这也是第 1 节那张表看起来比"24 韵母"更复杂的原因。

### 音节结构

```
声母 + 韵母 + 声调
zh  + ong  + 阴平  →  zhōng（中）
```

声调四个加轻声，标在韵母的主元音上：

| 声调 | 符号 | 例 |
|---|---|---|
| 阴平 | ˉ | mā |
| 阳平 | ˊ | má |
| 上声 | ˇ | mǎ |
| 去声 | ˋ | mà |
| 轻声 | 无 | ma |

### 拼音的发明史（按时间顺序）

#### 汉字为什么需要注音

汉字是**表意文字**：字形承载意义，本身不直接表示读音。古人遇到不会读的字，需要一套"注音"手段：

- **直音**：用一个同音字注另一个字，如"嵩，读松"——但同音字不好找
- **反切**：用两个汉字拼一个字的读音，取上字的**声母**、下字的**韵母和声调**，如"练，朗甸切"（朗的声母 l + 甸的韵母 ian）

反切诞生于**东汉（约 2 世纪）**，比字母拼写早了一千五百多年，一直用到民国。但它终究是"用汉字注汉字"，普通人依然难学——要"拼音化"，必须等字母文字传入中国。

```mermaid
timeline
    title 汉字注音的发展史
    东汉 : 反切注音法诞生
    1605 年 : 利玛窦用拉丁字母拼写汉语
    1626 年 : 金尼阁西儒耳目资
    1867 年 : 威妥玛拼音问世
    1906 年 : 邮政式拼音用于地名
    1913 年 : 注音符号制定
    1928 年 : 国语罗马字公布
    1931 年 : 拉丁化新文字运动
    1958 年 : 汉语拼音方案公布
    1982 年 : 汉语拼音成为国际标准
```

#### 16 世纪：传教士的尝试

- **1605 年**，意大利传教士**利玛窦**（Matteo Ricci）出版《西字奇迹》，第一次系统地用**拉丁字母**为汉字注音——这是汉字"拼音化"的起点
- **1626 年**，法国传教士**金尼阁**（Nicolas Trigault）出版《西儒耳目资》，这是第一部完整的拉丁字母拼音方案，用 29 个字母拼写汉字

传教士们是为了学汉语方便传教，但他们的工作证明了：**汉字可以用字母拼出来**。

#### 19 世纪：威妥玛拼音与邮政式拼音

- **1867 年**，英国外交官**威妥玛**（Thomas Wade）编写《语言自迩集》，用拉丁字母拼写汉语；后来**翟理斯**（Herbert Giles）修订，成为"**威妥玛-翟理斯拼音**"，是 19 世纪末到 20 世纪中叶西方拼写汉语的标准
- **1906 年**，清末邮政系统确定**邮政式拼音**用于地名——今天还能在旧地图、旧译名里看到：Peking（北京）、Tsingtao（青岛）、Kiangsu（江苏）

#### 20 世纪上半叶：中国自己的注音尝试

- **1913 年**，民国教育部制定**注音符号**，1918 年公布：用汉字偏旁改造出 ㄅㄆㄇㄈ 等 37 个符号，至今仍在台湾使用
- **1928 年**，**赵元任**等制定**国语罗马字**（国罗），用字母拼法的变化表示声调
- **1931 年**，**瞿秋白、吴玉章**等在苏联海参崴制定"**拉丁化新文字**"（北拉），目标是直接用字母文字代替汉字

#### 1958 年：汉语拼音方案

1955 年，中国文字改革委员会成立拼音方案委员会（**周有光**是核心设计者之一），**1958 年 2 月 11 日**全国人大批准《**汉语拼音方案**》——这就是我们今天用的拼音：

- 用 **26 个拉丁字母**（不新增字母），教学上归纳为 **23 个声母、24 个韵母**，声调用符号标注（ā á ǎ à）
- 定位是"给汉字注音和拼写普通话的**工具**"，不取代汉字本身
- 1977 年联合国地名标准化会议采用，**1982 年成为 ISO 7098 国际标准**——从此世界上拼写汉语，用的是汉语拼音而不是威妥玛拼音

#### 同一个"中"字，各种拼法

| 时代 | 方案 | "中"的拼法 |
|---|---|---|
| 东汉 | 反切 | 陟弓切 |
| 1867 | 威妥玛拼音 | chung |
| 1913 | 注音符号 | ㄓㄨㄥ |
| 1958 | 汉语拼音 | zhōng |

#### 全拼与双拼的关系

- **全拼**：把拼音的每一个字母都敲出来，如"中"要敲 z-h-o-n-g 五个键
- **双拼**：把**声母**和**韵母**各用一个键表示，任何字最多敲两键——正是本篇开头那张图做的事：23 个声母 + 全部韵母，映射到 26 个按键上
- 所以，没有 1958 年的汉语拼音方案，就没有今天的全拼、双拼输入法——输入法本质上就是"拼音 → 汉字"的翻译器

## 0x03 英语字母与音标表

### 音素、元音、辅音

自然语流里，不能再往下切的最小单位叫**音素**（*phoneme*）。英语的音素分**元音**（*vowels*）和**辅音**（*consonants*）两类；**音标**（*phonetics*）就是给每个音素配一个专属符号的记法系统。

本文的标注取自《剑桥英语发音词典》（*Cambridge English Pronouncing Dictionary*，简称 **CEPD**）。它同时给两套写法：

| | 英式英语 | 美式英语 |
|---|---|---|
| 体系 | **D.J. 音标**（Daniel Jones 一脉） | 国际音标 **IPA**，针对美语做过优化 |
| 元音 | 24 | 27 |
| 辅音 | 28 | 29 |

CEPD 对美式 IPA 的四处"优化"：

- ə 的长短两版**儿化音**分别记作 <span class="ipa">ɚ</span> 和 <span class="ipa">ɝː</span>，而不是拼成 <span class="ipa">ər</span> / <span class="ipa">ɜr</span>
- 以 ə 收尾的双元音、三元音，尾巴那个 ə 换成 r：<span class="ipa">ɪə → ɪr</span>、<span class="ipa">aʊə → aʊr</span>
- 短元音 <span class="ipa">ɒ</span> 在美式里并入 <span class="ipa">ɑː</span>
- t 多一个**弹舌音**版本 <span class="ipa">t̬</span>：city 里的 t，美式念得像 dd

国内教材那套 48 音标是**英式 DJ 的简化版**（20 元音 + 28 辅音），区别在下面《48 音标去哪了》一节交代。

下面每行有**两个**可点的地方，英式、美式各一条音轨：

- 点**音标**（如 <span class="ipa">/ə/</span>）→ 单独读这个音素，是剥离了词和声调的纯音；
- 点**例词**（如 about）→ 读整个词，听它在语流里的样子。

先听音素抓口型和位置，再听整词对上节奏，顺序别反过来。

### 英文字母怎么念

英语一共 26 个**字母**（*letters*），各有大小写。欧洲语言里，英语少见地不用**修饰符**（*diacritics*，即字母上附加的区分符号，如 â、é、ç）。

字母的**名称音**和它在单词里的读音不是一回事：b 本身念 <span class="ipa">/biː/</span>，进到词里却是 <span class="ipa">/b/</span>。下表是名称音（点 IPA 听），右列是北约（NATO）代码词：

| 大写 | 小写 | 名称音 | 北约代码词 |
|---|---|---|---|
| A | a | <span class="say" data-src="abc-a.mp3"><span class="ipa">/eɪ/</span></span> | <span class="say" data-src="nato-alpha.mp3">Alpha</span> <span class="ipa">/ˈælfə/</span> |
| B | b | <span class="say" data-src="abc-b.mp3"><span class="ipa">/biː/</span></span> | <span class="say" data-src="nato-bravo.mp3">Bravo</span> <span class="ipa">/ˈbrɑːvoʊ/</span> |
| C | c | <span class="say" data-src="abc-c.mp3"><span class="ipa">/siː/</span></span> | <span class="say" data-src="nato-charlie.mp3">Charlie</span> <span class="ipa">/ˈtʃɑːrli/</span> |
| D | d | <span class="say" data-src="abc-d.mp3"><span class="ipa">/diː/</span></span> | <span class="say" data-src="nato-delta.mp3">Delta</span> <span class="ipa">/ˈdeltə/</span> |
| E | e | <span class="say" data-src="abc-e.mp3"><span class="ipa">/iː/</span></span> | <span class="say" data-src="nato-echo.mp3">Echo</span> <span class="ipa">/ˈekoʊ/</span> |
| F | f | <span class="say" data-src="abc-f.mp3"><span class="ipa">/ef/</span></span> | <span class="say" data-src="nato-foxtrot.mp3">Foxtrot</span> <span class="ipa">/ˈfɔːkstrɒt/</span> |
| G | g | <span class="say" data-src="abc-g.mp3"><span class="ipa">/dʒiː/</span></span> | <span class="say" data-src="nato-golf.mp3">Golf</span> <span class="ipa">/ɡɑːf/</span> |
| H | h | <span class="say" data-src="abc-h.mp3"><span class="ipa">/eɪtʃ/</span></span> | <span class="say" data-src="nato-hotel.mp3">Hotel</span> <span class="ipa">/hoʊˈtel/</span> |
| I | i | <span class="say" data-src="abc-i.mp3"><span class="ipa">/aɪ/</span></span> | <span class="say" data-src="nato-india.mp3">India</span> <span class="ipa">/ˈɪndiə/</span> |
| J | j | <span class="say" data-src="abc-j.mp3"><span class="ipa">/dʒeɪ/</span></span> | <span class="say" data-src="nato-juliet.mp3">Juliet</span> <span class="ipa">/ˈdʒuːliət/</span> |
| K | k | <span class="say" data-src="abc-k.mp3"><span class="ipa">/keɪ/</span></span> | <span class="say" data-src="nato-kilo.mp3">Kilo</span> <span class="ipa">/ˈkiːloʊ/</span> |
| L | l | <span class="say" data-src="abc-l.mp3"><span class="ipa">/el/</span></span> | <span class="say" data-src="nato-lima.mp3">Lima</span> <span class="ipa">/ˈliːmə/</span> |
| M | m | <span class="say" data-src="abc-m.mp3"><span class="ipa">/em/</span></span> | <span class="say" data-src="nato-mike.mp3">Mike</span> <span class="ipa">/maɪk/</span> |
| N | n | <span class="say" data-src="abc-n.mp3"><span class="ipa">/en/</span></span> | <span class="say" data-src="nato-november.mp3">November</span> <span class="ipa">/noʊˈvembɚ/</span> |
| O | o | <span class="say" data-src="abc-o.mp3"><span class="ipa">/oʊ/</span></span> | <span class="say" data-src="nato-oscar.mp3">Oscar</span> <span class="ipa">/ˈɑːskɑːr/</span> |
| P | p | <span class="say" data-src="abc-p.mp3"><span class="ipa">/piː/</span></span> | <span class="say" data-src="nato-papa.mp3">Papa</span> <span class="ipa">/ˈpɑːpɑ/</span> |
| Q | q | <span class="say" data-src="abc-q.mp3"><span class="ipa">/kjuː/</span></span> | <span class="say" data-src="nato-quebec.mp3">Quebec</span> <span class="ipa">/kwəˈbek/</span> |
| R | r | <span class="say" data-src="abc-r.mp3"><span class="ipa">/ɑːr/</span></span> | <span class="say" data-src="nato-romeo.mp3">Romeo</span> <span class="ipa">/ˈroʊmioʊ/</span> |
| S | s | <span class="say" data-src="abc-s.mp3"><span class="ipa">/es/</span></span> | <span class="say" data-src="nato-sierra.mp3">Sierra</span> <span class="ipa">/siˈerə/</span> |
| T | t | <span class="say" data-src="abc-t.mp3"><span class="ipa">/tiː/</span></span> | <span class="say" data-src="nato-tango.mp3">Tango</span> <span class="ipa">/ˈtæŋɡoʊ/</span> |
| U | u | <span class="say" data-src="abc-u.mp3"><span class="ipa">/juː/</span></span> | <span class="say" data-src="nato-uniform.mp3">Uniform</span> <span class="ipa">/ˈjuːnəfɔːrm/</span> |
| V | v | <span class="say" data-src="abc-v.mp3"><span class="ipa">/viː/</span></span> | <span class="say" data-src="nato-victor.mp3">Victor</span> <span class="ipa">/ˈvɪktɚ/</span> |
| W | w | <span class="say" data-src="abc-w.mp3"><span class="ipa">/ˈdʌbəljuː/</span></span> | <span class="say" data-src="nato-whiskey.mp3">Whiskey</span> <span class="ipa">/ˈwɪskiː/</span> |
| X | x | <span class="say" data-src="abc-x.mp3"><span class="ipa">/eks/</span></span> | <span class="say" data-src="nato-xray.mp3">X-ray</span> <span class="ipa">/ˈeks.reɪ/</span> |
| Y | y | <span class="say" data-src="abc-y.mp3"><span class="ipa">/waɪ/</span></span> | <span class="say" data-src="nato-yankee.mp3">Yankee</span> <span class="ipa">/ˈjæŋkiː/</span> |
| Z | z | <span class="say" data-src="abc-z.mp3"><span class="ipa">/ziː/</span></span> | <span class="say" data-src="nato-zulu.mp3">Zulu</span> <span class="ipa">/ˈzuːluː/</span> |

Z 是唯一一个英式、美式读法不同的字母：上表按美式 <span class="ipa">/ziː/</span>，英式念 <span class="say" data-src="abc-z-uk.mp3"><span class="ipa">/zed/</span></span>。

> 北约代码词是为"只靠语音"的场合准备的：军事、航空、无线电、电话报编号。说 "B as in Bravo" 就不会被听成 D 或 V。

> 同一个字母，中英两套读法完全不同：拼音里 b 是 bê <span class="ipa">/pɛ/</span>、呼读音"玻"（见第 2 节），英语里是 <span class="ipa">/biː/</span>。别把拼音字母表的念法搬到英语上。

### 元音（英 24 / 美 27）

按 CEPD 的编排：先央元音，再按舌位成对铺开，最后是双元音和三元音。表里"美式"一栏为 — 的，是美式多出来的音位。

| 英式 D.J. | 英式例词 | 美式 IPA | 美式例词 | 要点 |
|---|---|---|---|---|
| <span class="say say-ph" data-src="ph-uk-above.mp3"><span class="ipa">/ə/</span></span> | <span class="say" data-src="br-about.mp3">about</span> | <span class="say say-ph" data-src="ph-us-above.mp3"><span class="ipa">/ə/</span></span> | <span class="say" data-src="am-about.mp3">about</span> | 弱读央元音，最松最短 |
| — | — | <span class="say say-ph" data-src="ph-us-mother.mp3"><span class="ipa">/ɚ/</span></span> | <span class="say" data-src="am-worker.mp3">worker</span> | 美式词尾 -er：儿化 + 卷舌 |
| <span class="say say-ph" data-src="ph-uk-bird.mp3"><span class="ipa">/ɜː/</span></span> | <span class="say" data-src="br-worker.mp3">worker</span> | <span class="say say-ph" data-src="ph-us-bird.mp3"><span class="ipa">/ɝː/</span></span> | <span class="say" data-src="am-worker.mp3">worker</span> | 央元音长音；美式卷舌 |
| <span class="say say-ph" data-src="ph-uk-cup.mp3"><span class="ipa">/ʌ/</span></span> | <span class="say" data-src="br-but.mp3">but</span> | <span class="say say-ph" data-src="ph-us-cup.mp3"><span class="ipa">/ʌ/</span></span> | <span class="say" data-src="am-but.mp3">but</span> | 中低短元音，不圆唇 |
| <span class="say say-ph" data-src="ph-uk-father.mp3"><span class="ipa">/ɑː/</span></span> | <span class="say" data-src="br-father.mp3">father</span> | <span class="say say-ph" data-src="ph-us-father.mp3"><span class="ipa">/ɑː/</span></span> | <span class="say" data-src="am-father.mp3">father</span> | 后低长元音，口腔张开 |
| — | — | <span class="say say-ph" data-src="ph-us-card.mp3"><span class="ipa">/ɑːr/</span></span> | <span class="say" data-src="am-card.mp3">card</span> | 美式 ɑː + 卷舌 |
| <span class="say say-ph" data-src="ph-uk-ship.mp3"><span class="ipa">/ɪ/</span></span> | <span class="say" data-src="br-this.mp3">this</span> | <span class="say say-ph" data-src="ph-us-ship.mp3"><span class="ipa">/ɪ/</span></span> | <span class="say" data-src="am-this.mp3">this</span> | 前高短元音，肌肉放松 |
| <span class="say say-ph" data-src="ph-uk-sheep.mp3"><span class="ipa">/iː/</span></span> | <span class="say" data-src="br-tree.mp3">tree</span> | <span class="say say-ph" data-src="ph-us-sheep.mp3"><span class="ipa">/iː/</span></span> | <span class="say" data-src="am-tree.mp3">tree</span> | 前高长元音，嘴角拉开 |
| <span class="say say-ph" data-src="ph-uk-happy.mp3"><span class="ipa">/i/</span></span> | <span class="say" data-src="br-city.mp3">city</span> | <span class="say say-ph" data-src="ph-us-happy.mp3"><span class="ipa">/i/</span></span> | <span class="say" data-src="am-city.mp3">city</span> | 词尾弱化，短而松 |
| <span class="say say-ph" data-src="ph-uk-ear.mp3"><span class="ipa">/ɪə/</span></span> | <span class="say" data-src="br-idea.mp3">idea</span> | <span class="say say-ph" data-src="ph-us-ear.mp3"><span class="ipa">/ɪr/</span></span> | <span class="say" data-src="am-gear.mp3">gear</span> | 英式 ɪ+ə；美式 ɪ+卷舌 |
| <span class="say say-ph" data-src="ph-uk-foot.mp3"><span class="ipa">/ʊ/</span></span> | <span class="say" data-src="br-foot.mp3">foot</span> | <span class="say say-ph" data-src="ph-us-foot.mp3"><span class="ipa">/ʊ/</span></span> | <span class="say" data-src="am-foot.mp3">foot</span> | 后高短元音，圆唇放松 |
| <span class="say say-ph" data-src="ph-uk-situation.mp3"><span class="ipa">/u/</span></span> | <span class="say" data-src="br-situation.mp3">situation</span> | <span class="say say-ph" data-src="ph-us-situation.mp3"><span class="ipa">/u/</span></span> | <span class="say" data-src="am-situation.mp3">situation</span> | 元音之间的弱化 u |
| <span class="say say-ph" data-src="ph-uk-blue.mp3"><span class="ipa">/uː/</span></span> | <span class="say" data-src="br-moon.mp3">moon</span> | <span class="say say-ph" data-src="ph-us-blue.mp3"><span class="ipa">/uː/</span></span> | <span class="say" data-src="am-moon.mp3">moon</span> | 后高长元音，圆唇收紧 |
| <span class="say say-ph" data-src="ph-uk-pure.mp3"><span class="ipa">/ʊə/</span></span> | <span class="say" data-src="br-pure.mp3">pure</span> | <span class="say say-ph" data-src="ph-us-pure.mp3"><span class="ipa">/ʊr/</span></span> | <span class="say" data-src="am-pure.mp3">pure</span> | 英式 ʊ+ə；美式 ʊ+卷舌 |
| <span class="say say-ph" data-src="ph-uk-head.mp3"><span class="ipa">/e/</span></span> | <span class="say" data-src="br-check.mp3">check</span> | <span class="say say-ph" data-src="ph-us-head.mp3"><span class="ipa">/e/</span></span> | <span class="say" data-src="am-check.mp3">check</span> | 前半高，开口略大于 ɪ |
| <span class="say say-ph" data-src="ph-uk-hat.mp3"><span class="ipa">/æ/</span></span> | <span class="say" data-src="br-thank.mp3">thank</span> | <span class="say say-ph" data-src="ph-us-hat.mp3"><span class="ipa">/æ/</span></span> | <span class="say" data-src="am-thank.mp3">thank</span> | 前低，下颌明显下垂 |
| <span class="say say-ph" data-src="ph-uk-hair.mp3"><span class="ipa">/eə/</span></span> | <span class="say" data-src="br-air.mp3">air</span> | <span class="say say-ph" data-src="ph-us-hair.mp3"><span class="ipa">/er/</span></span> | <span class="say" data-src="am-air.mp3">air</span> | 英式 e+ə；美式 e+卷舌 |
| <span class="say say-ph" data-src="ph-uk-sock.mp3"><span class="ipa">/ɒ/</span></span> | <span class="say" data-src="br-dog.mp3">dog</span> | <span class="say say-ph" data-src="ph-us-father.mp3"><span class="ipa">/ɑː/</span></span> | <span class="say" data-src="am-dog.mp3">dog</span> | 英式短圆唇；美式并入 ɑː |
| <span class="say say-ph" data-src="ph-uk-horse.mp3"><span class="ipa">/ɔː/</span></span> | <span class="say" data-src="br-redraw.mp3">redraw</span> | <span class="say say-ph" data-src="ph-us-horse.mp3"><span class="ipa">/ɔː/</span></span> | <span class="say" data-src="am-redraw.mp3">redraw</span> | 后中长元音，圆唇突出 |
| — | — | <span class="say say-ph" data-src="ph-us-ho_rse.mp3"><span class="ipa">/ɔːr/</span></span> | <span class="say" data-src="am-shore.mp3">shore</span> | 美式 ɔː + 卷舌 |
| <span class="say say-ph" data-src="ph-uk-eye.mp3"><span class="ipa">/aɪ/</span></span> | <span class="say" data-src="br-dry.mp3">dry</span> | <span class="say say-ph" data-src="ph-us-eye.mp3"><span class="ipa">/aɪ/</span></span> | <span class="say" data-src="am-dry.mp3">dry</span> | a → ɪ |
| <span class="say say-ph" data-src="ph-uk-fire.mp3"><span class="ipa">/aɪə/</span></span> | <span class="say" data-src="br-fire.mp3">fire</span> | <span class="say say-ph" data-src="ph-us-fire.mp3"><span class="ipa">/aɪr/</span></span> | <span class="say" data-src="am-fire.mp3">fire</span> | 英式三元音；美式以 r 收尾 |
| <span class="say say-ph" data-src="ph-uk-day_002.mp3"><span class="ipa">/eɪ/</span></span> | <span class="say" data-src="br-take.mp3">take</span> | <span class="say say-ph" data-src="ph-us-day_002.mp3"><span class="ipa">/eɪ/</span></span> | <span class="say" data-src="am-take.mp3">take</span> | e → ɪ |
| <span class="say say-ph" data-src="ph-uk-boy.mp3"><span class="ipa">/ɔɪ/</span></span> | <span class="say" data-src="br-voice.mp3">voice</span> | <span class="say say-ph" data-src="ph-us-boy.mp3"><span class="ipa">/ɔɪ/</span></span> | <span class="say" data-src="am-voice.mp3">voice</span> | ɔ → ɪ |
| <span class="say say-ph" data-src="ph-uk-mouth.mp3"><span class="ipa">/aʊ/</span></span> | <span class="say" data-src="br-how.mp3">how</span> | <span class="say say-ph" data-src="ph-us-mouth.mp3"><span class="ipa">/aʊ/</span></span> | <span class="say" data-src="am-how.mp3">how</span> | a → ʊ |
| <span class="say say-ph" data-src="ph-uk-hour.mp3"><span class="ipa">/aʊə/</span></span> | <span class="say" data-src="br-hour.mp3">hour</span> | <span class="say say-ph" data-src="ph-us-hour.mp3"><span class="ipa">/aʊr/</span></span> | <span class="say" data-src="am-hour.mp3">hour</span> | 英式三元音；美式 aʊ + 卷舌 |
| <span class="say say-ph" data-src="ph-uk-nose.mp3"><span class="ipa">/əʊ/</span></span> | <span class="say" data-src="br-nose.mp3">nose</span> | <span class="say say-ph" data-src="ph-us-nose.mp3"><span class="ipa">/oʊ/</span></span> | <span class="say" data-src="am-nose.mp3">nose</span> | 英式 ə→ʊ；美式 o→ʊ |

三点读法上的归纳：

- **儿化是美式的系统差异**，不是个别词。凡拼写里有 r 且后面不接元音，美式都卷舌；CEPD 干脆把这批音位单列成 <span class="ipa">ɚ ɝː ɑːr ɔːr ɪr ʊr er aɪr aʊr</span>。
- <span class="ipa">/i/</span> 和 <span class="ipa">/u/</span> 是不带长度符号的"弱版"，只在词尾或元音之间出现（cit**y**、sit**u**ation）。
- 英式的 <span class="ipa">ɪə eə ʊə</span> 在美式里一律变成"元音 + r"，所以美式没有真正的三元音。

### 辅音（英 28 / 美 29）

| 英式 D.J. | 英式例词 | 美式 IPA | 美式例词 | 发音方式 |
|---|---|---|---|---|
| <span class="say say-ph" data-src="ph-uk-pen.mp3"><span class="ipa">/p/</span></span> | <span class="say" data-src="br-poor.mp3">poor</span> | <span class="say say-ph" data-src="ph-us-pen.mp3"><span class="ipa">/p/</span></span> | <span class="say" data-src="am-poor.mp3">poor</span> | 双唇爆破，清 |
| <span class="say say-ph" data-src="ph-uk-book.mp3"><span class="ipa">/b/</span></span> | <span class="say" data-src="br-but.mp3">but</span> | <span class="say say-ph" data-src="ph-us-book.mp3"><span class="ipa">/b/</span></span> | <span class="say" data-src="am-but.mp3">but</span> | 双唇爆破，浊 |
| <span class="say say-ph" data-src="ph-uk-town.mp3"><span class="ipa">/t/</span></span> | <span class="say" data-src="br-take.mp3">take</span> | <span class="say say-ph" data-src="ph-us-town.mp3"><span class="ipa">/t/</span></span> | <span class="say" data-src="am-take.mp3">take</span> | 齿龈爆破，清 |
| — | — | <span class="say say-ph" data-src="ph-us-cutting.mp3"><span class="ipa">/t̬/</span></span> | <span class="say" data-src="am-city.mp3">city</span> | 美式弹舌，两个元音之间 |
| <span class="say say-ph" data-src="ph-uk-day_001.mp3"><span class="ipa">/d/</span></span> | <span class="say" data-src="br-dog.mp3">dog</span> | <span class="say say-ph" data-src="ph-us-day_001.mp3"><span class="ipa">/d/</span></span> | <span class="say" data-src="am-dog.mp3">dog</span> | 齿龈爆破，浊 |
| <span class="say say-ph" data-src="ph-uk-cat.mp3"><span class="ipa">/k/</span></span> | <span class="say" data-src="br-card.mp3">card</span> | <span class="say say-ph" data-src="ph-us-cat.mp3"><span class="ipa">/k/</span></span> | <span class="say" data-src="am-card.mp3">card</span> | 软腭爆破，清 |
| <span class="say say-ph" data-src="ph-uk-give.mp3"><span class="ipa">/g/</span></span> | <span class="say" data-src="br-gear.mp3">gear</span> | <span class="say say-ph" data-src="ph-us-give.mp3"><span class="ipa">/g/</span></span> | <span class="say" data-src="am-gear.mp3">gear</span> | 软腭爆破，浊 |
| <span class="say say-ph" data-src="ph-uk-fish.mp3"><span class="ipa">/f/</span></span> | <span class="say" data-src="br-fire.mp3">fire</span> | <span class="say say-ph" data-src="ph-us-fish.mp3"><span class="ipa">/f/</span></span> | <span class="say" data-src="am-fire.mp3">fire</span> | 唇齿摩擦，清 |
| <span class="say say-ph" data-src="ph-uk-very.mp3"><span class="ipa">/v/</span></span> | <span class="say" data-src="br-voice.mp3">voice</span> | <span class="say say-ph" data-src="ph-us-very.mp3"><span class="ipa">/v/</span></span> | <span class="say" data-src="am-voice.mp3">voice</span> | 唇齿摩擦，浊 |
| <span class="say say-ph" data-src="ph-uk-say.mp3"><span class="ipa">/s/</span></span> | <span class="say" data-src="br-situation.mp3">situation</span> | <span class="say say-ph" data-src="ph-us-say.mp3"><span class="ipa">/s/</span></span> | <span class="say" data-src="am-situation.mp3">situation</span> | 齿龈摩擦，清 |
| <span class="say say-ph" data-src="ph-uk-zoo.mp3"><span class="ipa">/z/</span></span> | <span class="say" data-src="br-zoo.mp3">zoo</span> | <span class="say say-ph" data-src="ph-us-zoo.mp3"><span class="ipa">/z/</span></span> | <span class="say" data-src="am-zoo.mp3">zoo</span> | 齿龈摩擦，浊 |
| <span class="say say-ph" data-src="ph-uk-think.mp3"><span class="ipa">/θ/</span></span> | <span class="say" data-src="br-thank.mp3">thank</span> | <span class="say say-ph" data-src="ph-us-think.mp3"><span class="ipa">/θ/</span></span> | <span class="say" data-src="am-thank.mp3">thank</span> | 齿间摩擦，清 |
| <span class="say say-ph" data-src="ph-uk-this.mp3"><span class="ipa">/ð/</span></span> | <span class="say" data-src="br-this.mp3">this</span> | <span class="say say-ph" data-src="ph-us-this.mp3"><span class="ipa">/ð/</span></span> | <span class="say" data-src="am-this.mp3">this</span> | 齿间摩擦，浊 |
| <span class="say say-ph" data-src="ph-uk-she.mp3"><span class="ipa">/ʃ/</span></span> | <span class="say" data-src="br-shore.mp3">shore</span> | <span class="say say-ph" data-src="ph-us-she.mp3"><span class="ipa">/ʃ/</span></span> | <span class="say" data-src="am-shore.mp3">shore</span> | 龈后摩擦，清 |
| <span class="say say-ph" data-src="ph-uk-vision.mp3"><span class="ipa">/ʒ/</span></span> | <span class="say" data-src="br-vision.mp3">vision</span> | <span class="say say-ph" data-src="ph-us-vision.mp3"><span class="ipa">/ʒ/</span></span> | <span class="say" data-src="am-vision.mp3">vision</span> | 龈后摩擦，浊 |
| <span class="say say-ph" data-src="ph-uk-cheese.mp3"><span class="ipa">/tʃ/</span></span> | <span class="say" data-src="br-check.mp3">check</span> | <span class="say say-ph" data-src="ph-us-cheese.mp3"><span class="ipa">/tʃ/</span></span> | <span class="say" data-src="am-check.mp3">check</span> | 龈后破擦，清 |
| <span class="say say-ph" data-src="ph-uk-jump.mp3"><span class="ipa">/dʒ/</span></span> | <span class="say" data-src="br-jet.mp3">jet</span> | <span class="say say-ph" data-src="ph-us-jump.mp3"><span class="ipa">/dʒ/</span></span> | <span class="say" data-src="am-jet.mp3">jet</span> | 龈后破擦，浊 |
| <span class="say say-ph" data-src="ph-uk-tra.mp3"><span class="ipa">/tr/</span></span> | <span class="say" data-src="br-tree.mp3">tree</span> | <span class="say say-ph" data-src="ph-us-tra.mp3"><span class="ipa">/tr/</span></span> | <span class="say" data-src="am-tree.mp3">tree</span> | t+r 连缀，清 |
| <span class="say say-ph" data-src="ph-uk-dra.mp3"><span class="ipa">/dr/</span></span> | <span class="say" data-src="br-dry.mp3">dry</span> | <span class="say say-ph" data-src="ph-us-dra.mp3"><span class="ipa">/dr/</span></span> | <span class="say" data-src="am-dry.mp3">dry</span> | d+r 连缀，浊 |
| <span class="say say-ph" data-src="ph-uk-cats.mp3"><span class="ipa">/ts/</span></span> | <span class="say" data-src="br-cats.mp3">cats</span> | <span class="say say-ph" data-src="ph-us-cats.mp3"><span class="ipa">/ts/</span></span> | <span class="say" data-src="am-cats.mp3">cats</span> | t+s 连缀，清 |
| <span class="say say-ph" data-src="ph-uk-kids.mp3"><span class="ipa">/dz/</span></span> | <span class="say" data-src="br-kids.mp3">kids</span> | <span class="say say-ph" data-src="ph-us-kids.mp3"><span class="ipa">/dz/</span></span> | <span class="say" data-src="am-kids.mp3">kids</span> | d+s 连缀，浊 |
| <span class="say say-ph" data-src="ph-uk-moon.mp3"><span class="ipa">/m/</span></span> | <span class="say" data-src="br-moon.mp3">moon</span> | <span class="say say-ph" data-src="ph-us-moon.mp3"><span class="ipa">/m/</span></span> | <span class="say" data-src="am-moon.mp3">moon</span> | 双唇鼻音，浊 |
| <span class="say say-ph" data-src="ph-uk-name.mp3"><span class="ipa">/n/</span></span> | <span class="say" data-src="br-nose.mp3">nose</span> | <span class="say say-ph" data-src="ph-us-name.mp3"><span class="ipa">/n/</span></span> | <span class="say" data-src="am-nose.mp3">nose</span> | 齿龈鼻音，浊 |
| <span class="say say-ph" data-src="ph-uk-sing.mp3"><span class="ipa">/ŋ/</span></span> | <span class="say" data-src="br-thank.mp3">thank</span> | <span class="say say-ph" data-src="ph-us-sing.mp3"><span class="ipa">/ŋ/</span></span> | <span class="say" data-src="am-thank.mp3">thank</span> | 软腭鼻音，浊 |
| <span class="say say-ph" data-src="ph-uk-look.mp3"><span class="ipa">/l/</span></span> | <span class="say" data-src="br-lure.mp3">lure</span> | <span class="say say-ph" data-src="ph-us-look.mp3"><span class="ipa">/l/</span></span> | <span class="say" data-src="am-lure.mp3">lure</span> | 舌侧音，浊 |
| <span class="say say-ph" data-src="ph-uk-run.mp3"><span class="ipa">/r/</span></span> | <span class="say" data-src="br-redraw.mp3">redraw</span> | <span class="say say-ph" data-src="ph-us-run.mp3"><span class="ipa">/r/</span></span> | <span class="say" data-src="am-redraw.mp3">redraw</span> | 龈后近音，浊 |
| <span class="say say-ph" data-src="ph-uk-we.mp3"><span class="ipa">/w/</span></span> | <span class="say" data-src="br-worker.mp3">worker</span> | <span class="say say-ph" data-src="ph-us-we.mp3"><span class="ipa">/w/</span></span> | <span class="say" data-src="am-worker.mp3">worker</span> | 唇软腭半元音，浊 |
| <span class="say say-ph" data-src="ph-uk-yes.mp3"><span class="ipa">/j/</span></span> | <span class="say" data-src="br-yes.mp3">yes</span> | <span class="say say-ph" data-src="ph-us-yes.mp3"><span class="ipa">/j/</span></span> | <span class="say" data-src="am-yes.mp3">yes</span> | 硬腭半元音，浊 |
| <span class="say say-ph" data-src="ph-uk-hand.mp3"><span class="ipa">/h/</span></span> | <span class="say" data-src="br-how.mp3">how</span> | <span class="say say-ph" data-src="ph-us-hand.mp3"><span class="ipa">/h/</span></span> | <span class="say" data-src="am-how.mp3">how</span> | 声门摩擦，清 |

> <span class="ipa">/tr/ /dr/ /ts/ /dz/</span> 严格说不是独立音素，而是"塞音 + r/s"的连缀，国际音标表里查不到单独条目。CEPD 与国内教材都把它们列出来，因为成对、好记、好教。

### 外来音素与其他符号

英语借词里还留着两个本土没有的音，CEPD 专门单列：

| 音素 | 例词 | 来源 |
|---|---|---|
| <span class="say say-ph" data-src="ph-uk-croissant.mp3"><span class="ipa ipa-lg">/ɒ̃/</span></span> | <span class="say" data-src="loan-croissant.mp3">croissant</span> <span class="ipa">/ˈkwɑ.sɒ̃ŋ/</span> | 法语借词的鼻化元音 |
| <span class="say say-ph" data-src="ph-uk-loch.mp3"><span class="ipa ipa-lg">/x/</span></span> | <span class="say" data-src="loan-loch.mp3">loch</span> <span class="ipa">/lɒx/</span> | 苏格兰语、德语借词的舌根擦音 |

音节与重音靠三个符号标：

| 符号 | 名称 | 例词 | 作用 |
|---|---|---|---|
| <span class="ipa ipa-lg">ˈ</span> | 主重音号 | <span class="ipa">/sɚˈpraɪz/</span> | 后一个音节重读 |
| <span class="ipa ipa-lg">ˌ</span> | 次重音号 | <span class="ipa">/ˌriːˈtel/</span> | 稍弱的一档重读 |
| <span class="ipa ipa-lg">.</span> | 音节点 | <span class="ipa">/ˈsɪs.təm/</span> | 标音节分界 |

### 48 音标去哪了

国内中学教材的 48 音标 = 英式 DJ 体系的 20 元音 + 28 辅音。它和本文的 CEPD 双栏不是两套对立的东西，只是**切分粗细不同**：教材把儿化并进 <span class="ipa">ɜː ə ɑː ɔː</span>，也不再单列 <span class="ipa">i u t̬</span>。

差异逐条对照：

| 教材音标 | CEPD 英式 | CEPD 美式 | 例词 |
|---|---|---|---|
| <span class="ipa">/ɒ/</span> | <span class="ipa">/ɒ/</span> | <span class="ipa">/ɑː/</span> | dog |
| <span class="ipa">/ɜː/</span> | <span class="ipa">/ɜː/</span> | <span class="ipa">/ɝː/</span> | worker |
| <span class="ipa">/ə/</span>（词尾 -er） | <span class="ipa">/ə/</span> | <span class="ipa">/ɚ/</span> | worker |
| <span class="ipa">/əʊ/</span> | <span class="ipa">/əʊ/</span> | <span class="ipa">/oʊ/</span> | nose |
| <span class="ipa">/ɪə/</span> | <span class="ipa">/ɪə/</span> | <span class="ipa">/ɪr/</span> | gear |
| <span class="ipa">/eə/</span> | <span class="ipa">/eə/</span> | <span class="ipa">/er/</span> | air |
| <span class="ipa">/ʊə/</span> | <span class="ipa">/ʊə/</span> | <span class="ipa">/ʊr/</span> | pure |

其余 41 个符号两套写法一致。反过来，美式比教材多出的音位是 <span class="ipa">ɚ ɝː ɑːr ɔːr ɪr ʊr er aɪr aʊr t̬</span> —— 它们不是新音，是"元音 + 卷舌"的固定写法。

一句话记法：**考试看 48，查词典看 CEPD 双栏**。两者查到的音素是同一批。

### 音标的发展史

#### 19 世纪之前：拼写早就跟不上读音

- **1476 年**，卡克斯顿把印刷术引入英国，拼写在 15—16 世纪被大量印刷品"冻结"下来
- 紧接着的 **15—18 世纪**发生了**元音大移位**（Great Vowel Shift），长元音的舌位整体上移——读音彻底变了，拼写却没跟着改
- 结果是英语的"音"和"形"从此分家，靠拼写读不出词，靠读音写不出词

同一串 `-ough` 的四种读法，就是这次分家的活化石：

| 词 | 发音 |
|---|---|
| through | <span class="ipa">/θruː/</span> |
| though | <span class="ipa">/ðoʊ/</span> |
| tough | <span class="ipa">/tʌf/</span> |
| cough | <span class="ipa">/kɔːf/</span> |

汉字至少还有形声字的声旁作线索，英语连这个都没有——所以需要一套**独立于拼写**的记音符号，这就是音标。

#### 1886 年：一群语言教师成立协会

- **1886 年**，法国语言学家**保罗·帕西**（Paul Passy）在巴黎集合一批英语教师，成立"**语音教师协会**"（Dhi Fonètik Tîtcerz' Asóciécon），并办会刊《语音教师》
- 同年丹麦的**叶斯柏森**（Otto Jespersen）、德国的**费尧特**、英国的**斯维特**（Henry Sweet）相继入会，协会迅速国际化
- 符号基础来自 **Henry Sweet 的 Romic alphabet**（1880—1881），更早还上承 **Isaac Pitman 的英语标音字母**与 **A. J. Ellis 的 Palæotype**
- **1897 年**，协会定名"**国际语音协会**"（International Phonetic Association，缩写就是今天的 IPA）

```mermaid
timeline
    title 国际音标的发展史
    1476 年 : 印刷术传入英国，拼写开始固化
    15-18 世纪 : 元音大移位，读音与拼写脱节
    1886 年 : 国际语音协会在巴黎成立
    1888 年 : 首版国际音标表发表
    1917 年 : 琼斯英语发音词典
    1944 年 : 美式 KK 音标问世
    1977 年 : Gimson 第 14 版定型英式音标
    1989 年 : 基尔大会重构音标表
    2005 年 : 最近一次修订
```

> 图表可点击放大查看。

#### 1888 年：首版音标表

- **1888 年 8 月**，经过两年磋商，第一版国际音标表在会刊《Le Maître Phonétique》上发表
- **1888 年 9 月**，协会定下六条原则，这些原则至今仍是 IPA 的骨架：

> 1. 每个符号只对应一个音
> 2. 同一个音在**所有语言**里用同一个符号
> 3. 尽可能沿用普通的拉丁字母，少造新字母
> 4. 符号的音值由国际惯例决定
> 5. 新造字母的字形要提示它所代表的发音
> 6. 尽量少用附加符号（难写难读）

早期没有专门字模，一些符号是靠**把铅字倒转**得来的（ə、ɔ、ʎ、ɥ），小印刷厂不用为它额外造字。

#### 1900—2005：九十年间的几次大修

| 时间 | 变化 |
|---|---|
| 1900 | 大规模扩充，容纳阿拉伯语等非欧洲语言；ʃ 取代原来的 c |
| 1932 | 修订版结构稳定，被用了半个多世纪 |
| 1989 | **基尔大会**（Kiel Convention）重构整张表，形成今天"肺部气流辅音表 + 元音图"的布局 |
| 1993 | 增加四个央元音符号，删除清内爆音符号 |
| 2005 | 增加唇齿闪音符号，是二十世纪以来最后一次修订 |
| 2020 | 官方发布修订版音标表 |

#### 英语教学里的四套音标

IPA 是"全人类语言"的通用符号，但具体到英语词典和教材，流通的是几套**简化体系**：

| 体系 | 代表 | 面向 | 国内情况 |
|---|---|---|---|
| **DJ / Gimson** | Daniel Jones《English Pronouncing Dictionary》（1917），A. C. Gimson 自第 13 版（1967）起修订，第 14 版（1977）定型 | 英式 RP | 中学教材的 48 音标就是这套 |
| **CEPD** | 剑桥《English Pronouncing Dictionary》现行版，即 Gimson 体系的延续，同时列英式 D.J. 与美式 IPA | 英式 + 美式 | 本文采用 |
| **KK** | Kenyon & Knott《A Pronouncing Dictionary of American English》（1944） | 美式 GA | 中国台湾地区教材常用 |
| **韦氏** | Merriam-Webster 自有转写系统 | 美式 | 美国词典用，符号与 IPA 不同 |

中国教材从 20 世纪 20 年代起就用国际音标给英语注音，实际采用的是 **DJ 体系**；2000 年后部分教材引入美式发音，出现 <span class="ipa">/ɚ/</span> <span class="ipa">/ɝ/</span> <span class="ipa">/ɑ/</span> 等符号，但中学考试仍以 48 音标为准。

### 英式与美式的主要差别

| 词 | 英式 | 美式 | 差别 |
|---|---|---|---|
| car | <span class="ipa">/kɑː/</span> | <span class="ipa">/kɑːr/</span> | 美式读卷舌 r，英式 r 不发音 |
| hot | <span class="ipa">/hɒt/</span> | <span class="ipa">/hɑːt/</span> | 英式 ɒ 并入美式 ɑː |
| bird | <span class="ipa">/bɜːd/</span> | <span class="ipa">/bɝːd/</span> | 美式卷舌，符号也变 |
| go | <span class="ipa">/ɡəʊ/</span> | <span class="ipa">/ɡoʊ/</span> | 起始元音 ə 对 o |
| here | <span class="ipa">/hɪə/</span> | <span class="ipa">/hɪr/</span> | 英式双元音，美式元音 + r |
| air | <span class="ipa">/eə/</span> | <span class="ipa">/er/</span> | 同上 |
| dance | <span class="ipa">/dɑːns/</span> | <span class="ipa">/dæns/</span> | 英式 ɑː 对美式 æ |
| city | <span class="ipa">/ˈsɪt.i/</span> | <span class="ipa">/ˈsɪt̬.i/</span> | 美式两个元音之间的 t 弹舌 |

两条总规律：

1. **美式把拼写里的 r 都读出来**（儿化），英式只在元音前读 r
2. **美式把 t 变软**：在两个元音之间（city、water、better），美式常读成弹舌 <span class="ipa">t̬</span>，接近 dd

### 最容易混的几组

| 对比 | 例词 | 要点 |
|---|---|---|
| <span class="ipa">/iː/</span> vs <span class="ipa">/ɪ/</span> | sheep / ship | 不是单纯长短，是"紧"与"松"，音质不同 |
| <span class="ipa">/e/</span> vs <span class="ipa">/æ/</span> | bed / bad | 后者下颌要明显下垂 |
| <span class="ipa">/θ/</span> vs <span class="ipa">/ð/</span> | think / this | 舌尖轻触上齿，一清一浊 |
| <span class="ipa">/ʃ/</span> vs <span class="ipa">/ʒ/</span> | she / vision | 声带是否振动 |
| <span class="ipa">/n/</span> vs <span class="ipa">/ŋ/</span> | sin / sing | 后者舌根抵软腭 |
| <span class="ipa">/v/</span> vs <span class="ipa">/w/</span> | vest / west | 上前齿咬下唇 vs 双唇收圆 |
| <span class="ipa">/ɚ/</span> vs <span class="ipa">/ɑːr/</span> | worker / card | 前者舌位居中，后者舌位低而靠后 |

### 和汉语拼音的对照

两套体系解决的是同一个问题——**给口语装一套脱离字形的记音符号**，但设计目标不同：

| | 汉语拼音 | 国际音标 |
|---|---|---|
| 记音粒度 | 音节（声母 + 韵母 + 声调） | 音素（单个音段） |
| 符号量 | 26 个拉丁字母 | 107 个字母 + 52 个附加符号 |
| 服务对象 | 普通话 | 任何人类语言 |
| 是否描述发音细节 | 不描述，只区分意义 | 描述，能标出舌位、清浊、气流 |
| 覆盖范围 | 一个语言 | 全部语言 |

汉语拼音方案在制定时参考了 IPA 的标音思想（周有光等人对音位化标音有明确讨论），但走上了**音位化**的路：受限于 26 个字母，只记录"能区别意义"的音，不记录发音细节。所以拼音简单易学，而 IPA 精确但门槛高。

## 参考

- 《汉语拼音方案》，1958 年，全国人民代表大会批准
- 周有光《中国拼音文字运动史》《汉字改革概论》
- International Phonetic Association, *Handbook of the International Phonetic Association*
- Cambridge University Press, *Cambridge English Pronouncing Dictionary*（音标体系与例词来源）
- [剑桥词典官方音标指南](https://dictionary.cambridge.org/help/phonetics.html)
- [1000 小时《美语语音》1.1 音素与音标](https://1000h.org/sounds-of-american-english/1.1-phonemes.html)（**单个音素的发音音轨取自这里**，已转码缩小体积）
- [1000 小时《美语语音》1.2 英文字母](https://1000h.org/sounds-of-american-english/1.2-alphabets.html)
- 搜狗输入法官方帮助：双拼输入说明

## 备注：英文音节 ↔ 汉字

学英语时要纠正一个底层的对应关系：**英文里跟"字"对等的单位是音节，不是单词。**

中文、日文、韩文的文字都是单音节——一个字就是一个音节，"字"和"音节"是同一件事。英文不是：绝大多数单词由两个以上音节拼成。把"一个单词"当成"一个字"来期待，听完的语流就比预估长一倍以上，大脑跟不上。长词听不懂，多半卡在这一层。

拿 individual 拆开看：

| 英式音标 | 音节切分 | 音节数 |
|---|---|---|
| <span class="ipa">/ˌɪn.dɪˈvɪdʒ.u.əl/</span> | in · di · vi · du · al | 5 |

念完这一个词，生理上等于连着念 5 个汉字。

同一句话的两种说法，音节数差一倍多：

| 版本 | 原文 | 字数 / 词数 | 音节数 | 读音 |
|---|---|---|---|---|
| 中文 | 人们看法各不相同 | 8 个字 | 8 | <span class="say" data-src="note-zh-sentence.mp3">中文</span> |
| 英文 | People's opinions vary from individual to individual. | 7 个单词 | 19 | <span class="say" data-src="note-en-sentence-uk.mp3">英式</span> <span class="say" data-src="note-en-sentence-am.mp3">美式</span> |

英式音标：<span class="ipa">ˈpiːpəlz əˈpɪnjənz ˈveri frɑːm ˌɪn.dɪˈvɪdʒ.u.əl tuː ˌɪn.dɪˈvɪdʒ.u.əl</span>

中文的字数永远等于音节数；英文的单词数和音节数没有固定比例——from 是 1 个音节，individual 是 5 个。

这个差别影响的是**听的时候怎么切**：

- 按单词切：词与词之间没有停顿，一遇到长词就掉队；
- 按音节切：音节才有稳定的元音核心，长词只是连着几个节拍。

练习三条：

1. **数音节只数元音**：一个元音音素（含双元音）算一个音节，辅音不单独成拍。
2. **朗读打拍子按音节**，不按单词停顿。
3. **5 音节以上的词先拆后合**：individual、opportunity、responsibility，先逐音节念顺，再连成词。

> 中文听起来快，是因为同样的意思用的音节少；这一句英文 19 拍、中文 8 拍，多出一倍多。不是英语说得慢，是它一句话要走的拍子多。用音节去丈量，长度感才对得上。
