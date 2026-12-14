---
title: TotalCommander常规使用总结
abbrlink: 6b8bb59
date: 2020-03-22 20:07:43
tags: 工具使用
updated: 2024-10-28 20:30:21
categories: 工具
---

### 背景
TotalCommander是一个老牌的文件管理器(下文简称：TC)。从Wikipedia首页介绍[](https://en.wikipedia.org/wiki/Total_Commander)就能看出，首发版本从1993年开始到现在已经快30年。
TC的强大与震撼，确实令每位使用过或者经常使用的用户来说，非常了不起的。个人觉得，在Windows平台下，TC是最强大的文件管理器，没有之一！
另外一点，就是这是一款等同于免费的软件。
为什么说是等同于呢？实际上，如果你不付费，一种你大可寻找网上D版的授权认证，另外一种，也就是一个弹框而已，正常功能使用完全不受影响。从其它渠道了解他人对TC软件作者的采访得知，作者的对D版的态度是不反对的，完全看你自己。**这一点精神，着实令我敬佩！**
也正因为这点，早在很多年前（15-16年之间）就付费购买了授权认证，也从那时候开始，个人对于付费软件的态度就是：**在力所能及的情况下能付费的就付费。**
这么多年下来了，从早年大学时代玩的D版游戏，到后来工作之后，所有的游戏全部正版化。个人游戏平台涵盖了所有：Steam、Ubisoft、Origin、Epic都付费购买过游戏。
从使用的操作系统，Windows Professional(付费购买)、Office 365，从黑苹果、黑群晖，再到白苹果，白群晖。等等等等，太多了，无一例外，很多我也践行了我的承诺：力所能及的情况下。
这一点也正是TC软件的作者影响着我。
废话不多说~
本文主要记录一下日常使用TC过程中的一些经验、技巧相关。
### 前言

<!-- more -->
### TC基本功能介绍
### TC常规使用场景
#### 快速定位
【快捷键】 Ctrl + D
- 打开收藏栏，收藏栏可以收藏本地文件夹 OR 本地文件、远程网站等等。
- 打开菜单后，如果是新需要添加的文件夹，直接选择“添加当前文件夹”即可。
- 新菜单文件夹弹出时：可以命名菜单名称，**也可以同时命名快捷键**
![命名收藏名称](https://img.nimbusk.cc/posts/v1/213fcbdcc0ca8aed6e264e7322c664cc46389e0fbd6cf2bcb46812800976136c.jpg)
添加成功后，如果你有命名快捷键，此后的快速打开快捷键就是：Ctrl + D + [你命名的快捷键]

##### 组合子菜单
在配置菜单中，你可以添加子菜单用于管理分类，相当于建立一个“一级目录”，如图所示：
![一级收藏菜单](https://img.nimbusk.cc/posts/v1/f091733fdf52dc963a9391d5c508c37f6e5f3fa299e8d8144282d54555214833.jpg)
同时也可以命名快捷键，就像上图中，我要跳转到Downloads目录，组合快捷键就是：Ctrl + D + D + S

#### 颜色管理
菜单配置路径：配置->选项->颜色
总体上可以通过组合条件设置，灵活配置各种各样规则，最终标记文件颜色。
*在配置页面可以通过调整匹配顺序，设置匹配优先级，我的优先级是：时间第一，文件扩展名第二*
设置完之后就是这样的
![颜色管理配置预览页面](https://img.nimbusk.cc/posts/v1/b048246deebed6c439ee02f7bc3e966aff9fcc636f58bc6e263c3a6d38b6d8a3.jpg)
##### 按时间
如下图所示，选择定义，在“定义选择类型”窗口中，选择“高级”选项卡，下面列举了很多场景
![按时间配置](https://img.nimbusk.cc/posts/v1/38affa880e3287ea9d66f8ae99939d9905100e1b03e0fcd13bd3248447aa28e0.jpg)
###### 三天以内
勾选“不早于”，并选择3天。确定之后，选择红色，即用于标记：**凡是三天以内修改过的，用红色标记**
###### 一年以前
勾选“早于”，并选择1年。确定之后，选择蓝色，即用于标记：**凡是一年以前修改过的，用蓝色标记**

##### 按文件类型
如图所示：
![按文件类型区分颜色](https://img.nimbusk.cc/posts/v1/f31be18b25eba213dfe261a0ceb8fcfe6d75adabdd90dd9adbc72d5326c19359.jpg)
在指定文件类型输入框中，指定相应的文件类型，并且在确定之后，选择指定的一个颜色。**配置好之后，在后续文件浏览的过程中，就已配置好的颜色区分开来**
如下图所示，配置好的颜色
![区分后预览界面](https://img.nimbusk.cc/posts/v1/977274a0ca9796d29cbb4b481e8632227a63d334ee0e33835320ba2b0460a498.jpg)
###### 常用文件类型分类
这里提供Windows下各种文件类型分类，需要使用的直接粘贴即可
```shell
# 视频
*.ASF;*.AVI;*.MOV;*.MPEG;*.MPG;*.RAM;*.RM;*.WMV;*.MP4;*.MKV;*.SWF;*.TP;*.TS;*.FLV;*.F4V
# 压缩
*.ACE;*.ALZ;*.ARJ;*.CAB;*.GZ;*.LZH;*.RAR;*.TAR;*.ZIP;*.7Z;*.ISO;*.EGG
# 图片
*.BMP;*.GIF;*.JPEG;*.JPG;*.PNG;*.PSD;*.PSP;*.TIF;*.WMF
# 命令行
*.BAT;*.LNK;*.PIF;*.CMD
# 备份
*.BAK;*.TMP
# 文档
*.CAP;*.DOC;*.DOCX;*.GAL;*.GUL;*.HWP;*.PDF;*.RTF;*.TXT;*.PPT;*.XLS;*.XLSX;*.PPTX
# 编程
*.C;*.CPP;*.AS;*.PHP;*.ASP;*.PAS;*.VB;*.CS;*.JSP;*.JS;*.PL;*.H;*.HPP
# 配置文件
*.CFG;*.INF;*.INI
# 帮助文件
*.CHM;*.HLP
# 系统文件
*.DLL;*.SYS
# 可执行文件
*.EXE;*.MSI
# 网页
*.HTM;*.HTML;*.URL
# 音频
*.MID;*.MP2;*.MP3;*.WAV;*.OGG;*.WMA;*.AMR
```

#### 复制 & 移动
##### 带文件目录格式复制
###### 场景描述
日常生活中，随着时间的推移，建多级文件夹分类管理是经常的事情。
在某些场景，你可能需要快速筛选这个文件夹下的某一类文件，如：图片。筛选过后，你可能需要copy到其它媒介，如：U盘等中。但是windows资源管理器中的搜索出的结果只能复制文件，而**不能复制文件的路径**，因而复制过后，你的文件分类结构就看不出来了。
就像下面这样：
![windows下文件搜索](https://img.nimbusk.cc/posts/v1/58ec83acf5fc9c690cb0e0ffce74c5828a151e48579eaeee10687f6440a84287.jpg)
*我现在需要复制文件的同时，文件所属的目录结构也要复制下来，怎么办？*
###### 需要借助的工具
TC的一款插件：TreeCopyPlus，官方插件地址（页面搜索）：https://www.ghisler.com/plugins.htm
本文附件下载：[TreeCopyPlus 1.051](https://img.nimbusk.cc/files/v1/4ac2c7fcd167ccf445a825d71983a72a1ae6b91ad8465df68c4b206adf015540.zip)
下载后，直接用TC打开，会有提示一路回车安装即可
###### 使用
假设现在我要查找我本地用户文件夹下内所有的JPG图片，带文件目录结构的方式复制到另外一个目的目录下，如下图所示：
![TC下初始界面](https://img.nimbusk.cc/posts/v1/e9bb388b30f7638babd8fae3138ab189a580a7ccfb1e249857b111b043ff552a.jpg)
左侧为用户目录，右侧为目标路径
快捷键：F5，打开搜索框，在搜索栏位键入匹配符，如下图所示：
![搜索文件](https://img.nimbusk.cc/posts/v1/65b6dbb659741a5073efbbb5daa9bd78809658f8baf40ec060cd05d3064c9bc0.jpg)
搜索完成之后，点击“输出到列表”
![输出列表](https://img.nimbusk.cc/posts/v1/a3d71e1ae14b8a5a1fce922ce22d6974a1622124d78febc21a60edad8ed68433.jpg)
此时刚刚搜索的所有匹配的文件，会把结果输出到左侧列表中。
此时点击左侧列表：Ctrl + A全选结果后，点击：文件->压缩文件菜单（快捷键：ALT + F5）之后，弹出压缩文件窗口，默认选项如下图所示：
![默认压缩文件框](https://img.nimbusk.cc/posts/v1/0950c3b0ccb4903dc1d8b5af908c8d65962052be4efa6ce4e152dc6e6d0d85a1.jpg)
**下面需要注意一下最终的选项**，默认操作就如这个菜单名称所示，压缩文件。我们这里是拷贝文件，这里就需要选择使用我们刚刚安装的插件来进行拷贝。
选择“需要外部压缩程序”，下拉框中选择“TreeCopyPlus”。如下图所示：
![设置以TreeCopyPlus插件复制](https://img.nimbusk.cc/posts/v1/caef0c8e58beaa4fbecb2dbddade996012ec41f64bd8fded279a1c492a09f2f2.jpg)
选择完成之后，如果没有其它需求，点击确认即可。
稍等片刻，完成之后，看一下目的路径下面的文件结构，是这样的：
![TC中预览目的路径下的文件结构](https://img.nimbusk.cc/posts/v1/28b48e529319b8ae86ce5f4d4201fa4a3e41cd310982f6e13d0a818be2e5b85a.jpg)
点进去一看呢？就是这样的：
![Windows文件管理器下预览](https://img.nimbusk.cc/posts/v1/4081479a5ed470723ef4c74cc3fcb290cbed34cff2371029e49fd253143a1f9b.jpg)

**很完美的解决了是不是！Excellent！**
