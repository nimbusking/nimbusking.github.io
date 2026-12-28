// 发烧 / 工作站平台。通道数取自 Intel 与 AMD 官方处理器规格，只描述平台上限。
export type Hedt = {
  vendor: string; name: string; released: string; until: string; cpu: string; memory: string; unit: string
  channels: string; lanes: string; sockets: Record<string, string>
  chips: string[]; processors: Record<string, string>; asOf: string
  notice?: string; related?: { slug: string; label: string; suffix?: string }
}
export const info: Record<string, Hedt> = {
  x99: {
    vendor: 'Intel', name: 'Intel X99', released: '2014-08', until: '2016', cpu: '酷睿 5000 / 6000 至尊系列，至强 E5 v3 / v4', memory: 'DDR4，部分国产板用 DDR3', unit: '款',
    channels: '4 通道，部分国产板 2 通道', lanes: '最多 40 条', sockets: { X99: 'LGA2011-3' }, chips: ['未写明', '5 系列', '8 系列', 'C612', 'X99'],
    processors: { I5000: '酷睿 5000', I6000: '酷睿 6000', E5V3: '至强 E5 v3', E5V4: '至强 E5 v4' }, asOf: '2026-12-28',
    notice: '国产“X99”主板有不少用的是 C612 或 5 系列（HM55 等）、8 系列（B85、H81 等）芯片组，SATA 和 USB 会少一些，有的只有双通道内存，请看芯片组和内存通道两栏。酷睿 5820K、6800K 只有 28 条 PCIe 通道，插满显卡时带宽会降低。至强能否使用、要不要更新 BIOS，请看单板的处理器一栏。',
  },
  x299: {
    vendor: 'Intel', name: 'Intel X299', released: '2017-06', until: '2019', cpu: '酷睿 7000 至 10000 X 系列', memory: 'DDR4', unit: '款',
    channels: '4 通道', lanes: '最多 48 条', sockets: { X299: 'LGA2066' }, chips: ['X299'],
    processors: { K7000X: '酷睿 7640X / 7740X', S7000X: '酷睿 7800X 至 7980XE', S9000X: '酷睿 9000 X', C10000X: '酷睿 10000 X' }, asOf: '2026-12-28',
    notice: '处理器不同，PCIe 通道从 16 条到 48 条不等。7640X、7740X 只有双通道内存和 16 条通道，部分插槽会停用。',
  },
  threadripper: {
    vendor: 'AMD', name: 'AMD 线程撕裂者', released: '2017-08', until: '2025', cpu: '线程撕裂者 1000 至 9000 系列，含 PRO', memory: 'DDR4 / DDR5', unit: '款',
    channels: '4 或 8 通道', lanes: '64 至 128 条', sockets: { X399: 'TR4', TRX40: 'sTRX4', WRX80: 'sWRX8', TRX50: 'sTR5', WRX90: 'sTR5' },
    chips: ['X399', 'TRX40', 'WRX80', 'TRX50', 'WRX90'],
    processors: { TR1000: '1000', TR2000: '2000', TR3000: '3000', PRO3000: 'PRO 3000', PRO5000: 'PRO 5000',
      TR7000: '7000', PRO7000: 'PRO 7000', TR9000: '9000', PRO9000: 'PRO 9000' }, asOf: '2026-12-28',
    notice: '各代主板不能混用。X399 配 1000、2000 系列，TRX40 配 3000 系列，WRX80 配 PRO 3000、5000，TRX50 和 WRX90 配 7000、9000 系列，其中 WRX90 只支持 PRO。内存条要按单板说明买，UDIMM 和 RDIMM 不能混用。',
  },
  'xeon-w': {
    vendor: 'Intel', name: 'Intel 至强 W', released: '2023-02', until: '2026', cpu: '至强 W-2400 / 3400 起，至强 600', memory: 'DDR5', unit: '款',
    channels: '4 或 8 通道', lanes: '64 至 128 条', sockets: { W790: 'LGA4677', W890: 'LGA4710-2' }, chips: ['W790', 'W890'],
    processors: { W2400: 'W-2400', W2500: 'W-2500', W3400: 'W-3400', W3500: 'W-3500', X600: '至强 600' }, asOf: '2026-12-28',
    notice: 'W790 和 W890 的插槽不同，处理器不能混用。W-2400、2500 是 4 通道内存、64 条 PCIe 通道，装在 8 通道主板上时部分内存槽和扩展槽不能用。',
  },
}
export const brands: Record<string, string> = {
  asus: '华硕', asrock: '华擎', asrockrack: '永擎', gigabyte: '技嘉', msi: '微星', evga: 'EVGA',
  supermicro: '超微', colorful: '七彩虹', huananzhi: '华南金牌', jingyue: '精粤',
}
