"""Presentation rules for vendor additions only. Keep limits attached to their field."""

import re
from decimal import Decimal
from collections import Counter


def tidy(t):
    return re.sub(r"[ \t\u00a0]+", " ", re.sub(r"（注\d+）|\*+|[®™]", "", t)).strip()


def size(t):
    pair = re.findall(
        r"(\d+(?:\.\d+)?)\s*(?:mm|cm|inch|in\.)?\s*[x×*]\s*(\d+(?:\.\d+)?)\s*(mm|cm|inch|in\.|英寸)",
        t,
    )
    a, b, u = pair[-1]
    factor = Decimal({"mm": "1", "cm": "10"}.get(u, "25.4"))
    return (
        " × ".join(
            format(round(Decimal(n) * factor, 2), "f").rstrip("0").rstrip(".")
            for n in (a, b)
        )
        + " mm"
    )


def video(f, t, note):
    if t in ("0", "X"):
        return "X"
    name = {"hdmi": "HDMI", "displayport": "DP", "vga": "VGA"}[f]
    n = re.search(r"^([1-9])|(?:接口| x)([1-9])(?:个|$)", t)
    version = re.search(r"(?:HDMI|DP|DisplayPort)\s*(\d\.\d[a-z]?)", t)
    out = [(n.group(1) or n.group(2)) + "x"] if n else []
    out.append(name)
    if version:
        out.append(version[1])
    for mode in ["TMDS", "FRL", "DSC"]:
        if mode in t:
            out.append(mode)
    if "8G" in t:
        out.append("8G")
    if "HDCP" in t:
        note("支持 HDCP " + re.search(r"HDCP (\d\.\d)", t)[1])
    return " ".join(out).replace("TMDS FRL", "TMDS/FRL")


def wireless(t, note):
    if t in ("NONE", "X"):
        return "NONE"
    if t.startswith("OPT"):
        return t
    if " / " in t:
        return " / ".join(wireless(part, note) for part in t.split(" / "))
    if "AzureWave" in t:
        return t.replace("NF/AW", "NF / AW")
    rev = re.search(r"\((?:For )?PCB rev\. ([\d./]+)\)", t)
    if rev:
        t = t[: rev.start()].strip()
    if re.search("蓝牙|天线|antenna|2.5G|802.11|PCIe|M.2|未列|未注明|1x|1 WiFi", t):
        note(
            t.replace(
                "equipped with MT7902 module + antenna", "配备 MT7902 模块和天线"
            ).replace(
                "1 WiFi interface board mounted 9560NGW module",
                "板载 1 个 9560NGW 无线模块",
            )
        )
    t = t.split("有线网卡+")[-1]
    vendor = re.search(r"Intel|Realtek|MediaTek|Qualcomm|AMD|MTK", t, re.I)
    gen = re.search(r"Wi-?Fi\s*([567]E?)", t, re.I)
    model = re.search(
        r"(?:RTL|AX|MT|RZ|BE|QCNCM)\d+[A-Z0-9]*|(?:Wireless-\s*AC |AC )?9\d{3}(?:NGW|AC)?",
        t,
    )
    parts = []
    if vendor:
        parts.append("Intel" if vendor[0].lower() == "intel" else vendor[0])
    parts.append("Wi-Fi")
    if gen:
        parts.append(gen[1])
    if model:
        parts.append(model[0].replace("Wireless- AC", "Wireless-AC"))
    if model and "RZ" in t:
        parts.append(t[model.end() :].strip())
    if rev:
        parts.append("（PCB rev. " + rev[1] + "）")
    return " ".join(filter(None, parts)).replace(" （", "（").replace(" , ", " / ") or t


def modes(line):
    line = re.sub(
        r"（supports? (.*?) modes?\)?）",
        lambda m: (
            "（"
            + m[1].replace(" or ", " 或 ").replace(", ", " 或 ").replace(" / ", "/")
            + "）"
        ),
        line,
    )
    return re.sub(r"(?<=[/＋+])X(?=\d)", "x", line)


