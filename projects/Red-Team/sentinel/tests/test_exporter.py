import unittest
import json
import tempfile
import os

from pathlib import Path
from utils.exporter import (
    build_report,
    export_json,
    build_html_rows,
    build_html_report,
    export_html
)


class TestExporter(unittest.TestCase):

    def setUp(self):
        self.results = [
            {
                "port": 8000,
                "protocol": "TCP",
                "status": "OPEN",
                "service": "HTTP-ALT"
            },
            {
                "port": 8080,
                "protocol": "TCP",
                "status": "CLOSED",
                "service": "HTTP-PROXY"
            },
            {
                "port": 9999,
                "protocol": "TCP",
                "status": "UNKNOWN",
                "service": "UNKNOWN"
            }
        ]

        self.report = build_report(
            "127.0.0.1",
            self.results,
            0.026,
            "0.9.0-dev"
        )

    def test_report_target(self):
        self.assertEqual(
            self.report["target"],
            "127.0.0.1"
        )

    def test_report_version(self):
        self.assertEqual(
            self.report["version"],
            "0.9.0-dev"
        )

    def test_report_total_ports(self):
        self.assertEqual(
            self.report["total_ports"],
            3
        )

    def test_report_results(self):
        self.assertEqual(
            self.report["results"],
            self.results
        )

    def test_report_duration(self):
        self.assertEqual(
            self.report["duration"],
            0.026
        )


    def test_html_rows(self):
        rows = build_html_rows(self.results)

        self.assertIn('class="open"', rows)
        self.assertIn('class="closed"', rows)
        self.assertIn('class="unknown"', rows)

    def test_html_report(self):
        document = build_html_report(self.report)

        self.assertIn("<!DOCTYPE html>", document)
        self.assertIn("SENTINEL", document)
        self.assertIn("127.0.0.1", document)
        self.assertIn("8000", document)
        self.assertIn("</html>", document)


    def test_html_escape(self):
        results = [
            {
                "port": 8000,
                "protocol": "TCP",
                "status": "OPEN",
                "service": "<script>alert(1)</script>"
            }
        ]

        rows = build_html_rows(results)

        self.assertNotIn("<script>", rows)
        self.assertIn("&lt;script&gt;", rows)


    def test_export_json(self):
        original_dir = Path.cwd()

        with tempfile.TemporaryDirectory() as temp_dir:
            try:
                os.chdir(temp_dir)

                filename = export_json(self.report)

                self.assertTrue(filename.exists())
                self.assertEqual(filename.suffix, ".json")

                with filename.open(
                    "r",
                    encoding="utf-8"
                ) as file:
                    data = json.load(file)

                self.assertEqual(data, self.report)

            finally:
                os.chdir(original_dir)

    def test_export_html(self):
        original_dir = Path.cwd()

        with tempfile.TemporaryDirectory() as temp_dir:
            try:
                os.chdir(temp_dir)

                filename = export_html(self.report)

                self.assertTrue(filename.exists())
                self.assertEqual(filename.suffix, ".html")

                content = filename.read_text(
                    encoding="utf-8"
                )

                self.assertIn("SENTINEL", content)
                self.assertIn("127.0.0.1", content)

            finally:
                os.chdir(original_dir)


if __name__ == "__main__":
    unittest.main()