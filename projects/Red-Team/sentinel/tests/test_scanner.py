import unittest
import errno

from unittest.mock import patch
from core.scanner import scan_port, scan_ports, build_result


class TestScanner(unittest.TestCase):

    @patch("core.scanner.socket.socket")
    def test_open_port(self, mock_socket):
        connection = mock_socket.return_value.__enter__.return_value

        connection.connect_ex.return_value = 0

        result = scan_port("127.0.0.1", 8000)

        self.assertEqual(result, "OPEN")

    @patch("core.scanner.socket.socket")
    def test_closed_port(self, mock_socket):
        connection = mock_socket.return_value.__enter__.return_value

        connection.connect_ex.return_value = errno.ECONNREFUSED

        result = scan_port("127.0.0.1", 8080)

        self.assertEqual(result, "CLOSED")

    @patch("core.scanner.socket.socket")
    def test_unknown_port(self, mock_socket):
        connection = mock_socket.return_value.__enter__.return_value

        connection.connect_ex.return_value = errno.ETIMEDOUT

        result = scan_port("127.0.0.1", 9999)

        self.assertEqual(result, "UNKNOWN")


    @patch("core.scanner.scan_port")
    def test_build_result(self, mock_scan_port):
        mock_scan_port.return_value = "OPEN"

        result = build_result("127.0.0.1", 80)

        expected = {
            "port": 80,
            "protocol": "TCP",
            "status": "OPEN",
            "service": "HTTP"
        }

        self.assertEqual(result, expected)


    @patch("core.scanner.scan_port")
    def test_multiple_ports(self, mock_scan_port):
        mock_scan_port.return_value = "CLOSED"

        ports = [22, 80, 443]

        results = scan_ports("127.0.0.1", ports)

        self.assertEqual(len(results), 3)

        self.assertEqual(
            [result["port"] for result in results],
            ports
        )

        for result in results:
            self.assertEqual(result["status"], "CLOSED")

        self.assertEqual(mock_scan_port.call_count, 3)


if __name__ == "__main__":
    unittest.main()