def bandwidth(t, note):
    t = modes(t)
    if t.startswith("x"):
        if "共享" in t:
            note(t)
            return re.sub("（共享时 x8）", "", t)
        if " 或 " in t or re.search(r"x\d+/x", t):
            note("带宽分配可选 " + t)
            if t.startswith("x16/x0 或 x8/x8"):
                return t.replace("x16/x0 或 x8/x8", "x16 / x0")
            return t.replace("x16 或 x8", "x16").replace("x16/x8", "x16")
        return t
    slots = []
    for slot in re.split(r" / (?![^（]*）)", t):
        if "停用" in slot:
            slots.append("停用")
            continue
        if "未注明" in slot and "带宽" in slot:
            slots.append("未注明")
            continue
        lanes = re.search(r" x(\d+)(?:（(.*?)）)?$", slot)
        assert lanes, slot
        actual = lanes[2] or "x" + lanes[1]
        n = re.match(r"(\d+)x ", slot)
        actual = "x8" if actual == "x16 或 x8/x8" else re.split(r" 或 |/", actual)[0]
        slots.extend([actual] * (int(n[1]) if n else 1))
    note("插槽规格：" + re.sub(r"PCIe (?=\[)", "", t))
    return " / ".join(slots)


def layout(t, m2, note):
    out = []
    for line in t.splitlines():
        line = modes(line)
        if re.match("Supports? ", line):
            note(
                "对应 "
                + out[-1]
                + "："
                + re.sub(
                    r"^Supports? (up to )?",
                    lambda m: "最高支持 " if m[1] else "支持 ",
                    line,
                )
                .replace(" for 12th Gen Intel CPU", "（第 12 代 Intel 处理器）")
                .replace(" & ", " 和 ")
            )
            continue
        line = re.sub(r"^(?:Storage )?- ", "", line)
        line = re.sub(r"^PCIe (?=\[)", "", line)
        line = re.sub(r"\s*(?:Source|源|slot)?\s*\([Ff]r?om ([^)]+)\)", r" [\1]", line)
        line = re.sub(r"\s*\((CPU|B\d+)\)$", r" [\1]", line)
        line = re.sub(r"^(.*?PCIe .*?) (\[[^]]+\])$", r"\2 \1", line)
        line = re.sub(r" slots?\b", "", line)
        line = re.sub(r"\[([BHZ]\d+) 芯片组\]", r"[\1]", line)
        line = line.replace(" (长)", "（长槽）").replace(
            "（x16 / x8）", "（x16 或 x8）"
        )
        specific = re.search(r"\[([BHZ]\d+)\]", line)
        if specific:
            note("芯片组型号为 " + specific[1] + "。")
            line = line.replace(specific[0], "[芯片组]")
        line = re.sub(r"^PCIe x\d+ (?=\[)", "", line)
        line = re.sub(r"^(\[[^]]+\]) (\d+x) ", r"\2 \1 ", line)
        if not m2:
            line = re.sub(r"（(x\d+)/(x\d+(?:\+x\d+)?)）", r"（\1 或 \2）", line)
        if m2:
            line = re.sub(r"^M2 ", "M.2 ", line)
            if not line.startswith("M"):
                line = "M.2 " + line
            if "(Key M)" in line:
                note(line.split()[0] + " 为 Key M 接口。")
            line = (
                line.replace("(Key M), type ", "")
                .replace("supports up to ", "")
                .replace(", supports ", " ")
                .replace(" devices", "")
            )
            line = re.sub(r"\(supports? ([^()]+?) modes?\.?\s*\)", r" \1", line)
            line = (
                line.replace("x4/2", "x4/x2")
                .replace(" mode & SATA", " / SATA")
                .replace(" & SATA", " / SATA")
                .replace(" / SATA mode", " / SATA")
                .replace(" x ", " x")
            )
            sizes = re.search(r"\b2\d{3,4}(?:/ *2\d{3,4})*", line)
            if sizes:
                nums = sorted(map(int, sizes[0].split("/")))
                line = (
                    (line[: sizes.start()] + line[sizes.end() :]).strip(" ·")
                    + " · "
                    + "/".join(map(str, nums))
                )
        pair = re.fullmatch(r"(PCIE\d+) and (PCIE\d+) (.*)", line)
        if pair:
            out.extend([pair[i] + " " + pair[3] for i in (1, 2)])
        else:
            n = re.match(r"^(\d+)x ((?:\[[^]]+\] )?PCIe .*)", line)
            if n:
                out.extend([n[2]] * int(n[1]))
            else:
                out.append(tidy(line))
    return "\n".join(out)


