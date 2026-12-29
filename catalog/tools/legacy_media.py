"""老平台图片整理。沿用 LGA1851 的转码与备份规则，只按平台切换目录。LGA1151、AM4 和用 --add 追加的大图用有损 WebP。不联网，不发布。"""
import sys
import lga1851_media as base

if __name__ == '__main__':
    slug = sys.argv.pop(1)
    if slug not in ('lga1150', 'lga1151', 'lga1151-300', 'lga1155', 'lga1200', 'am4'):
        raise SystemExit('平台应为 lga1150、lga1151、lga1151-300、lga1155、lga1200 或 am4')
    base.SLUG = slug
    base.OMITTED = '官网、手册和第三方转载的厂商宣传图中均未找到可用图片，暂未收录。' if slug in ('lga1155', 'lga1150') else \
        '本轮整理了华硕、技嘉、微星和华擎，此款未在其列，或未找到可用图片。' if slug == 'lga1151' else \
        '本次未收录。优先整理华硕、技嘉、微星及其他品牌热门型号，或官网没有可靠图片。'
    base.LOSSY = slug in ('lga1151', 'am4') or '--add' in sys.argv  # 压过旧图的平台，见 compact_media.py
    base.WORK = base.ROOT / '.work' / slug
    base.IMAGES = base.WORK / 'images'
    base.DATA = base.ROOT / 'platforms' / slug
    base.main()
