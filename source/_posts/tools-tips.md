---
title: 工具Tips
mathjax: false
tags: 工具使用
updated: 2024-10-28 20:30:21
categories: 工具
abbrlink: a4b1030a
date: 2018-04-15 10:37:03
top: true
---

### 前言
本系列罗列日常工作学习中遇到的工具问题以及相应的解决方案，写下来供后续自己参考的同时也作分享一波！
<!--more-->
### 编程相关
#### Sublime Text 3
##### win10下解决中文输入法光标不跟随问题
国内一大老Fork并修改之后的IMESupport[主页地址](http://zcodes.net/2017/02/12/sublime_text_3_imesupport.html)，在win10下使用完美解决。看下图所示：
![使用效果](https://img.nimbusk.cc/posts/v1/a51858a1fd53fcaa11da95dcf1e1e885e838cc3ae25949c8af5be563c46bb877.jpg)

可以直接从GitHub上下载下来，把插件路径解压到：**%AppData%\Sublime Text 3\Packages**
下即可，下图是我本地安装的：
![本地安装包](https://img.nimbusk.cc/posts/v1/d1bf8ca08b5497350408c6b140ff6710ce69b7df2f441037026b5fff5a2b9817.jpg)
##### 安装Markdown Editing插件之后文本编辑区域过窄问题
跟该插件的默认设置有关，解决方案：
打开路径：Preferences->Package Settings->Markdown Editing->Markdown GFM Settings --User，在配置下添加关于**wrap_width**的属性，我修改成了130，如下图所示：
![MarkdownEditing用户配置](https://img.nimbusk.cc/posts/v1/d4eab64ee0ca87c3befacefb45d5a120f8a69d1f2dceaaa60bc157ab0160341c.jpg)
设置前效果：
![设置前](https://img.nimbusk.cc/posts/v1/08322b0dd47124647dc2e116e694bf6862371a512ac00563da3d65d4195f7014.jpg)
设置后效果：
![设置后](https://img.nimbusk.cc/posts/v1/c78a723d3405a1c098835f7b697be4df1d25305afba0a2ec0394626e00f4f4ec.jpg)
**效果明显！**

##### Markdown Editing插件配置
推荐几个自己常用的配置：
```json
"color_scheme": "Packages/Boxy Theme/schemes/Boxy Monokai.tmTheme", // 修改风格的主题,我这里是sublime的boxy主题自带的,默认有这几种主题
    // "color_scheme": "Packages/MarkdownEditing/MarkdownEditor.tmTheme",
    // "color_scheme": "Packages/MarkdownEditing/MarkdownEditor-Dark.tmTheme",
    // "color_scheme": "Packages/MarkdownEditing/MarkdownEditor-Yellow.tmTheme",
"highlight_line": true, // 高亮正在编辑的行
"line_numbers": true,   // 显示行号
"tab_size": 4,          // tab宽度
"translate_tabs_to_spaces": true,   // tab转换为空格
"trim_trailing_white_space_on_save": true,  // 保存时去掉行尾空格
"word_wrap": true,      // 自动换行
"wrap_width": "auto",    // 换行的宽度,默认80会造成左侧大量留白
"mde.keep_centered": true,  // 可以保持你正在编辑的行始终处于屏幕的中间
"color_scheme": "Packages/ayu/ayu-light.tmTheme", // ayu主题下设置编辑页面为纯白色
```

##### 打开文件新打开标签页，而不是不替换当前标签页
路径：Preferences->Settings
~~在默认设置页中设置即可~~： ```"open_files_in_new_window": true```
如果发现默认设置页面中就是上述设置，那么在右侧用户设置 ```"preview_on_click":false```
此时唯一区别就是打开文件的时候需要双击
##### 卸载插件
Ctrl+Shift+P，输入Remove，选择Remove Package，之后选择相应的插件，直接回车即可

##### 快速插入代码片段
打开代码片段（Snippet）: Tools -> Develop -> New Snippet
例如，我想要再markdown中快速生成插入shell代码的片段，那么可以安装下图中的方式编写，很简单：
这里面的语法很简单：

```xml
<![CDATA[写入你想要快速插入的代码片段]]> 这个XML转义票签里面就是写入你想要快速插入的代码片段
**tabTrigger**就是你需要再什么单词后按tab键自动插入上述你编写的代码片段
```

![配置Sublime Snippet](https://img.nimbusk.cc/posts/v1/90f125f9e0e7166894eb5e45db51dc82fb673e5b0c625c19f0cdc5e904b02e18.jpg)
Ctrl + S 保存，目录默认即可，文件名随意，文件后缀名必须是：**.sublime-snippet**，效果就如下图所示：
![演示效果](https://img.nimbusk.cc/posts/v1/ec067cb68d30c49590ca2cbce930260f19b53720e0b03b7b21842318d59f8e6e.gif)

##### 快速查找重复行
Ctrl + F 打开查找控制面板，输入：
``` javascript
^(.+)$[\r\n](^\1$[\r\n]{0,1})+
```
点击Find即可。

##### 设置行间距相关
在个人用户设置里面加上下面的两行json配置即可，段前段后增加间距，设置2个人感觉刚刚好：
```json
   "line_padding_bottom": 2,
   "line_padding_top": 2
```

##### 一个自动插入的插件
**需求：**编写hexo博客的时候，需要经常插入abbrlink风格的图片。
类似于这种：
```![](a4b1030a/)```
文章写多了，避免需要来回去复制a4b1030a，因此可以基于sublime text的插件功能来实现。
原文请教地址：https://forum.sublimetext.com/t/how-to-match-string-and-autofill-in-sublime-text-snippet/74163/3
PS：是我向官方论坛请教，得到一个大佬提供的思路之后完成的。之前原本以为，只通过snippet能够实现的，后来发现实现不了。

**思路：** 不是很复杂，就是扫描当前光标所打开的页面，匹配abbrlink前缀的行字符串，完了分割提取之后拿到16进制的字符串，之后在拼接markdown图片字符串插入到当前光标所在位置即可。
直接贴代码，注意class名称，Command结尾是必须的，前面的直接全小写。Command前面的名称就是你的命令名称，我建的就是：autoinsertpictag
```python
import sublime
import sublime_plugin
import re

class autoinsertpictagCommand(sublime_plugin.TextCommand):
    def run(self, edit):
        # get all text
        all_text_region = self.view.substr(sublime.Region(0, self.view.size()))
        try:
            # match str with 'abbrlink: '
            match = re.findall(r'abbrlink: \w+', all_text_region)
            if match:
                # split
                target_abbrlink = match[0].split(" ")[1]
                selections = self.view.sel()
                self.view.insert(edit, selections[0].b, "![](" + target_abbrlink + "/)")
                sublime.status_message("auto insert successfully!")
            else:
                print("Can't find any abbrlink str!!")
        except Exception as e:
            print("Error auto insert: " + str(e))
```

使用的具体函数什么意思，上面简短的注释写明了，具体的请去官网手册中查阅。
接下来还需要做一件事情，绑定菜单和快捷键：
在你的脚本目录，一般默认是：```C:\Users\[username]\AppData\Roaming\Sublime Text\Packages\User```下面
- 绑定菜单：新建名为：```Context.sublime-menu```文件，内容如下：
   ```json
   [
      { "caption": "-", "id": "autoinsertpictag" }, // 再建一个右键菜单中的分段。可以没有。id是唯一标识，用上面的命令名称就是
      { "command": "autoinsertpictag", "caption": "autoinsertpictag" }, // command就是具体要执行的命令，caption是显示的名称
   ]
   ```
- 绑定快捷键：新建名为 ```Default (Windows).sublime-keymap``` 内容如下：
   ```json
   [
      { "keys": ["ctrl+1"], "command": "autoinsertpictag"},
   ]
   ```

这样以来，就可以通过右键菜单和快捷键来快速插入了
![一个插件示意图](https://img.nimbusk.cc/posts/v1/918bdc9548089eee7bfca6be92d8d70aa6065f840337180ba997ab4d179ad5a0.png)


#### NodeJS
windows环境下面配置
1. 在node.exe安装目录下新建两个文件夹，node_cache和node_global
    命令行输入下面命令，配置环境，路径换成你的安装环境
    ```shell
    npm config set prefix "G:\programs\nodejs\node_global"　　//修改 npm 的全局安装模块路径
    npm config set cache "G:\programs\nodejs\node_cache"　　　//修改 npm 的缓存路径
    ```
2. 打开环境变量：【计算机】->【右键】->【属性】->【高级】->【环境变量】
    - 系统变量：新建【NODE_PATH】系统变量，指向【G:\programs\nodejs\node_global\node_modules】
        ![nodejs系统环境变量配置](https://img.nimbusk.cc/posts/v1/e4b9e79f6d68811be85874b031cebb7c5da5fe9fd6be923c8d4de2f0a451cdf3.jpg)
    - 用户变量：选择【PATH】后点击【编辑】按钮，将默认路径【C:\Users\admin\AppData\Roaming\npm】改为【G:\Program Files\nodejs\node_global】
        ![nodejs用户环境变量配置](https://img.nimbusk.cc/posts/v1/c80367f954d5b52f72080ce8d45083831ba2c91dc985992b8c900c6e98c480bf.jpg)
3. 更换镜像源：
    ```shell
    # 查询当前使用的镜像源
    npm get registry

    # 设置为淘宝镜像源
    npm config set registry https://registry.npmmirror.com/

    # 还原为官方镜像源
    npm config set registry https://registry.npmjs.org/
    ```
4. 测试：
    ```shell
    # 看看上面配置的G:\Program Files\nodejs\node_global\node_modules路径里面有没有express
    npm install -g express
    ```

#### JavaHome
1. 打开系统环境变量
2. 新建系统变量 ```JAVA_HOME``` 和 `CLASSPATH`
    - JAVA_HOME: `G:\Program Files\Java\jdk-1.8`
    - CLASSPATH: `.;%JAVA_HOME%\lib\dt.jar;%JAVA_HOME%\lib\tools.jar;`
3. Path变量中新增：
    - `%JAVA_HOME%\bin`
    - `%JAVA_HOME%\jre\bin`


#### window本地配置git
基础的配置不用多说，主要记录一些异常场景
##### 遇到Connection timed out
当配制好SSH的访问参数之后，遇到如下错误：
```shell
ssh: connect to host github. com port 22: Connection timed out
```

在自己公钥的路径下（windows下，通常是：```C:\Users\你的用户名\.ssh```），新建一个 config 文件，注意没有后缀名（之前我并没有 config文件，这个也是新建的，如果你之前就有，请无视这句话）。

在文件中输入如下内容：
```
Host github.com
User "这里填自己注册 github 时的邮箱地址"
Hostname ssh.github.com
PreferredAuthentications publickey
IdentityFile ~/.ssh/id_rsa
Port 443
```

保存之后，再次在命令行中执行
```shell
ssh -T git@github.com
```

显示下面successful就ok了，
![git_successfully_authenticated](https://img.nimbusk.cc/posts/v1/30dc3f06b97b44564cfd15ae62e9afeed62bebb937ec1c620fd70c7c120746a8.jpg)

#### SecureCRT连接过慢
日常使用SecureCRT的时候，每次新SSH连接远程主机的时候，都会异常的慢，有的10秒，有的20秒不等。
解决办法：
**取消GSSAPI鉴权**，第一个是图形界面的，另一个是直接修改配置文件

- 取消GSSAPI 的鉴权方式：session options-->ssh2-->鉴权-->GSSAPI：这个我试了，似乎不生效，不知道是不是我用的这个版本的SecureCRT的bug。
- 直接修改ini配置文件（有效的）：找到SecureCRT的配置文件目录，然后找到某个session的ini配置文件，然后修改以下值

```ini
#修改前
S:"GSSAPI Method"=auto-detect
#修改后
S:"GSSAPI Method"=none
```

修改完成之后，重启一下客户端，之后就可以秒连了。

#### windows下面统一配置开发sdk
这个是借助github上一个开源的多版本管理软件vfox实现的（其实就是写了一个bat而已）
vfox网址：https://github.com/version-fox/vfox

【评价】：没什么好说的，就是好用，省去了很多配置来配置去的环境变量
【提示】：如果你用vfox在mac上安装java的话，比如jdk8，而不巧你还是新的M系列的CPU，那不好意思，你是装不到的。因为不兼容，8的jdk也没有开源，如果你非得用，只能去oracle那里下载他们的jdk8单独安装。我建议：非必要别折腾8了~

下面就是统一安装的windows bat命令：

```bat
@echo off
SETLOCAL EnableDelayedExpansion
chcp 437 > nul

echo ==========================================
echo    vfox Auto-Setup Tool (Process Isolation)
echo ==========================================

:: 1. 环境预检
call vfox -v >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo [ERROR] vfox not found.
    pause
    exit /b
)

:: 2. 插件与版本定义，你有别的安装的版本自己修改@后面的
set "p1=gradle@9.5.0"
set "p2=groovy@5.0.5"
set "p3=java@21.0.2+13"
set "p4=maven@3.9.15"
set "p5=nodejs@25.9.0"
set "p6=python@3.14.4"

echo [STATUS] Phase 1: Installing all plugins...
for %%v in (%p1% %p2% %p3% %p4% %p5% %p6%) do (
    echo [WORKING] Installing %%v...
    :: 自动添加插件并安装
    for /f "tokens=1 delims=@" %%i in ("%%v") do call vfox add %%i >nul 2>&1
    call vfox install %%v >nul 2>&1
)

echo.
echo [STATUS] Phase 2: Switching global versions (Isolated Mode)...
echo ------------------------------------------

:: 使用 start /wait 开启新窗口执行 use 命令，执行完后通过 /c 关闭新窗口
:: 这样主脚本进程就不会被 vfox 的进程刷新机制劫持
for %%v in (%p1% %p2% %p3% %p4% %p5% %p6%) do (
    echo [SWITCHING] Setting %%v as global...
    start /wait cmd /c "vfox use -g %%v"
)

echo.
echo ==========================================
echo    Phase 3: Final Logic Verification
echo ==========================================
echo Note: Logic check will run in a fresh sub-shell to ensure PATH is updated.
echo ------------------------------------------

:: 为了让检查有效，我们再开一个子 Shell 执行 -v 指令
start /wait cmd /c "echo --- Verification Results --- & gradle -v | findstr "Gradle" & java -version & mvn -v | findstr "Apache" & node -v & python --version & echo ------------------------ & pause"

echo.
echo [SUCCESS] Script finished. 
echo All versions have been set in the registry.
echo Please restart your IDE or Terminal to apply changes.
echo ==========================================
pause
```

##### 配置proxy
如果你的因为众所周知的原因，访问github不顺畅，上面脚本之前加上set proxy即可：
```bat
set http_proxy=http://192.168.10.1:7897
set https_proxy=http://192.168.10.1:7897
```

---

### 办公相关

---

### Windows相关
#### WinDbg（windows 蓝屏分析工具）
近期周末在玩一款游戏的时候，老是会遇到蓝屏的情况，不清楚什么原因，可见的过程中对这个游戏送一串？？？？
##### 准备工作
windows蓝屏之后，通常都会在C:\Windows\Minidump该目录下面转存储相应的dump文件，如下图所示：
![windows蓝屏dump文件](https://img.nimbusk.cc/posts/v1/ab7608a3007854678439a504a367013ee8e233fab87e1ddc392f9fde4f5cfe3e.jpg)
此时需要用到微软官方dump文件分析工具，官方下载地址，如下：
[Windows SKD Tool Kits](https://developer.microsoft.com/en-US/windows/downloads/windows-10-sdk)
点击页面中的“DOWNLOAD THE INSTALLER”
下载一个约1.29MB大小的安装文件
PS: 防止失效，也可以 [直接下载](https://img.nimbusk.cc/files/v1/a8e6b6cc2dcec9fdd4c35553a4cbf288c9ce5e4761d7a2762f06a3a95f1e530d.exe) 文件MD5:93A956CB0A05A0EB38BB056F7B5864F2
双击运行之后，前面的安装路径自行填写，其中在“Select the Features you want to download”页面，如下图所示：
![Select the Features you want to download](https://img.nimbusk.cc/posts/v1/cdcff97cda48f5565812167ab32f20343f5f79942718213cf12a1f494c36a6d6.jpg)
当中，特别注意“Debuging Tools for Windows”，这个便是我们想要的工具
**当然，如果你想最简单的方式，直接默认全选，一路next下去，也是可以的**
等待安装完成
*PS：可能要试具体网络环境，我这边很快，不到5分钟全部安装完成*
##### 分析dump文件之前的配置工作
在开始中找到WinDbg(x64)，运行，运行之后是这样的：
![windbg](https://img.nimbusk.cc/posts/v1/63ed6e283b59c6f3660a99e8a0e379c7b80a687666a7b209a307b597d77974f2.jpg)
点击：File->Symbol File Path，如下图所示：
![symbolspath](https://img.nimbusk.cc/posts/v1/3a32cbb4bda626fcbd9ac49b2c90dfb75435c153b82454dfaf103ca507a87046.jpg)
在Symbol Path会话框里输入如下路径：
``` shell
SRV*G:\Symbol*http://msdl.microsoft.com/download/symbols
```
其中G:\Symbol是各自symbols文件下载到本地的路径，可以自行配置

**如果不配置上述symbol配置会怎样？**
会提示你，如下一行错误：
```
Your debugger is not using the correct symbols 
```
是无法正常分析dump文件的

##### 开始分析dump文件
点击：File->Open Crash Dump，找到对应的dump文件
打开之后，开始由于上述配置symbols路径，会自动从msdl下载分析时遇到的symbols，如下图所示：
![开始下载symbols文件](https://img.nimbusk.cc/posts/v1/e000b0beb248ebe7fff3a65a12c5eb60f294382215d251e852b35512cf562742.jpg)
**注意：此时左下角状态栏会显示debuggee not connected字样，这是正常现象，表示debug分析还在准备中，如果你注意最外层WinDbg左下角的状态栏，是可以看到相应的下载Symbols进程的，一个'/'符号在转圈，注意观察**
如果网络正常，你会看到在你配置下载的symbols路径下面会多了很多文件夹，如下图所示：
![已下载好的符号文件](https://img.nimbusk.cc/posts/v1/eda7331037cfb35aafea213f7282ed08b7e9b02e40767932dbf7e9451c8140e8.jpg)
**但是，如果你长时间发现，只有一个文件夹，而且点进去，如果发现一个名为：download.error文件，而且这个文件不是0kb，那么你就要考虑可能是你的网络有问题，不能正常从msdl下载。一种可能DNS解析msdl就是有问题；另一种可能被ban了？没考证，我的解决方案是直接把这个域名msdl.microsoft.com加到黑名单里，走科学上网，发现很快就能正常下载symbols文件了。**下载好的内容如下图所示：
![一个成功下载的symbol文件](https://img.nimbusk.cc/posts/v1/06a034f45264014b61823623ec0780cc76d37c9952fadfc48b4f3ca72921d1a3.jpg)

稍等片刻，等变成如下图所示的页面，表面可进入到准备分析阶段：
![准备分析](https://img.nimbusk.cc/posts/v1/53dce085e1ed7216eb7ae14f9ae3878cbc0a82a9863b5b80e9f1997e4aeec06d.jpg)
**此时注意，左下角状态已变**

点击上图中的**!analyze -v**链接，或者在下方状态栏的命令行中直接输入“!analyze -v”，两者等价。
等待分析完成之后，提供一则我的dump分析结果
```
*******************************************************************************
*                                                                             *
*                        Bugcheck Analysis                                    *
*                                                                             *
*******************************************************************************

KMODE_EXCEPTION_NOT_HANDLED (1e)
This is a very common bugcheck.  Usually the exception address pinpoints
the driver/function that caused the problem.  Always note this address
as well as the link date of the driver/image that contains this address.
Arguments:
Arg1: ffffffffc0000005, The exception code that was not handled
Arg2: fffff8036f6d2316, The address that the exception occurred at
Arg3: 0000000000000000, Parameter 0 of the exception
Arg4: 0000000000000014, Parameter 1 of the exception

Debugging Details:
------------------


KEY_VALUES_STRING: 1


TIMELINE_ANALYSIS: 1


DUMP_CLASS: 1

DUMP_QUALIFIER: 400

BUILD_VERSION_STRING:  17134.1.amd64fre.rs4_release.180410-1804

SYSTEM_MANUFACTURER:  System manufacturer

SYSTEM_PRODUCT_NAME:  System Product Name

SYSTEM_SKU:  SKU

SYSTEM_VERSION:  System Version

BIOS_VENDOR:  American Megatrends Inc.

BIOS_VERSION:  1009

BIOS_DATE:  07/23/2017

BASEBOARD_MANUFACTURER:  ASUSTeK COMPUTER INC.

BASEBOARD_PRODUCT:  PRIME Z270-A

BASEBOARD_VERSION:  Rev 1.xx

DUMP_TYPE:  2

BUGCHECK_P1: ffffffffc0000005

BUGCHECK_P2: fffff8036f6d2316

BUGCHECK_P3: 0

BUGCHECK_P4: 14

READ_ADDRESS: fffff8036f661388: Unable to get MiVisibleState
Unable to get NonPagedPoolStart
Unable to get NonPagedPoolEnd
Unable to get PagedPoolStart
Unable to get PagedPoolEnd
 0000000000000014 

EXCEPTION_CODE: (NTSTATUS) 0xc0000005 - <Unable to get error code text>

FAULTING_IP: 
nt!CmpCreateKeyBody+166
fffff803`6f6d2316 0fb74514        movzx   eax,word ptr [rbp+14h]

EXCEPTION_PARAMETER2:  0000000000000014

BUGCHECK_STR:  0x1E_c0000005_R

CPU_COUNT: 8

CPU_MHZ: 1068

CPU_VENDOR:  GenuineIntel

CPU_FAMILY: 6

CPU_MODEL: 9e

CPU_STEPPING: 9

CPU_MICROCODE: 6,9e,9,0 (F,M,S,R)  SIG: 70'00000000 (cache) 70'00000000 (init)

BLACKBOXBSD: 1 (!blackboxbsd)


BLACKBOXPNP: 1 (!blackboxpnp)


CUSTOMER_CRASH_COUNT:  1

DEFAULT_BUCKET_ID:  WIN8_DRIVER_FAULT

PROCESS_NAME:  services.exe

CURRENT_IRQL:  0

ANALYSIS_SESSION_HOST:  KEMI-PC

ANALYSIS_SESSION_TIME:  08-18-2018 12:38:32.0201

ANALYSIS_VERSION: 10.0.17134.12 amd64fre

EXCEPTION_RECORD:  ffffd5896efe0b10 -- (.exr 0xffffd5896efe0b10)
ExceptionAddress: ffffd5896ef03b50
   ExceptionCode: 01000000
  ExceptionFlags: 00000002
NumberParameters: 1896624160
   Parameter[0]: 0000000000000000
   Parameter[1]: 0000000000000000
   Parameter[2]: ffffd5896f0037b0
   Parameter[3]: ffffd5896ec217e0
   Parameter[4]: ffffd5896e780ba0
   Parameter[5]: 0000000000000000
   Parameter[6]: 00000000000a000a
   Parameter[7]: ffffd5896efe0f80
   Parameter[8]: 0000000000180018
   Parameter[9]: ffffd5896efe0f8a
   Parameter[10]: ffffd5896f9a8bd0
   Parameter[11]: ffffd5896e780c70
   Parameter[12]: 0000000000000000
   Parameter[13]: ffffd5896eeff8b0
   Parameter[14]: 0000000000000000

LAST_CONTROL_TRANSFER:  from fffff8036f2e25dd to fffff8036f3bcca0

STACK_TEXT:  
ffff8689`0c47e3c8 fffff803`6f2e25dd : 00000000`0000001e ffffffff`c0000005 fffff803`6f6d2316 00000000`00000000 : nt!KeBugCheckEx
ffff8689`0c47e3d0 fffff803`6f3cd942 : ffffd589`6efe0b10 ffffd589`7a2e8730 00000000`00000000 ffffd589`6b5e4938 : nt!KiDispatchException+0x58d
ffff8689`0c47ea80 fffff803`6f3ca4bf : 00000000`00000000 00000000`00000040 ffffd589`69bc6420 ffffc10a`55a3e398 : nt!KiExceptionDispatch+0xc2
ffff8689`0c47ec60 fffff803`6f6d2316 : 00000000`00000010 ffffd589`77284e40 00000000`00000030 ffff8689`0c47ee50 : nt!KiPageFault+0x3ff
ffff8689`0c47edf8 ffff8689`0c47f090 : 00000000`00000001 ffff8689`0c47f840 00000000`00000000 00000000`00000000 : nt!CmpCreateKeyBody+0x166
ffff8689`0c47eea8 00000000`00000001 : ffff8689`0c47f840 00000000`00000000 00000000`00000000 ffff8689`0c47ef80 : 0xffff8689`0c47f090
ffff8689`0c47eeb0 ffff8689`0c47f840 : 00000000`00000000 00000000`00000000 ffff8689`0c47ef80 ffff8689`0c47ef19 : 0x1
ffff8689`0c47eeb8 00000000`00000000 : 00000000`00000000 ffff8689`0c47ef80 ffff8689`0c47ef19 ffff8689`0c47efd0 : 0xffff8689`0c47f840


THREAD_SHA1_HASH_MOD_FUNC:  cc68484f0ad7b2ba7711fc62c7e22b20f74cd551

THREAD_SHA1_HASH_MOD_FUNC_OFFSET:  09da40a0301b7e372ce92d3ab9bddb9d5a57ce52

THREAD_SHA1_HASH_MOD:  f08ac56120cad14894587db086f77ce277bfae84

FOLLOWUP_IP: 
nt!CmpCreateKeyBody+166
fffff803`6f6d2316 0fb74514        movzx   eax,word ptr [rbp+14h]

FAULT_INSTR_CODE:  1445b70f

SYMBOL_STACK_INDEX:  4

SYMBOL_NAME:  nt!CmpCreateKeyBody+166

FOLLOWUP_NAME:  MachineOwner

MODULE_NAME: nt

IMAGE_NAME:  ntkrnlmp.exe

DEBUG_FLR_IMAGE_TIMESTAMP:  5b63c7b5

IMAGE_VERSION:  10.0.17134.228

STACK_COMMAND:  .thread ; .cxr ; kb

BUCKET_ID_FUNC_OFFSET:  166

FAILURE_BUCKET_ID:  0x1E_c0000005_R_nt!CmpCreateKeyBody

BUCKET_ID:  0x1E_c0000005_R_nt!CmpCreateKeyBody

PRIMARY_PROBLEM_CLASS:  0x1E_c0000005_R_nt!CmpCreateKeyBody

TARGET_TIME:  2018-08-18T03:01:10.000Z

OSBUILD:  17134

OSSERVICEPACK:  228

SERVICEPACK_NUMBER: 0

OS_REVISION: 0

SUITE_MASK:  272

PRODUCT_TYPE:  1

OSPLATFORM_TYPE:  x64

OSNAME:  Windows 10

OSEDITION:  Windows 10 WinNt TerminalServer SingleUserTS

OS_LOCALE:  

USER_LCID:  0

OSBUILD_TIMESTAMP:  2018-08-03 11:10:45

BUILDDATESTAMP_STR:  180410-1804

BUILDLAB_STR:  rs4_release

BUILDOSVER_STR:  10.0.17134.1.amd64fre.rs4_release.180410-1804

ANALYSIS_SESSION_ELAPSED_TIME:  ff90

ANALYSIS_SOURCE:  KM

FAILURE_ID_HASH_STRING:  km:0x1e_c0000005_r_nt!cmpcreatekeybody

FAILURE_ID_HASH:  {c4b33015-e33f-270e-d1a4-e4a9a8d630df}

Followup:     MachineOwner
---------
```
##### 分析结论
从上述结果中，注意观察下述字眼：
```
DEFAULT_BUCKET_ID:  WIN8_DRIVER_FAULT

PROCESS_NAME:  services.exe
```
错误原因是**WIN8_DRIVER_FAULT**，错误进程是**services.exe**;在另一个dump文件中，错误原因一样，错误进程是**dwm.exe**，俩程序都是windows自身程序。结合错误原因，大致猜测：**可能是显卡驱动程序问题**。
##### 处理观察
打开Geforce Experence，更新N卡驱动，之后继续观察还有没有蓝屏发生
#### 又一次蓝屏分析
昨晚惯例周五晚上打游戏的时间（Gaming Night），玩着玩着，就蓝屏了。
蓝屏页面没有拍，报的是：SYSTEM_SERVICE_EXCEPTION的错误。
重启之后，WinDbg打开分析一下，发现是OneDrive的锅。
![SystemServiceException](https://img.nimbusk.cc/posts/v1/2449fef84d915d600626a686d87e4d854dc907bbcf6290e6c83d12191cac08aa.png)
很有可能是最近重新做系统之后，OneDrive一直在更新状态导致的，具体原因不知。
##### 解决过程
卸载OneDrive，官网重新下载安装包。重新安装。**安装好之后，重新指定新的路径为OD的同步路径**
##### 问题分析
怀疑是重装系统之后，直接用的老的OD的同步路径，导致OD一直是同步文件的状态。最终在某次偶然的机会，崩溃蓝屏了。。。


### AIGC相关

#### comfyui相关
##### 启动失败
具体现象就是启动的时候报了如下一个错误：
> PermissionError: [Errno 13] error while attempting to bind on address ('127.0.0.1', 8188): [winerror 10013] 以一种访问权限不允许的方式做了一个访问套接字的尝试。

错误原因：windows本地服务winnat占用了8188端口，如果你不想通过改端口的方式解决，参考如下步骤：

管理员运行cmd
```cmd
net stop winnat

::第二步：将 8188 端口声明为你的专属保留端口**（`numberofports=1` 代表只保留这 1 个端口）
netsh int ipv4 add excludedportrange protocol=tcp startport=8188 numberofports=1

net start winnat
```

#### 测试一个新图片
![测试](https://img.nimbusk.cc/posts/v1/dbed02a76ef74ac61c3136127e87b4ff8d66e3e6e99122e3afc7696b68740251.png)