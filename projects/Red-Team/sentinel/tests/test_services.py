
import unittest

from core.services import identify_service


class TestServices(unittest.TestCase):

    def test_ssh_service(self):
        self.assertEqual(identify_service(22), "SSH")

    def test_http_service(self):
        self.assertEqual(identify_service(80), "HTTP")

    def test_https_service(self):
        self.assertEqual(identify_service(443), "HTTPS")

    def test_mysql_service(self):
        self.assertEqual(identify_service(3306), "MYSQL")

    def test_http_alt_service(self):
        self.assertEqual(identify_service(8000), "HTTP-ALT")

    def test_http_proxy_service(self):
        self.assertEqual(identify_service(8080), "HTTP-PROXY")

    def test_unknown_service(self):
        self.assertEqual(identify_service(9999), "UNKNOWN")


if __name__ == "__main__":
    unittest.main()
