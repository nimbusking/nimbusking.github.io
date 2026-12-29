"""Exercise the offline photo preparer without any vendor files or network."""
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'tools'))
import lga1851_media as photos


class ManufacturerGallery(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.work = Path(tmp.name)
        self.images = self.work / 'images'
        self.images.mkdir()
        for name, folder in [('WORK', self.work), ('IMAGES', self.images)]:
            override = patch.object(photos, name, folder)
            override.start()
            self.addCleanup(override.stop)
        self.raw = self.work / 'product.png'
        self.raw.write_bytes(b'\x89PNG\r\n\x1a\nfixture')
        self.entry = dict(id='lga1851-000001', role='rear_io', page='https://example.com/gallery',
                          url='https://example.com/product.png', file=str(self.raw), reason='接口排列已核对')

    def test_non_raster_is_rejected_before_conversion(self):
        self.raw.write_bytes(b'<html>temporary error</html>')
        with patch.object(photos.subprocess, 'check_output') as convert:
            with self.assertRaisesRegex(ValueError, '原图格式异常'):
                photos.prepare(self.entry)
            convert.assert_not_called()

    def test_rotation_and_cache(self):
        def encode(images, raw, lossy=False):
            self.assertEqual(raw, b'framed')
            result = dict(original=photos.sha(raw), rgba='0' * 64)
            for k, w, h in [('thumb', 360, 90), ('large', 1200, 300)]:
                digest = photos.sha(k.encode())
                file = digest[:24] + '.webp'
                (images / file).write_bytes(k.encode())
                result[k] = dict(file=file, w=w, h=h, sha256=digest)
            return result

        with patch.object(photos.subprocess, 'check_output', side_effect=[b'2000 2000 292x1192+80+0', b'framed']) as run, \
                patch.object(photos, 'encode', encode):
            item = photos.prepare(self.entry)
            self.assertEqual(item['crop'], '300x1196+76+0')
            self.assertEqual(item['rotate'], -90)
            self.assertIn('-90', run.call_args.args[0])
            self.assertEqual(item['original'], photos.sha(self.raw.read_bytes()))
            self.assertEqual(photos.prepare(self.entry), item)
            self.assertEqual(run.call_count, 2)
            (self.images / item['large']['file']).write_bytes(b'changed')
            with self.assertRaisesRegex(ValueError, '成品缓存'):
                photos.prepare(self.entry)

    def test_backup_does_not_overwrite_existing_bytes(self):
        photos.store(self.raw, self.raw.read_bytes())
        with self.assertRaisesRegex(ValueError, '文件内容不符'):
            photos.store(self.raw, b'new')
        self.assertNotEqual(self.raw.read_bytes(), b'new')