def format_cell(f, value, note):
    if f in ("memory_type", "dimm_slots", "actual_phases", "model", "brand") or str(
        value
    ).startswith(("http:", "https:")):
        return value
    if f == "board_size":
        if value.startswith("ATX,"):
            note("板型为 ATX。")
        return size(value)
    t = tidy(str(value))
    if f == "cpu_power_connectors":
        counts = Counter()
        for n, p in re.findall(r"(?:(\d+) *x *)?(?<!\d)([48])(?:-?pin|针|$)", t, re.I):
            counts[p] += int(n or 1)
        assert counts, t
        return " + ".join(f"{n}x {p}-pin" for p, n in counts.items())
    if f in ("hdmi", "displayport", "vga"):
        return video(f, t, note)
    if f == "memory_frequency":
        text = re.sub(r"锐龙\d+系", "", t)
        peak = max(map(int, re.findall(r"\d{4,5}", text)))
        if re.fullmatch(r"\d+\+?\s*(?:MT/s|MHz)?\s*\(OC\)", t):
            note("超频频率 " + t.split("(")[0].strip())
        elif t.startswith("Support for DDR"):
            note(
                re.sub("Support for (DDR.) ", r"支持 \1 ", t)
                .replace(" memory modules", "")
                .replace("O.C.", "OC")
                .replace("O.C", "OC")
            )
        else:
            note(
                t.replace("Supports Dual Channel", "支持双通道")
                .replace("Non-ECC, Un-buffered Memory", "非 ECC 无缓冲内存")
                .replace("Dual Channel", "双通道")
                .replace('"Value": "', "")
                .strip('"')
            )
        return str(peak)
    if f in ("fan_headers", "rgb_5v", "rgb_12v", "usb_19pin", "usb2_9pin"):
        return t.rstrip("x") + "x"
    if f == "flash_bios":
        if "flashback" in t.lower():
            return "BIOS FlashBack 按钮"
        if "SMART" in t:
            return "SMART BIOS UPDATE 按钮"
        if "恢复" in t:
            return "BIOS 恢复按钮"
        return t.replace("Q-Flash Plus 按钮", "Q-Flash Plus").replace(
            "一键刷BIOS", "一键刷 BIOS"
        )
    if f == "clear_cmos":
        if "Header" in t:
            return "跳线"
        if re.search("按键|button|按钮", t) and not re.search("板载|背板", t):
            return "按钮（位置未注明）"
        return "、".join(sorted(t.split("、"), key=lambda x: x != "跳线"))
    if f == "debug_indicators":
        if "EZ " in t:
            return t.replace("EZ LED Control switch", "EZ LED Control 开关")
        if t.startswith("CPU /"):
            return "\n".join(s + " 诊断灯" for s in t[:-4].split(" / "))
        return re.sub(r"Debug *(?:LEDs?|侦错灯|灯)", "诊断灯", t, flags=re.I).replace(
            "、80 Port 数码管", "\n80 Port 数码诊断灯"
        )
    if f == "spdif" and t == "1x 光纤":
        return "后置光纤"
    if f == "wifi":
        return wireless(t, note)
    if f == "ethernet":
        t = (
            re.sub(r"REALTEK", "Realtek", t)
            .replace(" + ", "\n")
            .replace("Intel1226", "Intel 1226")
        )
        return re.sub(
            "Realtek (8\\d+)", r"Realtek RTL\1", re.sub(r"(?<=x )RTL", "Realtek RTL", t)
        )
    if f == "audio_codec_dac" and not t.startswith("ESS"):
        if "7.1" in t:
            note("支持 7.1 声道高清环绕声。")
        part = re.search(r"(?:ALC|S) *\d+\w*", t)
        return (
            ("ROG SupremeFX " if t.startswith("ROG") else "Realtek ")
            + part[0].replace(" ", "")
            if part
            else "Realtek（型号未注明）"
        )
    if f == "pcie_x16_generations":
        return " + ".join(
            sorted(t.split(" + "), key=lambda s: float(s.split()[-1]), reverse=True)
        )
    if f == "pcie_x16_bandwidth":
        return bandwidth(t, note)
    if f in ("pcie_layout", "m2_layout"):
        return layout(t, f == "m2_layout", note)
    if f in ("rear_usb_c", "front_usb_c", "usb_c_video"):
        t = (
            t.replace("Thunderbolt", "雷电")
            .replace(" / ", " + ")
            .replace("USB-C DP", "DP")
            .replace("Type-C DisplayPort", "DP")
        )
        return re.sub(r"(\d+G) (USB4|雷电 \d)", r"\2 \1", t)
    if f == "thunderbolt_header":
        if "RTD3" in t:
            note("支持 RTD3。")
        if "USB4" in t:
            note("厂商同时标注 USB4。")
        return "1x 雷电接针"
    if f.endswith("_mosfet"):
        return (
            t.replace("Dr.MOS", "DrMOS")
            .replace("Smart Power Stage", "SPS")
            .replace("power stage", "Power Stage")
            .replace("discrete MOSFETs", "分立 MOSFET")
        )
    return t if isinstance(value, str) else value


