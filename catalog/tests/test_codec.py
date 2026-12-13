import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
import codec


class Codec(unittest.TestCase):
    @patch.object(codec, "dimensions", return_value=(1, 1))
    def test_preserve_existing_short_name(self, _):
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            pic = codec.variant(folder, b"first")
            self.assertEqual(codec.variant(folder, b"first"), pic)
            old = folder / pic["file"]
            old.write_bytes(b"another")
            with self.assertRaisesRegex(ValueError, "短名冲突"):
                codec.variant(folder, b"first")
            self.assertEqual(old.read_bytes(), b"another")
