import unittest
import subprocess

from unittest.mock import patch
from core.discovery import discover_host


class TestDiscovery(unittest.TestCase):

    @patch("core.discovery.subprocess.run")
    def test_reachable_host(self, mock_run):
        mock_run.return_value.returncode = 0

        result = discover_host("127.0.0.1")

        self.assertEqual(result, "REACHABLE")

    @patch("core.discovery.subprocess.run")
    def test_no_icmp_reply(self, mock_run):
        mock_run.return_value.returncode = 1

        result = discover_host("127.0.0.1")

        self.assertEqual(result, "NO ICMP REPLY")

    @patch("core.discovery.subprocess.run")
    def test_discovery_error(self, mock_run):
        mock_run.return_value.returncode = 2

        result = discover_host("127.0.0.1")

        self.assertEqual(result, "DISCOVERY ERROR")


    @patch("core.discovery.subprocess.run")
    def test_discovery_timeout(self, mock_run):
        mock_run.side_effect = subprocess.TimeoutExpired(
            cmd="ping",
            timeout=3
        )

        result = discover_host("127.0.0.1")

        self.assertEqual(result, "TIMEOUT")

    @patch("core.discovery.subprocess.run")
    def test_discovery_unavailable(self, mock_run):
        mock_run.side_effect = FileNotFoundError(
            "ping command not found"
        )

        result = discover_host("127.0.0.1")

        self.assertEqual(result, "DISCOVERY UNAVAILABLE")

    @patch("core.discovery.subprocess.run")
    def test_invalid_target(self, mock_run):
        result = discover_host("999.999.999.999")

        self.assertEqual(result, "INVALID TARGET")

        mock_run.assert_not_called()


if __name__ == "__main__":
    unittest.main()