def format_values(values, notes):
    def cell(k, v):
        def note(text):
            text = re.sub(r" */ *", "/", text) if k == "memory_frequency" else text
            if text not in notes.get(k, "").splitlines():
                notes[k] = "\n".join(filter(None, [notes.get(k), text]))

        return format_cell(k, v, note)

    return {k: cell(k, v) for k, v in values.items()}


def check_core(slug, c, v):
    for k, f in [
        ("chipset", "chipset"),
        ("form", "form_factor"),
        ("memory", "memory_type"),
        ("dimm", "dimm_slots"),
    ]:
        if c[k] is not None:
            # AM5 has one platform-wide DDR5 label, no memory_type column.
            if slug == "am5" and k == "memory" and f not in v:
                assert c[k] == "DDR5"
            else:
                assert c[k] == v[f], (k, v)
    if c["cpu"]:
        cpu = v["cpu_support"]
        series = lambda k: "8000" if k.startswith("R8000") else k.lstrip("RU")
        assert set(re.findall(r"200S|\d+", cpu)) == {
            series(k) for k, x in c["cpu"].items() if x in ("yes", "partial")
        }, cpu
        if "partial" in c["cpu"].values():
            assert "部分" in cpu or v["notes"].get("cpu_support")
    for k, f in [("m2", "m2_count"), ("sata", "sata_count"), ("x16", "pcie_x16_count")]:
        if c[k] is not None:
            assert re.match(str(c[k]) + r"x(?: |$)", v[f])
    if c["wifi"] is not None:
        text = v["wifi"]
        assert text and c["wifi"] == (
            "none"
            if text == "NONE"
            else "optional"
            if text.startswith("OPT")
            else "onboard"
        )
    for k, letter in [("usb_a", "A"), ("usb_c", "C")]:
        if c[k] is None:
            continue
        match = re.search(r"(\d+)" + letter, v.get("rear_usb_total", ""))
        if match:
            assert int(match[1]) == c[k]
        else:
            assert k == "usb_c"
            t = v["rear_usb_c"]
            assert c[k] == (0 if t == "X" else int(re.match(r"(\d+)x", t)[1]))
    if c["lan"] is not None:
        ports = [
            float(rate)
            for n, rate in re.findall(r"(\d+)x [^\n]*?([\d.]+)GbE", v["ethernet"])
            for _ in range(int(n))
        ]
        if "管理网口" in v["ethernet"] and len(ports) > len(c["lan"]):
            ports.pop()
        assert sorted(ports) == sorted(c["lan"]), (ports, c["lan"], v["ethernet"])
